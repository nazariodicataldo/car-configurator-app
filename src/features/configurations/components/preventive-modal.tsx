import placeholder from "@/assets/images/car-placeholder.png";
import { ShoppingCart1 } from "@/components/shopping-cart";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Text } from "@/components/ui/text";
import { formatPrice } from "@/lib/utils";
import { AxiosError } from "axios";
import * as Print from "expo-print";
import { shareAsync } from "expo-sharing";
import { Trash2 } from "lucide-react-native";
import { useState } from "react";
import { ScrollView, useWindowDimensions, View } from "react-native";
import Toast from "react-native-toast-message";
import { useDeleteConfigurationMutation } from "../configuration.queries";
import { Configuration } from "../configuration.type";

// Template HTML per il PDF
const MyPDF = (configuration: Configuration) => {
  return `
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
    <style>
      * { box-sizing: border-box; }
      body {
        font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
        padding: 40px;
        margin: 0;
        color: #000;
      }
      .card {
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        padding: 12px;
        margin-bottom: 12px;
      }
      .row {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
      }
      .label {
        font-size: 10px;
        color: #888;
        margin-bottom: 6px;
      }
      .title-bold {
        font-size: 13px;
        font-weight: bold;
      }
      .price {
        font-size: 13px;
        color: #6b7280;
      }
    </style>
  </head>
  <body>

    <!-- Header -->
    <div style="margin-bottom: 24px;">
      <div style="font-size: 22px; font-weight: bold;">
        Preventivo configurazione
      </div>
      <div style="font-size: 12px; color: #888; margin-top: 4px;">
        ${configuration?.name ?? ""}
      </div>
      <div style="font-size: 12px; color: #888; margin-top: 4px;">
        Codice: ${configuration?.id ?? ""}
      </div>
    </div>

    <!-- Veicolo -->
    ${
      configuration?.vehicle
        ? `
    <div class="card" style="display: flex; flex-direction: row; gap: 12px;">
      <img
        style="width: 70px; height: 56px; object-fit: cover; border-radius: 4px;"
        src="${configuration.color?.sideImageUrl ? configuration.color.sideImageUrl : placeholder}"
      />
      <div style="flex: 1;">
        <div class="label">Veicolo</div>
        <div class="title-bold">${configuration.vehicle.name}</div>
        ${
          configuration.vehicle.brand
            ? `
        <div style="font-size: 10px; color: #6b7280;">
          ${configuration.vehicle.brand.name}
        </div>`
            : ""
        }
      </div>
    </div>`
        : ""
    }

    <!-- Motore -->
    <div class="card">
      <div class="label">Motore</div>
      <div class="row">
        <div class="title-bold">
          ${configuration?.engine?.name ?? ""} — ${configuration?.engine?.fuel ?? ""}
        </div>
        <div class="price">
          ${formatPrice(configuration?.enginePrice ?? 0)}
        </div>
      </div>
    </div>

    <!-- Allestimento -->
    <div class="card">
      <div class="label">Allestimento</div>
      <div class="row">
        <div class="title-bold">${configuration?.setup?.name ?? ""}</div>
        <div class="price">${formatPrice(configuration?.setupPrice ?? 0)}</div>
      </div>
    </div>

    <!-- Colore -->
    <div class="card">
      <div class="label">Colore</div>
      <div class="row">
        <div class="title-bold">${configuration?.color?.name ?? ""}</div>
        <div class="price">${formatPrice(configuration?.colorPrice ?? 0)}</div>
      </div>
    </div>

    <!-- Optionals -->
    ${
      configuration?.optionals && configuration.optionals.length > 0
        ? `
    <div class="card">
      <div class="label">Optionals</div>
      ${configuration.optionals
        .map(
          (opt) => `
        <div class="row" style="margin-bottom: 6px;">
          <div style="font-size: 13px;">${opt.name}</div>
          <div class="price">${opt.isIncluded ? "Incluso" : formatPrice(opt?.price || 0)}</div>
        </div>
      `,
        )
        .join("")}
    </div>`
        : ""
    }

    <!-- Utente -->
    ${
      configuration?.user
        ? `
    <div style="border-top: 1px solid #e5e7eb; padding-top: 12px; margin-top: 12px;">
      <div class="label">Cliente</div>
      <div style="font-size: 12px; font-weight: bold;">${configuration.user.fullName}</div>
      <div style="font-size: 10px; color: #6b7280;">${configuration.user.email}</div>
    </div>`
        : ""
    }

    <!-- Totale -->
    <div class="row" style="border-top: 1px solid #e5e7eb; padding-top: 12px; margin-top: 8px;">
      <div style="font-size: 15px; font-weight: bold;">Totale</div>
      <div style="font-size: 15px; font-weight: bold;">
        ${formatPrice(configuration?.totalPrice ?? 0)}
      </div>
    </div>

  </body>
</html>
`;
};

