import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme } from "nativewind";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

export type ThemeMode = "system" | "light" | "dark";

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => Promise<void>;
  themeLoading: boolean;
}

const THEME_STORAGE_KEY = "habloom_theme_mode";

const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const { setColorScheme } = useColorScheme();
  const [theme, setThemeMode] = useState<ThemeMode>("system");
  const [themeLoading, setThemeLoading] = useState(true);

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        const selectedTheme: ThemeMode =
          savedTheme === "light" || savedTheme === "dark"
            ? savedTheme
            : "system";

        setThemeMode(selectedTheme);
        setColorScheme(selectedTheme);
      } catch {
        setColorScheme("system");
      } finally {
        setThemeLoading(false);
      }
    };

    loadTheme();
  }, [setColorScheme]);

  const setTheme = async (newTheme: ThemeMode) => {
    setThemeMode(newTheme);
    setColorScheme(newTheme);

    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, newTheme);
    } catch {
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themeLoading }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider.");
  }

  return context;
};
