import ForgotPasswordForm from "@/components/forgot-password-form";
import { ScrollView, View } from "react-native";

const ForgotPasswordPage = () => {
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
      <View className="w-full max-w-sm">
        <ForgotPasswordForm />
      </View>
    </ScrollView>
  );
};

export default ForgotPasswordPage;
