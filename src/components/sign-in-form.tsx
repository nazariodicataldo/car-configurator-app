import { Button } from "@/components/ui/button";
import { AuthService } from "@/features/auth/auth.service";
import { useAuthUserStore } from "@/features/auth/auth.store";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useRouter } from "expo-router";
import { EyeClosed, EyeIcon, Mail, Terminal } from "lucide-react-native";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, Text, View } from "react-native";
import { z } from "zod";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface SignInFormProps {
  heading?: string;
  buttonText?: string;
  googleText?: string;
  signupText?: string;
  signupUrl?: string;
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
  heading = "Accedi",
  buttonText = "Accedi",
  signupText = "Non hai un account?",
  signupUrl = "/register",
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
  const [alert, setAlert] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const router = useRouter();

  const handleLogin = async (data: LoginData) => {
    try {
      const response = await AuthService.login(data);

      const { user, token } = response.data;
      login(user, token);
      setAlert({ type: "success", message: "Accesso andato a buon fine" });
      reset();

      router.push("/me");
    } catch (error: any) {
      setAlert({ type: "error", message: error.message });
    }
  };

  return (
    <View className={cn("flex-1 ", className)}>
      <Card className="flex-1 items-center justify-center">
        {/* Logo */}
        <CardHeader className="flex flex-col items-center gap-6">
          <Link href={"/"} className="flex flex-row gap-2 items-center">
            {/* <Image
              source={logo}
              resizeMode="contain"
              style={{ width: 64, height: 64 }}
            /> */}
            <CardTitle className="text-primary text-2xl font-semibold">
              Car Configurator
            </CardTitle>
          </Link>
        </CardHeader>
        <CardContent>
          {alert && (
            <Alert
              /* icon={
                alert.type === "error" ? (
                  <AlertCircleIcon />
                ) : (
                  <CheckCircle2Icon />
                )
              } */
              icon={Terminal}
              variant={alert.type === "error" ? "destructive" : "default"}
              className="w-full max-w-sm"
            >
              <AlertTitle>
                {alert.type === "error" ? "Errore" : "Successo"}
              </AlertTitle>
              <AlertDescription>{alert.message}</AlertDescription>
            </Alert>
          )}

          <View className="flex w-full flex-col items-start gap-y-4">
            {heading && (
              <Text className="text-xl font-semibold">{heading}</Text>
            )}

            <View className="w-full flex flex-col gap-1">
              <Label htmlFor="email">Email</Label>
              <View className="flex flex-row items-center gap-2">
                <Mail />
                <Controller
                  control={control}
                  name="email"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      id="email"
                      placeholder="Email"
                      onChangeText={onChange}
                      onBlur={onBlur}
                      value={value}
                      autoCapitalize="none"
                      keyboardType="email-address"
                      className="text-sm flex-1"
                    />
                  )}
                />
              </View>
              {formState.errors.email && (
                <Text className="text-sm text-destructive">
                  {formState.errors.email.message}
                </Text>
              )}
            </View>

            <View className="w-full flex flex-col gap-1">
              <Label htmlFor="password">Password</Label>
              <View className="flex flex-row items-center gap-2">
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

            {/* <Link
              href={"/forgot-password"}
              className="font-medium text-primary"
            >
              Password dimenticata?
            </Link> */}

            <Button
              onPress={handleSubmit(handleLogin)}
              className="w-full"
              disabled={formState.isSubmitting}
            >
              <Text>{formState.isSubmitting ? "Loading..." : buttonText}</Text>
            </Button>
          </View>

          <View className="flex flex-row justify-center gap-1">
            <Text className="text-sm text-muted-foreground">{signupText}</Text>
            {/* <Link href={signupUrl} className="font-medium text-primary">
              Registrati
            </Link> */}
          </View>
        </CardContent>
      </Card>
    </View>
  );
};

export { SignInForm };
