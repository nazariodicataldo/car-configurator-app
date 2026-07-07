// app/+not-found.tsx
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { Link } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import { View } from "react-native";

export default function NotFoundPage() {
  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <View className="max-w-sm gap-2 w-full">
        <Text className="text-5xl font-semibold text-primary animate-bounce text-center">
          404 - Pagina non trovata
        </Text>

        <Text className="text-lg text-foreground text-center">
          Ops! Sei finito su una pagina inesistente oppure spostata. Torna sulla
          home per poter continuare a navigare dentro l'app
        </Text>

        <Link href="/" asChild>
          <Button
            size="lg"
            className="mt-2 w-max flex-row items-center gap-2 mx-auto"
          >
            <Text className="text-primary-foreground">Torna alla home</Text>
            <Icon as={ChevronRight} className="text-primary-foreground" />
          </Button>
        </Link>
      </View>
    </View>
  );
}
