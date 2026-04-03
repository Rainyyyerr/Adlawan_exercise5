// ═══════════════════════════════════════════════════════════════
// THEME STORE — React Context for light/dark mode
// Persists via AsyncStorage. Toggle switches palettes.
// ═══════════════════════════════════════════════════════════════

import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";
import { DarkColors, LightColors } from "../constants/theme";

export type Theme = "light" | "dark";

export interface ThemeContextValue {
  theme: Theme;
  colors: typeof DarkColors;
  toggleTheme: () => Promise<void>;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [isLoaded, setIsLoaded] = useState(false);

  const colors = theme === "dark" ? DarkColors : LightColors;

  // Load persisted theme
  useEffect(() => {
    AsyncStorage.getItem("theme")
      .then((stored) => {
        if (stored) {
          setTheme(stored as Theme);
        }
      })
      .finally(() => setIsLoaded(true));
  }, []);

  const toggleTheme = async () => {
    const newTheme: Theme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    await AsyncStorage.setItem("theme", newTheme);
  };

  if (!isLoaded) {
    return (
      <ThemeContext.Provider value={{ theme, colors, toggleTheme }}>
        {children}
      </ThemeContext.Provider>
    );
  }

  return (
    <ThemeContext.Provider value={{ theme, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}

