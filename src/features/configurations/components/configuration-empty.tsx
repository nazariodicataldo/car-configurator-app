import { PackageOpen } from "lucide-react-native";
import { Text, View } from "react-native";

const EmptyConfigurations = () => {
  return (
    <View className="w-full items-center justify-center gap-4 py-10 px-6">
      <View className="items-center justify-center size-16 rounded-full bg-muted">
        <PackageOpen className="size-7 text-muted-foreground" />
      </View>

      <View className="items-center gap-1">
        <Text className="text-base font-semibold text-foreground text-center">
          Nessuna configurazione creata
        </Text>
        <Text className="text-sm text-muted-foreground text-center">
          Non hai ancora creato una configurazione
        </Text>
      </View>

      {/* <View className="flex-row justify-center gap-2 mt-2">
        <Link href="/configurator" asChild>
          <Button>
            <Text>Crea una configurazione</Text>
          </Button>
        </Link>
      </View> */}
    </View>
  );
};

export { EmptyConfigurations };
