import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Text } from "@/components/ui/text";
import { AuthService } from "@/features/auth/auth.service";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import { Link } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { View } from "react-native";
import Toast from "react-native-toast-message";
import { z } from "zod";

interface ForgotPasswordFormProps {
  heading?: string;
  buttonText?: string;
  signupText?: string;
  signupUrl?: string;
  className?: string;
}

const forgotPasswordSchema = z.object({
  email: z.email({ message: "Indirizzo email non valido" }),
});

export type ForgotPasswordData = z.infer<typeof forgotPasswordSchema>;

const ForgotPasswordForm = ({
  heading = "Hai dimenticato la tua password?",
  buttonText = "Richiedi link per reimpostare la password",
  signupText = "Non hai un account?",
  signupUrl = "/register",
  className,
}: ForgotPasswordFormProps) => {
  const { handleSubmit, control, formState, reset } =
    useForm<ForgotPasswordData>({
      defaultValues: {
        email: "",
      },
      resolver: zodResolver(forgotPasswordSchema),
    });

  const handleForgotPassword = async (data: ForgotPasswordData) => {
    let toastType = "";
    let text1 = "";

    try {
      const response = await AuthService.forgotPassword(data);

      if (!response.success) {
        throw new Error(response.message);
      }

      // Imposto i messsaggi
      toastType = "success";
      text1 =
        "È stato inviato un messaggio di verifica. Se l'email esiste, potrai modificare la password";

      reset();
    } catch (error) {
      console.log(error);
      // Imposto i messsaggi
      toastType = "error";
      text1 =
        error instanceof AxiosError
          ? (error.response?.data.message ??
            "Errore durante l'invio dell'email")
          : error instanceof Error
            ? error.message
            : "Errore sconosciuto";
    } finally {
      // Mostro il messaggio del toast
      Toast.show({
        type: toastType,
        text1,
      });
    }
  };

  return (
    <View className={cn("gap-6", className)}>
      <Card className="border-border/0 sm:border-border shadow-none sm:shadow-sm sm:shadow-black/5">
        <CardHeader className="items-center gap-4">
          <Link href={"/"} className="flex flex-row gap-2 items-center">
            <Text className="text-primary text-2xl font-semibold">
              Car Configurator
            </Text>
          </Link>
          <View className="items-center gap-1.5 sm:items-start">
            <CardTitle className="text-center text-xl sm:text-left">
              {heading}
            </CardTitle>
            <CardDescription className="text-center sm:text-left">
              Inserisci la tua email per reimpostare la password
            </CardDescription>
          </View>
        </CardHeader>
        <CardContent className="gap-6">
          <View className="gap-6">
            <View className="gap-1.5">
              <Label htmlFor="email">Email</Label>
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    id="email"
                    placeholder="m@example.com"
                    keyboardType="email-address"
                    autoComplete="email"
                    autoCapitalize="none"
                    onChangeText={onChange}
                    onBlur={onBlur}
                    value={value}
                    returnKeyType="send"
                    onSubmitEditing={handleSubmit(handleForgotPassword)}
                  />
                )}
              />
              {formState.errors.email && (
                <Text className="text-sm text-destructive">
                  {formState.errors.email.message}
                </Text>
              )}
            </View>

            <Link href={"/login"}>
              <Text className="text-sm font-medium text-primary underline underline-offset-4">
                Torna alla login
              </Text>
            </Link>

            <Button
              className="w-full"
              onPress={handleSubmit(handleForgotPassword)}
              disabled={formState.isSubmitting}
            >
              <Text>{formState.isSubmitting ? "Loading..." : buttonText}</Text>
            </Button>
          </View>
        </CardContent>
        <CardFooter className="items-center justify-center gap-2">
          <Text className="text-center text-sm text-muted-foreground">
            Non hai un account?
          </Text>
          <Link
            href={"/register"}
            className="font-medium text-primary underline underline-offset-2"
          >
            Registrati
          </Link>
        </CardFooter>
      </Card>
    </View>
  );
};

export default ForgotPasswordForm;
