import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Link, useLocalSearchParams } from "expo-router";
import { ChevronRight, CircleAlert, CircleCheck } from "lucide-react-native";
import { Text, View } from "react-native";

export default function EmailVerifyPage() {
  const { status, message } = useLocalSearchParams<{
    status?: string;
    message?: string;
  }>();

  const isError = status === "invalid";
  const isAlreadyVerified = status === "already_verified";

  const title = isError
    ? "Verifica non riuscita"
    : isAlreadyVerified
      ? "Email già verificata"
      : "Grazie per aver verificato la tua email";

  const description =
    message ??
    (isError
      ? "Il link utilizzato non è valido o è scaduto."
      : isAlreadyVerified
        ? "Il tuo account risulta già confermato, puoi continuare a usare l'app normalmente."
        : "Ora potrai accedere e creare e salvare configurazioni delle tue auto preferite!");

  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <View className="max-w-sm gap-2 w-full">
        <Icon
          as={isError ? CircleAlert : CircleCheck}
          size={40}
          className={isError ? "mb-1 text-destructive mx-auto" : "mb-1 text-primary mx-auto"}
        />

        <Text
          className={`text-2xl text-center font-semibold ${
            isError ? "text-destructive" : "text-primary"
          }`}
        >
          {title}
        </Text>

        <Text className="text-lg text-foreground text-center">{description}</Text>

        <Link href="/" asChild>
          <Button size="lg" className="mt-2 w-max flex-row items-center gap-2 mx-auto">
            <Text className="text-primary-foreground">Torna alla home</Text>
            <Icon as={ChevronRight} className="text-primary-foreground" />
          </Button>
        </Link>
      </View>
    </View>
  );
}