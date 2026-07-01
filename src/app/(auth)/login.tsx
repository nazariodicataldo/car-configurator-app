import SignInForm from "@/components/sign-in-form";
import { ScrollView, View } from "react-native";

const LoginPage = () => {
  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        display: "flex",
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 8,
      }}
      keyboardDismissMode="interactive"
    >
      <View className="w-full max-w-md">
        <SignInForm />
      </View>
    </ScrollView>
  );
};

export default LoginPage;
