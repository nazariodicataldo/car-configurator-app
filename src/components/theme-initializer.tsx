import { useThemeStore } from "@/lib/theme.store";
import { useColorScheme } from "nativewind";
import { useEffect } from "react";

export function ThemeInitializer() {
  const theme = useThemeStore((s) => s.theme);
  const { setColorScheme } = useColorScheme();

  useEffect(() => {
    setColorScheme(theme);
  }, [theme, setColorScheme]);

  return null;
}
