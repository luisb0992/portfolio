export type ThemeMode = "dark" | "light";

const STORAGE_KEY = "luisandev-theme";

const applyDom = (mode: ThemeMode) => {
  if (!import.meta.client) return;
  const root = document.documentElement;
  root.classList.toggle("theme-light", mode === "light");
  root.classList.toggle("theme-dark", mode === "dark");
  root.style.colorScheme = mode;
};

/**
 * Tema claro/oscuro con persistencia.
 */
export const useTheme = () => {
  const theme = useState<ThemeMode>("theme-mode", () => "dark");

  const setTheme = (mode: ThemeMode) => {
    theme.value = mode;
    applyDom(mode);
    if (import.meta.client) {
      localStorage.setItem(STORAGE_KEY, mode);
    }
  };

  const toggleTheme = () => {
    setTheme(theme.value === "dark" ? "light" : "dark");
  };

  onMounted(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
      return;
    }
    applyDom(theme.value);
  });

  return {
    theme,
    setTheme,
    toggleTheme,
    isDark: computed(() => theme.value === "dark"),
  };
};
