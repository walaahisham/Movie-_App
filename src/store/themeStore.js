import { create } from "zustand";
import { persist } from "zustand/middleware";
import { applyTheme } from "../utils/applyTheme";
import { getInitialTheme } from "../utils/getInitialTheme";

export const useThemeStore = create(
  persist(
    (set) => ({
      theme: getInitialTheme(),

      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "light" ? "dark" : "light",
        })),

      setTheme: (theme) => set({ theme }),
    }),
    { name: "theme-storage" },
  ),
  ); 
applyTheme(useThemeStore.getState().theme);
useThemeStore.subscribe((state) => applyTheme(state.theme));
