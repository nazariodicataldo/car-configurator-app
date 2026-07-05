import { cn, formatDate, formatPrice } from "@/lib/utils";
import { Pressable, Text, View } from "react-native";
import { Configuration } from "../configuration.type";

interface ConfigurationCardProps {
  configuration: Configuration;
  className?: string;
  onPress: () => void;
}

export function ConfigurationCard({
  configuration,
  className,
  onPress,
}: ConfigurationCardProps) {
  const date = formatDate(configuration.createdAt);
  const optionalsCount =
    configuration.optionals?.filter((o) => !o.isIncluded).length ?? 0;

  return (
    <Pressable
      onPress={onPress}
      className={cn(
        "w-64 rounded-xl border border-border bg-card overflow-hidden active:opacity-80 active:scale-[0.98]",
        className,
      )}
      android_ripple={{ color: "rgba(0,0,0,0.05)" }}
    >
      {/* Fascia colore in cima */}
      <View
        className="h-1.5 w-full"
        style={{
          backgroundColor:
            configuration.color?.hexCode ?? "hsl(var(--primary))",
        }}
      />

      <View className="p-4 flex flex-col gap-3">
        {/* Nome + data */}
        <View className="flex-row items-start justify-between gap-2">
          <Text
            numberOfLines={1}
            className="font-semibold text-base leading-tight text-foreground flex-1"
          >
            {configuration.name}
          </Text>
          <Text className="text-xs text-muted-foreground shrink-0">{date}</Text>
        </View>

        {/* Veicolo + allestimento */}
        <View className="flex flex-col gap-0.5">
          <Text className="text-sm font-medium text-primary">
            {configuration.vehicle?.name}
          </Text>
          <Text className="text-xs text-muted-foreground">
            {configuration.engine?.name} · {configuration.setup?.name}
          </Text>
        </View>

        {/* Footer: optional + prezzo */}
        <View className="flex-row items-center justify-between pt-3 border-t border-border">
          <Text className="text-xs text-muted-foreground">
            {optionalsCount > 0
              ? `${optionalsCount} optional`
              : "Nessun optional"}
          </Text>
          <Text className="text-sm font-bold text-primary">
            {formatPrice(configuration.totalPrice)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
