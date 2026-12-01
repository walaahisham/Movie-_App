import { create } from "zustand";
import { persist } from "zustand/middleware";
import { applyTheme } from "../utils/applyTheme";
import { getInitialTheme } from "../utils/getInitialTheme";

export const useThemeStore = create(
  persist(
    (set) => ({
      theme: getInitialTheme(),

      toggleTheme: () =>
        set((state) => {
          const newTheme = state.theme === "light" ? "dark" : "light";
          applyTheme(newTheme);
          return { theme: newTheme };
        }),

      setTheme: (theme) => {
        applyTheme(theme);
        set({ theme });
      },
    }),

    {
      name: "theme-storage",
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyTheme(state.theme);
        }
      },
    },
  ),
);