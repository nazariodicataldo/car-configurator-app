import { useAuthUserStore } from "@/features/auth/auth.store";
import { Redirect } from "expo-router";
import "../../global.css";

export default function Index() {
  const { token } = useAuthUserStore();

  return <Redirect href={token ? "/me" : "/login"} />;
}
