// app/(me)/_layout.tsx
import { Slot } from "expo-router";
import { ScrollView } from "react-native";

export default function MeLayout() {
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{
        flexGrow: 1,
        alignItems: "center",
        padding: 16,
      }}
    >
      <Slot />
    </ScrollView>
  );
}
