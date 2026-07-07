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
import { useAuthUserStore } from "@/features/auth/auth.store";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import { Link, useRouter } from "expo-router";
import { EyeClosed, EyeIcon } from "lucide-react-native";
import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, type TextInput, View } from "react-native";
import Toast from "react-native-toast-message";
import { z } from "zod";

interface SignInFormProps {
  heading?: string;
  buttonText?: string;
  className?: string;
}

const loginSchema = z.object({
  email: z.email({ message: "Indirizzo email non valido" }),
  password: z
    .string()
    .min(8, { message: "La password deve essere di almeno 8 caratteri" }),
});

export type LoginData = z.infer<typeof loginSchema>;

const SignInForm = ({
  heading = "Accedi al tuo account",
  buttonText = "Accedi",
  className,
}: SignInFormProps) => {
  const { handleSubmit, control, formState, reset } = useForm<LoginData>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  const { login } = useAuthUserStore();

  const [showPassword, setShowPassword] = useState(false);
  const passwordInputRef = useRef<TextInput>(null);

  const router = useRouter();

  const handleLogin = async (data: LoginData) => {
    let toastType = "";
    let text1 = "";
    try {
      const response = await AuthService.login(data);

      const { user, token } = response.data;
      login(user, token);
      reset();

      // Imposto i messsaggi
      toastType = "success";
      text1 = `Accesso effettuato con successo`;

      router.push("/me");
    } catch (error) {
      console.log(error);
      // Imposto i messsaggi
      toastType = "error";

      text1 =
        error instanceof AxiosError
          ? error.response?.data.message
          : "Errore durante l'accesso";
    } finally {
      // Mostro il messaggio del toast
      Toast.show({
        type: toastType,
        text1,
      });
    }
  };

  function onEmailSubmitEditing() {
    passwordInputRef.current?.focus();
  }

  return (
    <View className={cn("gap-6", className)}>
      <Card className="border-border/0 sm:border-border shadow-none sm:shadow-sm sm:shadow-black/5">
        <CardHeader className="items-start gap-4">
          <Link
            href={"/"}
            className="flex flex-row gap-2 items-center justify-center w-full"
          >
            <Text className="text-primary text-2xl font-semibold">
              Car Configurator
            </Text>
          </Link>
          <View className="items-center gap-1.5 sm:items-start">
            <CardTitle className="text-center text-xl sm:text-left">
              {heading}
            </CardTitle>
            <CardDescription className="text-center sm:text-left">
              Bentornato! Accedi per continuare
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
                    onSubmitEditing={onEmailSubmitEditing}
                    returnKeyType="next"
                    submitBehavior="submit"
                  />
                )}
              />
              {formState.errors.email && (
                <Text className="text-sm text-destructive">
                  {formState.errors.email.message}
                </Text>
              )}
            </View>

            <View className="gap-1.5">
              <Label htmlFor="password">Password</Label>
              <View className="flex-row items-center gap-2">
                <Controller
                  control={control}
                  name="password"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      ref={passwordInputRef}
                      id="password"
                      placeholder="********"
                      secureTextEntry={!showPassword}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      value={value}
                      returnKeyType="send"
                      onSubmitEditing={handleSubmit(handleLogin)}
                      className="flex-1"
                    />
                  )}
                />
                <Pressable onPress={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeClosed /> : <EyeIcon />}
                </Pressable>
              </View>
              <Link
                href={"/forgot-password"}
                className="text-muted-foreground underline"
              >
                Hai dimenticato la password?
              </Link>
              {formState.errors.password && (
                <Text className="text-sm text-destructive">
                  {formState.errors.password.message}
                </Text>
              )}
            </View>

            <Button
              className="w-full"
              onPress={handleSubmit(handleLogin)}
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

export default SignInForm;
