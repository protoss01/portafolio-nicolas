import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type ThemeContextValue = {
  dark: boolean;
  setDark: (value: boolean) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark") return true;
    if (savedTheme === "light") return false;

    return true;
  });

  useEffect(() => {
    localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  }, [dark]);

  const value = useMemo(
    () => ({
      dark,
      setDark,
      toggleTheme: () => setDark((current) => !current),
    }),
    [dark]
  );

  return (
    <ThemeContext.Provider value={value}>
      <div className={dark ? "dark" : ""}>{children}</div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme debe usarse dentro de ThemeProvider");
  }

  return context;
}