import { ThemeInitializer } from "@/components/theme-initializer";
import { PortalHost } from "@rn-primitives/portal";
import { Slot } from "expo-router";
import { View } from "react-native";

export default function RootLayout() {
  return (
    <View className="w-full bg-background dark:bg-background-dark min-h-screen">
      <ThemeInitializer />
      <Slot />
      <PortalHost />
    </View>
  );
}
