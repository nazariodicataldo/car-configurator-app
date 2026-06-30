import { UserProfile1 } from "@/components/user-profile";
import { View } from "react-native";

const MePage = () => {
  return (
    <View className="bg-background dark:bg-background-dark min-h-screen flex justify-center items-center">
      <UserProfile1 />
    </View>
  );
};

export default MePage;
