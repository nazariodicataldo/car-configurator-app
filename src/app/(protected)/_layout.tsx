import { ThemeToggle } from "@/components/theme-toggle";
import { Stack } from "expo-router";
import { BrainCircuit } from "lucide-react-native";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProtectedLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Stack
      screenOptions={{
        contentStyle: {
          paddingTop: insets.top,
        },
        header: () => (
          <View className="flex-row items-center justify-between px-6">
            <BrainCircuit />
            <View className="flex-row items-center gap-2">
              <ThemeToggle />
            </View>
          </View>
        ),
      }}
    />
  );
}
