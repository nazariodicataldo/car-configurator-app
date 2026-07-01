import { useThemeStore } from "@/lib/theme.store";
import { Moon, Sun } from "lucide-react-native";
import { useColorScheme } from "nativewind";
import { useEffect, useRef } from "react";
import { Animated, Pressable, View } from "react-native";

export function ThemeToggle() {
  const { theme, toggle } = useThemeStore();
  const { setColorScheme } = useColorScheme();
  const isDark = theme === "dark";

  // Sync NativeWind color scheme with the Zustand store
  /* useEffect(() => {
    setColorScheme(isDark ? "dark" : "light");
  }, [isDark]); */

  // Animated value: 0 = light, 1 = dark
  const anim = useRef(new Animated.Value(isDark ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: isDark ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isDark]);

  // Thumb translates from x=4 (light) to x=30 (dark) — mirroring translate-x-1 / translate-x-7.5
  const thumbTranslateX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [4, 30],
  });

  return (
    <View className="flex-row items-center justify-between gap-3 px-2">
      <Pressable
        onPress={toggle}
        accessibilityLabel={
          isDark ? "Passa al tema chiaro" : "Passa al tema scuro"
        }
        accessibilityRole="switch"
        accessibilityState={{ checked: isDark }}
        className="relative h-7 w-14 items-center justify-center rounded-full border border-border bg-secondary"
      >
        {/* Track fill */}
        <View
          className={`absolute inset-0 rounded-full ${
            isDark ? "bg-primary/15" : "bg-primary/10"
          }`}
        />

        {/* Animated thumb */}
        <Animated.View
          style={{ transform: [{ translateX: thumbTranslateX }] }}
          className="absolute z-10 h-5 w-5 items-center justify-center rounded-full bg-primary shadow-sm"
        >
          {isDark ? (
            <Moon size={12} className="text-primary-foreground" />
          ) : (
            <Sun size={12} className="text-primary-foreground" />
          )}
        </Animated.View>
      </Pressable>
    </View>
  );
}
