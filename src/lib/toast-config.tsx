// lib/toast-config.tsx
import { CheckCircle2, XCircle } from "lucide-react-native";
import { useColorScheme } from "nativewind";
import { Text, View } from "react-native";

const tokens = {
  light: {
    popover: "#f8f4ee",
    popoverForeground: "#4a3b33",
    border: "#e4d9bc",
    mutedForeground: "#78716c",
    destructive: "#991b1b",
    success: "#4d7c0f",
  },
  dark: {
    popover: "#292524",
    popoverForeground: "#f5f5f4",
    border: "#44403c",
    mutedForeground: "#a8a29e",
    destructive: "#dc2626",
    success: "#65a30d",
  },
};

// --radius: 0.3rem ≈ 4.8px
const RADIUS = 5;

function useToastTokens() {
  const { colorScheme } = useColorScheme();
  return tokens[colorScheme === "dark" ? "dark" : "light"];
}

function ToastCard({
  type,
  text1,
  text2,
}: {
  type: "success" | "error";
  text1?: string;
  text2?: string;
}) {
  const t = useToastTokens();
  const accent = type === "success" ? t.success : t.destructive;
  const Icon = type === "success" ? CheckCircle2 : XCircle;

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        width: "92%",
        backgroundColor: t.popover,
        borderRadius: RADIUS,
        borderWidth: 1,
        borderColor: t.border,
        paddingVertical: 13,
        paddingHorizontal: 14,
        // shadow-sm del tema
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
      }}
    >
      <Icon size={18} color={accent} />
      <View style={{ flex: 1 }}>
        {text1 ? (
          <Text
            style={{
              fontSize: 14,
              fontWeight: "500",
              color: t.popoverForeground,
            }}
          >
            {text1}
          </Text>
        ) : null}
        {text2 ? (
          <Text
            style={{
              fontSize: 13,
              color: t.mutedForeground,
              marginTop: 2,
            }}
          >
            {text2}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

export const toastConfig = {
  success: ({ text1, text2 }: any) => (
    <ToastCard type="success" text1={text1} text2={text2} />
  ),
  error: ({ text1, text2 }: any) => (
    <ToastCard type="error" text1={text1} text2={text2} />
  ),
};
