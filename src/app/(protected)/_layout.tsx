import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { AuthService } from "@/features/auth/auth.service";
import { useAuthUserStore } from "@/features/auth/auth.store";
import { Redirect, Stack, useRouter } from "expo-router";
import { BrainCircuit, LogOut } from "lucide-react-native";
import { Text, View } from "react-native";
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
        contentStyle: {
          padding: 8,
        },
        header: () => (
          <View className="flex-row items-center justify-between px-6">
            <BrainCircuit />
            <View className="flex-row items-center gap-2">
              <Button onPress={handleLogout}>
                <Icon as={LogOut} className="text-primary-foreground" />
                <Text>Logout</Text>
              </Button>
              <ThemeToggle />
            </View>
          </View>
        ),
      }}
    />
  );
}
