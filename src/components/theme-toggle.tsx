import { useThemeStore } from "@/lib/theme.store";
import { Moon, Sun } from "lucide-react-native";
import { useColorScheme } from "nativewind";
import { useEffect, useRef } from "react";
import { Animated, Pressable, View } from "react-native";

const TRACK_WIDTH = 64; // w-16
const TRACK_HEIGHT = 32; // h-8
const THUMB_SIZE = 24; // h-6 w-6
const PADDING = 4; // distanza dal bordo (left-1 / top-1)

export function ThemeToggle() {
  const { theme, toggle } = useThemeStore();
  const { setColorScheme } = useColorScheme();
  const isDark = theme === "dark";

  // Animated value: 0 = light, 1 = dark
  const anim = useRef(new Animated.Value(isDark ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: isDark ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isDark]);

  // Il thumb parte ancorato a left: PADDING (sinistra).
  // Il translateX è solo l'offset aggiuntivo per raggiungere il bordo destro.
  const thumbTranslateX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, TRACK_WIDTH - THUMB_SIZE - PADDING * 2],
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
        className="relative rounded-full border border-border bg-secondary"
        style={{ width: TRACK_WIDTH, height: TRACK_HEIGHT }}
      >
        {/* Track fill */}
        <View
          className={`absolute inset-0 rounded-full ${
            isDark ? "bg-primary/15" : "bg-primary/10"
          }`}
        />

        {/* Animated thumb — ancorato a sinistra, si muove solo con translateX */}
        <Animated.View
          style={{
            width: THUMB_SIZE,
            height: THUMB_SIZE,
            left: PADDING,
            top: PADDING * 2,
            transform: [{ translateX: thumbTranslateX }],
          }}
          className="absolute z-10 items-center justify-center rounded-full bg-primary shadow-sm"
        >
          {isDark ? (
            <Moon size={14} className="text-primary-foreground" />
          ) : (
            <Sun size={14} className="text-primary-foreground" />
          )}
        </Animated.View>
      </Pressable>
    </View>
  );
}
