import SignUpForm from "@/components/sign-up-form";
import { ScrollView, View } from "react-native";

const RegisterPage = () => {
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
        <SignUpForm />
      </View>
    </ScrollView>
  );
};

export default RegisterPage;
