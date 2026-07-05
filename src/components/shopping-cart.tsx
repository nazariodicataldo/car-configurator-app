import carPlaceholder from "@/assets/images/car-placeholder.png";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import { Configuration } from "@/features/configurations/configuration.type";
import { formatPrice } from "@/lib/utils";
import { Antenna, Fuel, Leaf, Wind } from "lucide-react-native";
import { Image, View } from "react-native";
import { Badge } from "./ui/badge";

type ShoppingCartProps = {
  configuration: Configuration;
};

const ShoppingCart1 = ({ configuration }: ShoppingCartProps) => {
  return (
    <View className="py-4">
      <View className="w-full max-w-2xl mx-auto">
        <View className="gap-4">
          {/* Veicolo */}
          {configuration.vehicle && (
            <View className="flex-row items-center gap-4 rounded-lg border border-border p-4">
              <View className="relative size-20 shrink-0 overflow-hidden rounded-md bg-muted">
                <Image
                  source={
                    configuration.color?.sideImageUrl
                      ? { uri: configuration.color.sideImageUrl }
                      : carPlaceholder
                  }
                  accessibilityLabel={configuration.vehicle.name}
                  className="w-full h-full"
                  resizeMode="cover"
                />
              </View>
              <View className="flex-col gap-1 w-full">
                <Text className="text-sm italic text-muted-foreground">
                  Veicolo
                </Text>
                <View className="flex-row justify-between items-center w-full">
                  <View className="flex-col">
                    <Text className="text-lg font-medium">
                      {configuration.vehicle.name}
                    </Text>
                    {configuration.vehicle.brand && (
                      <Text className="text-sm text-muted-foreground">
                        {configuration.vehicle.brand.name}
                      </Text>
                    )}
                  </View>
                  <Text className="font-bold text-primary/60">
                    {formatPrice(configuration.vehiclePrice)}
                  </Text>
                </View>
              </View>
            </View>
          )}

          {/* Motore */}
          <View className="flex-row items-center gap-4 rounded-lg border border-border p-4">
            <View className="flex-col gap-2 w-full">
              <Text className="text-sm italic text-muted-foreground">
                Motore
              </Text>
              <View className="flex-row justify-between items-center w-full">
                <View className="flex-row gap-2 items-center">
                  <Text className="text-lg font-medium">
                    {configuration.engine?.name}
                  </Text>
                  <Badge className="capitalize" variant={"secondary"}>
                    <Text>{configuration.engine?.fuel}</Text>
                  </Badge>
                </View>
                <Text className="font-bold text-primary/60">
                  {formatPrice(configuration.enginePrice)}
                </Text>
              </View>
              <View className="flex-col gap-3 mt-2">
                <View className="flex-row flex-wrap gap-2 text-muted-foreground">
                  <View className="flex-row items-center gap-2 w-[47%]">
                    <Antenna size={16} className="text-muted-foreground" />
                    <Text className="text-sm text-muted-foreground capitalize">
                      {configuration.engine?.transmission}
                    </Text>
                  </View>
                  <View className="flex-row items-center gap-2 w-[47%]">
                    <Wind size={16} className="text-muted-foreground" />
                    <Text className="text-sm text-muted-foreground">
                      {configuration.engine?.power} kW
                    </Text>
                  </View>
                  <View className="flex-row items-center gap-2 w-[47%]">
                    <Leaf size={16} className="text-muted-foreground" />
                    <Text className="text-sm text-muted-foreground">
                      {configuration.engine?.emissions} g/km
                    </Text>
                  </View>
                  <View className="flex-row items-center gap-2 w-[47%]">
                    <Fuel size={16} className="text-muted-foreground" />
                    <Text className="text-sm text-muted-foreground">
                      {configuration.engine?.consumption}l/100km
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* Allestimento */}
          <View className="flex-row items-center gap-4 rounded-lg border border-border p-4">
            <View className="flex-col gap-2 w-full">
              <Text className="text-sm italic text-muted-foreground">
                Allestimento
              </Text>
              <View className="flex-row justify-between items-center w-full">
                <View className="flex-row gap-2 items-center">
                  <Text className="text-lg font-medium">
                    {configuration.setup?.name}
                  </Text>
                </View>
                <View className="flex-col gap-3 mt-2">
                  <Text className="font-bold text-primary/60">
                    {formatPrice(configuration.setupPrice)}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Colore */}
          <View className="flex-row items-center gap-4 rounded-lg border border-border p-4">
            <View className="flex-col gap-2 w-full">
              <Text className="text-sm italic text-muted-foreground">
                Colore
              </Text>
              <View className="flex-row justify-between items-center w-full">
                <View className="flex-row gap-2 items-center">
                  <View
                    className="size-8 rounded-full"
                    style={{ backgroundColor: configuration.color?.hexCode }}
                  />
                  <Text className="text-lg font-medium">
                    {configuration.color?.name}
                  </Text>
                </View>
                <View className="flex-col gap-3 mt-2">
                  <Text className="font-bold text-primary/60">
                    {/* Se il colore della configurazione fa parte del default colore, non mostro il prezzo  */}
                    {configuration.color?.id ===
                    configuration.vehicle?.defaultColor?.id
                      ? "Colore incluso nel prezzo base"
                      : formatPrice(configuration.colorPrice)}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Optionals */}
          {configuration.optionals && configuration.optionals.length > 0 && (
            <View className="flex-row items-center gap-4 rounded-lg border border-border p-4">
              <View className="flex-col w-full">
                <Text className="text-sm italic text-muted-foreground">
                  Optionals
                </Text>
                <View className="flex-col gap-2 w-full mt-1">
                  {configuration.optionals.map((opt) => (
                    <View
                      key={opt.id}
                      className="flex-row justify-between items-center w-full"
                    >
                      <Text className="font-medium text-base">{opt.name}</Text>
                      {opt.isIncluded ? (
                        <Badge variant={"secondary"}>
                          <Text>Incluso nell'allestimento</Text>
                        </Badge>
                      ) : (
                        <Text className="font-bold text-primary/60">
                          {formatPrice(configuration.colorPrice)}
                        </Text>
                      )}
                    </View>
                  ))}
                </View>
              </View>
            </View>
          )}

          {/* Utente */}
          {configuration.user && (
            <View className="flex-row items-center gap-4 rounded-lg border border-border p-4">
              <View className="flex-col gap-1 w-full">
                <Text className="text-sm italic text-muted-foreground">
                  Cliente
                </Text>
                <View className="flex-row justify-between items-center w-full">
                  <Text className="text-lg font-medium">
                    {configuration.user.fullName}
                  </Text>
                  <Text className="text-sm text-muted-foreground">
                    {configuration.user.email}
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>

        <Separator className="my-6" />

        <View className="gap-4">
          <View className="flex-row justify-between">
            <Text className="text-primary text-lg font-semibold">Totale</Text>
            <Text className="text-primary text-lg font-semibold">
              {formatPrice(configuration.totalPrice)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export { ShoppingCart1 };

