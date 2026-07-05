/* import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"; */
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Text } from "@/components/ui/text";
/* import {
  Document,
  Image,
  Page,
  PDFDownloadLink,
  Text,
  View,
} from "@react-pdf/renderer"; */
import { useState } from "react";
import { ScrollView, View } from "react-native";
// import { toast } from "sonner"; // sonner non funziona in RN, va sostituito
import { ShoppingCart1 } from "@/components/shopping-cart";
/* import { useDeleteConfigurationMutation } from "../configuration.queries"; */
import { useWindowDimensions } from "react-native";
import { Configuration } from "../configuration.type";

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
  const [openDialog, setOpenDialog] = useState(false);

  const { height: screenHeight } = useWindowDimensions();

  /* const { mutateAsync: deleteConfiguration } = useDeleteConfigurationMutation(); */

  /* const handleConfigurationDelete = async (configurationId: string) => {
    try {
      const message = await deleteConfiguration(configurationId);
      // toast.success(message);
      setOpenAlert(false);
      setOpenDialog(false);
    } catch (error) {
      let message = "Errore durante l'eliminazione della configurazione";
      if (error instanceof AxiosError) {
        message = error.message;
      }
      // toast.error(message);
    }
  }; */

  return (
    <Dialog
      open={open || openDialog}
      onOpenChange={(isOpen) => {
        setOpenDialog(isOpen);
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
          {/* <AlertDialog open={openAlert} onOpenChange={setOpenAlert}>
            <AlertDialogTrigger variant="destructive">
              <Trash2 />
              <Text className="sr-only">Elimina configurazione</Text>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Sei sicuro di voler eliminare la configurazione?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  Questa è un'azione permanente. Una volta eliminato, non sarà
                  più recuperabile.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>
                  <Text>Annulla</Text>
                </AlertDialogCancel>
                <AlertDialogAction
                  onPress={() => handleConfigurationDelete(configuration!.id)}
                >
                  <Text>Elimina definitivamente</Text>
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog> */}

          <View className="flex-row items-center gap-2">
            <DialogClose>
              <Text>Chiudi</Text>
            </DialogClose>
          </View>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default PreventiveModal;