type PreventiveModalProps = {
  configuration?: Configuration;
  open: boolean;
  onClose: () => void;
};

const PreventiveModal = ({
  configuration,
  open,
  onClose,
}: PreventiveModalProps) => {
  const [openAlert, setOpenAlert] = useState(false);

  const html = configuration ? MyPDF(configuration) : "";

  const { height: screenHeight } = useWindowDimensions();

  const { mutateAsync: deleteConfiguration } = useDeleteConfigurationMutation();

  const handleConfigurationDelete = async (configurationId: string) => {
    let toastType = "";
    let text1 = "";

    try {
      const message = await deleteConfiguration(configurationId);
      setOpenAlert(false);
      onClose();

      // Imposto i messsaggi
      toastType = "success";
      text1 = message;
    } catch (error) {
      let message = "Errore durante l'eliminazione della configurazione";
      if (error instanceof AxiosError) {
        message = error.message;
      }

      // Imposto i messsaggi
      toastType = "errore";
      text1 = message;
    } finally {
      // Mostro il messaggio del toast
      Toast.show({
        type: toastType,
        text1,
      });
    }
  };

  // Funzione per stampare il PDF
  const printToFile = async () => {
    if (!html) return;

    const { uri } = await Print.printToFileAsync({ html });

    await shareAsync(uri, { UTI: ".pdf", mimeType: "application/pdf" });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) onClose();
      }}
    >
      <DialogContent>
        <DialogHeader className="flex-shrink-0">
          <DialogTitle className="text-xl text-primary font-semibold">
            Configurazione {configuration?.name}
          </DialogTitle>
        </DialogHeader>

        <ScrollView
          style={{ height: screenHeight * 0.5 }}
          contentContainerStyle={{ gap: 16 }}
        >
          {configuration && <ShoppingCart1 configuration={configuration} />}
        </ScrollView>

        <DialogFooter className="flex-shrink-0 flex-row justify-between items-center">
          {/* Alert per eliminare la configurazione */}
          <Dialog open={openAlert} onOpenChange={setOpenAlert}>
            <DialogTrigger asChild>
              <Button variant="destructive" size="icon">
                <Trash2 />
                <Text className="sr-only">Elimina configurazione</Text>
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-[425px]">
              <DialogHeader>
                <DialogTitle>
                  Sei sicuro di voler eliminare la configurazione?
                </DialogTitle>
                <DialogDescription>
                  Questa è un'azione permanente. Una volta eliminato, non sarà
                  più recuperabile.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">
                    <Text>Annulla</Text>
                  </Button>
                </DialogClose>
                <Button
                  variant="destructive"
                  onPress={() => {
                    handleConfigurationDelete(configuration!.id);
                    setOpenAlert(false);
                  }}
                >
                  <Text>Elimina definitivamente</Text>
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <View className="flex-row items-center gap-2 flex-shrink-0">
            <DialogClose asChild>
              <Button variant={"outline"}>
                <Text>Chiudi</Text>
              </Button>
            </DialogClose>
            {/* Action per scaricare il PDF */}
            <Button onPress={printToFile}>
              <Text>Scarica PDF</Text>
            </Button>
          </View>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default PreventiveModal;
