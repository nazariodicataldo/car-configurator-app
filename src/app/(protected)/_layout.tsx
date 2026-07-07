import logo from "@/assets/images/logo.png";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { AuthService } from "@/features/auth/auth.service";
import { useAuthUserStore } from "@/features/auth/auth.store";
import { Redirect, Stack, useRouter } from "expo-router";
import { LogOut } from "lucide-react-native";
import { Image, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

export default function ProtectedLayout() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const { token, logout } = useAuthUserStore();

  if (!token) {
    return <Redirect href="/login" />;
  }

  async function handleLogout() {
    let toastType = "";
    let text1 = "";
    try {
      // Chiamo il metodo di logout dal service
      const message = await AuthService.logout();

      // Aggiorno lo stato dell'utente
      logout();

      // Imposto i messsaggi
      toastType = "success";
      text1 = message;

      // Redirect su login
      router.push("/login");
    } catch (error) {
      console.log(error);
      // Imposto i messsaggi
      toastType = "errore";

      text1 = error instanceof Error ? error.message : "Errore sconosciuto";
    } finally {
      // Mostro il messaggio del toast
      Toast.show({
        type: toastType,
        text1,
      });
    }
  }

  return (
    <Stack
      screenOptions={{
        header: () => (
          <View className="flex-row bg-card items-center justify-between border-b border-border px-6 py-3">
            {/* Logo */}
            <View className="flex-row items-center gap-2">
              <View className="items-center justify-center rounded-lg bg-primary size-12">
                <Image
                  source={logo}
                  style={{ width: 48, height: 48 }}
                  resizeMode="contain"
                />
              </View>
              <Text className="text-base font-semibold">Car Configurator</Text>
            </View>

            {/* Azioni */}
            <View className="flex-row items-center gap-1">
              <ThemeToggle />
              <Button variant="ghost" size="icon" onPress={handleLogout}>
                <Icon as={LogOut} className="text-foreground" size={24} />
                <Text className="sr-only">Logout</Text>
              </Button>
            </View>
          </View>
        ),
      }}
    />
  );
}
