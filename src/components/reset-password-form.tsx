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
import { Link, useLocalSearchParams, useRouter } from "expo-router";
import { EyeClosed, EyeIcon } from "lucide-react-native";
import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, type TextInput, View } from "react-native";
import Toast from "react-native-toast-message";
import { z } from "zod";

interface ResetPasswordFormProps {
  heading?: string;
  buttonText?: string;
  signupText?: string;
  signupUrl?: string;
  className?: string;
}

const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, { message: "La password deve essere di almeno 8 caratteri" })
      .regex(/[a-z]/, {
        message: "La password deve includere una lettera minuscola",
      })
      .regex(/[A-Z]/, {
        message: "La password deve includere una lettera maiuscola",
      })
      .regex(/[0-9]/, { message: "La password deve includere un numero" })
      .regex(/[!$&=?]/, {
        message:
          "La password deve includere un carattere speciale tra ! & $ or ? or =",
      }),
    passwordConfirmation: z.string().min(8),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.passwordConfirmation) {
      ctx.addIssue({
        code: "custom",
        path: ["passwordConfirmation"],
        message: "Le due password non corrispondono",
      });
    }
  });

export type ResetPasswordData = z.infer<typeof resetPasswordSchema>;

const ResetPasswordForm = ({
  heading = "Reimposta la tua password",
  buttonText = "Cambia Password",
  signupText = "Non hai un account?",
  signupUrl = "/register",
  className,
}: ResetPasswordFormProps) => {
  const { handleSubmit, control, formState, reset } =
    useForm<ResetPasswordData>({
      defaultValues: {
        password: "",
        passwordConfirmation: "",
      },
      resolver: zodResolver(resetPasswordSchema),
    });

  const { token, email: userEmail } = useLocalSearchParams<{
    token?: string;
    email?: string;
  }>();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const passwordConfirmationInputRef = useRef<TextInput>(null);

  const router = useRouter();

  if (!token || !userEmail) {
    return (
      <View className={cn("gap-6", className)}>
        <Card className="border-border/0 sm:border-border shadow-none sm:shadow-sm sm:shadow-black/5">
          <CardContent className="items-center py-8">
            <Text className="text-center text-base text-destructive">
              Link di reset non valido
            </Text>
          </CardContent>
        </Card>
      </View>
    );
  }

  const handleResetPassword = async (data: ResetPasswordData) => {
    const newData = {
      ...data,
      password_confirmation: data.passwordConfirmation,
      token,
      email: userEmail,
    };

    let toastType = "";
    let text1 = "";

    try {
      const response = await AuthService.resetPassword(newData);

      if (!response.success) {
        throw new Error(response.message);
      }

      // Imposto i messsaggi
      toastType = "success";
      text1 = "Password modificata con successo";

      reset();
      router.push("/login");
    } catch (error) {
      console.log(error);
      // Imposto i messsaggi
      toastType = "error";
      text1 =
        error instanceof AxiosError
          ? (error.response?.data.message ??
            "Errore durante il reset della password")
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
              Imposta una nuova password per il tuo account
            </CardDescription>
          </View>
        </CardHeader>
        <CardContent className="gap-6">
          <View className="gap-6">
            <View className="gap-1.5">
              <Label htmlFor="password">Nuova Password</Label>
              <View className="flex-row items-center gap-2">
                <Controller
                  control={control}
                  name="password"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      id="password"
                      placeholder="********"
                      secureTextEntry={!showPassword}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      value={value}
                      returnKeyType="next"
                      submitBehavior="submit"
                      onSubmitEditing={() =>
                        passwordConfirmationInputRef.current?.focus()
                      }
                      className="flex-1"
                    />
                  )}
                />
                <Pressable onPress={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeClosed /> : <EyeIcon />}
                </Pressable>
              </View>
              {formState.errors.password && (
                <Text className="text-sm text-destructive">
                  {formState.errors.password.message}
                </Text>
              )}
            </View>

            <View className="gap-1.5">
              <Label htmlFor="passwordConfirmation">Conferma Password</Label>
              <View className="flex-row items-center gap-2">
                <Controller
                  control={control}
                  name="passwordConfirmation"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      ref={passwordConfirmationInputRef}
                      id="passwordConfirmation"
                      placeholder="********"
                      secureTextEntry={!showConfirmPassword}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      value={value}
                      returnKeyType="send"
                      onSubmitEditing={handleSubmit(handleResetPassword)}
                      className="flex-1"
                    />
                  )}
                />
                <Pressable
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeClosed /> : <EyeIcon />}
                </Pressable>
              </View>
              {formState.errors.passwordConfirmation && (
                <Text className="text-sm text-destructive">
                  {formState.errors.passwordConfirmation.message}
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
              onPress={handleSubmit(handleResetPassword)}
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

export default ResetPasswordForm;
