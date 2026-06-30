import { SignInForm } from "@/components/sign-in-form";
import { View } from "react-native";

const LoginPage = () => {
  return (
    <View className="w-full h-full my-auto bg-background dark:bg-background-dark">
      <SignInForm />
    </View>
  );
};

export default LoginPage;
