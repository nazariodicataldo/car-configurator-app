import { useAuthUserStore } from "@/features/auth/auth.store";
import { Redirect, Slot } from "expo-router";

export default function AuthLayout() {
  const token = useAuthUserStore((state) => state.token);

  if (token) {
    return <Redirect href="/me" />;
  }

  return <Slot />;
}
