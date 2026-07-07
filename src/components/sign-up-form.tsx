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
import { Link, useRouter } from "expo-router";
import { ChevronRight, EyeClosed, EyeIcon } from "lucide-react-native";
import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, type TextInput, View } from "react-native";
import Toast from "react-native-toast-message";
import { z } from "zod";

interface SignUpFormProps {
  heading?: string;
  buttonText?: string;
  signupText?: string;
  signupUrl?: string;
  className?: string;
}

const registerSchema = z
  .object({
    firstName: z
      .string()
      .min(3, { message: "Il nome deve essere di almeno 3 caratteri" }),
    lastName: z
      .string()
      .min(3, { message: "Il cognome deve essere di almeno 3 caratteri" }),
    email: z.email({ message: "Indirizzo email non valido" }),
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

export type RegisterData = z.infer<typeof registerSchema>;

const SignUpForm = ({
  heading = "Crea il tuo account",
  buttonText = "Crea account",
  signupText = "Hai già un account?",
  signupUrl = "/login",
  className,
}: SignUpFormProps) => {
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterData>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      passwordConfirmation: "",
    },
    resolver: zodResolver(registerSchema),
  });

  const router = useRouter();

  const [showEmailToVerify, setShowEmailToVerify] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const lastNameInputRef = useRef<TextInput>(null);
  const emailInputRef = useRef<TextInput>(null);
  const passwordInputRef = useRef<TextInput>(null);
  const passwordConfirmationInputRef = useRef<TextInput>(null);

  const onSubmit = async (data: RegisterData) => {
    let toastType = "";
    let text1 = "";

    try {
      // Convertire i nomi in snake case
      const snakeCaseData = {
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        password: data.password,
        password_confirmation: data.passwordConfirmation,
      };

      const response = await AuthService.register(snakeCaseData);

      if (!response.success) {
        throw new Error(response.message);
      }

      // Imposto i messsaggi
      toastType = "success";
      text1 = response.message;

      reset();
      setShowEmailToVerify(data.email);
    } catch (error) {
      console.log(error);
      // Imposto i messsaggi
      toastType = "error";

      text1 =
        error instanceof AxiosError
          ? (error.response?.data.message ?? "Errore durante la registrazione")
          : error instanceof Error
            ? error.message
            : "Errore durante la registrazione";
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
      {!showEmailToVerify ? (
        <Card className="border-border/0 sm:border-border shadow-none sm:shadow-sm sm:shadow-black/5">
          <CardHeader className="items-start gap-4">
            <Link
              href={"/"}
              className="flex flex-row gap-2 justify-center w-full"
            >
              <Text className="text-primary text-2xl font-semibold">
                Car Configurator
              </Text>
            </Link>
            <View className="gap-1.5 items-start">
              <CardTitle className="text-center text-xl">{heading}</CardTitle>
              <CardDescription className="text-left">
                Benvenuto! Compila i campi per iniziare.
              </CardDescription>
            </View>
          </CardHeader>
          <CardContent className="gap-6">
            <View className="gap-6">
              <View className="gap-1.5">
                <Label htmlFor="firstName">Nome</Label>
                <Controller
                  control={control}
                  name="firstName"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      id="firstName"
                      placeholder="Mario"
                      onChangeText={onChange}
                      onBlur={onBlur}
                      value={value}
                      onSubmitEditing={() => lastNameInputRef.current?.focus()}
                      returnKeyType="next"
                      submitBehavior="submit"
                    />
                  )}
                />
                {errors.firstName && (
                  <Text className="text-sm text-destructive">
                    {errors.firstName.message}
                  </Text>
                )}
              </View>

              <View className="gap-1.5">
                <Label htmlFor="lastName">Cognome</Label>
                <Controller
                  control={control}
                  name="lastName"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      ref={lastNameInputRef}
                      id="lastName"
                      placeholder="Rossi"
                      onChangeText={onChange}
                      onBlur={onBlur}
                      value={value}
                      onSubmitEditing={() => emailInputRef.current?.focus()}
                      returnKeyType="next"
                      submitBehavior="submit"
                    />
                  )}
                />
                {errors.lastName && (
                  <Text className="text-sm text-destructive">
                    {errors.lastName.message}
                  </Text>
                )}
              </View>

              <View className="gap-1.5">
                <Label htmlFor="email">Email</Label>
                <Controller
                  control={control}
                  name="email"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      ref={emailInputRef}
                      id="email"
                      placeholder="m@example.com"
                      keyboardType="email-address"
                      autoComplete="email"
                      autoCapitalize="none"
                      onChangeText={onChange}
                      onBlur={onBlur}
                      value={value}
                      onSubmitEditing={() => passwordInputRef.current?.focus()}
                      returnKeyType="next"
                      submitBehavior="submit"
                    />
                  )}
                />
                {errors.email && (
                  <Text className="text-sm text-destructive">
                    {errors.email.message}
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
                        onSubmitEditing={() =>
                          passwordConfirmationInputRef.current?.focus()
                        }
                        returnKeyType="next"
                        submitBehavior="submit"
                        className="flex-1"
                      />
                    )}
                  />
                  <Pressable onPress={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeClosed /> : <EyeIcon />}
                  </Pressable>
                </View>
                {errors.password && (
                  <Text className="text-sm text-destructive">
                    {errors.password.message}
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
                        onSubmitEditing={handleSubmit(onSubmit)}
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
                {errors.passwordConfirmation && (
                  <Text className="text-sm text-destructive">
                    {errors.passwordConfirmation.message}
                  </Text>
                )}
              </View>

              <Button
                className="w-full"
                onPress={handleSubmit(onSubmit)}
                disabled={isSubmitting}
              >
                <Text>{isSubmitting ? "Loading..." : buttonText}</Text>
              </Button>
            </View>
          </CardContent>
          <CardFooter className="items-center justify-center gap-2">
            <Text className="text-center text-sm text-muted-foreground">
              {signupText}
            </Text>
            <Link
              href={"/login"}
              className="font-medium text-primary underline underline-offset-2"
            >
              Accedi
            </Link>
          </CardFooter>
        </Card>
      ) : (
        <Card className="border-border/0 sm:border-border shadow-none sm:shadow-sm sm:shadow-black/5">
          <CardContent className="gap-4 items-center py-8">
            <Text className="text-2xl font-semibold text-primary text-center">
              Grazie per esserti registrato
            </Text>
            <Text className="text-base text-center text-muted-foreground">
              Abbiamo inviato un&apos;email per verificare il tuo account e
              poter procedere all&apos;accesso
            </Text>
            <Button
              className="mt-2"
              size="lg"
              onPress={() => router.push("/login")}
            >
              <View className="flex-row items-center gap-2">
                <Text>Vai alla login</Text>
                <ChevronRight />
              </View>
            </Button>
          </CardContent>
        </Card>
      )}
    </View>
  );
};

export default SignUpForm;
