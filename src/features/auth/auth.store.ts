import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { User } from "../configurations/configuration.type";

type AuthState = {
  user: User | undefined;
  token: string | undefined;
  login: (user: User, token: string) => void;
  logout: () => void;
};

export const useAuthUserStore = create<AuthState>()(
  persist(
    (set) => ({
      user: undefined,
      token: undefined,
      login: (user, token) => {
        set({ user, token });
      },
      logout: () => set({ user: undefined, token: undefined }),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
