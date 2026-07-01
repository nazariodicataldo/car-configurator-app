import ResetPasswordForm from "@/components/reset-password-form";
import { ScrollView, View } from "react-native";

const ResetPasswordPage = () => {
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
        <ResetPasswordForm />
      </View>
    </ScrollView>
  );
};

export default ResetPasswordPage;
