import { ThemeInitializer } from "@/components/theme-initializer";
import { useAuthUserStore } from "@/features/auth/auth.store";
import { useThemeStore } from "@/lib/theme.store";
import { toastConfig } from "@/lib/toast-config";
import { useHydration } from "@/lib/useHydration";
import { PortalHost } from "@rn-primitives/portal";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Slot } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import Toast from "react-native-toast-message";

export default function RootLayout() {
  const authHydrated = useHydration(useAuthUserStore);
  const themeHydrated = useHydration(useThemeStore);

  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
          },
        },
      }),
  );

  if (!authHydrated || !themeHydrated) return null;

  return (
    <View className="w-full bg-background flex-1">
      <QueryClientProvider client={queryClient}>
        <ThemeInitializer />
        <Slot />
        <PortalHost />
      </QueryClientProvider>
      <Toast visibilityTime={3000} config={toastConfig} />
    </View>
  );
}
