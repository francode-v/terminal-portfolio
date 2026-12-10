export const THEMES = ["papel", "midnight"] as const;

export type Theme = (typeof THEMES)[number];

export const THEME_STORAGE_KEY = "francode-theme";

export const LIGHT_THEME: Theme = "papel";
export const DARK_THEME: Theme = "midnight";

export const THEME_LABELS: Record<Theme, string> = {
  papel: "Claro",
  midnight: "Oscuro",
};

export const THEME_COLORS: Record<Theme, string> = {
  papel: "#f4f1e9",
  midnight: "#070a0f",
};

export function isTheme(value: unknown): value is Theme {
  return (
    typeof value === "string" && (THEMES as readonly string[]).includes(value)
  );
}

export function resolveTheme(stored: unknown, prefersDark: boolean): Theme {
  if (isTheme(stored)) return stored;
  return prefersDark ? DARK_THEME : LIGHT_THEME;
}

export function toggleTheme(current: string | undefined): Theme {
  return current === DARK_THEME ? LIGHT_THEME : DARK_THEME;
}

export function initialTheme(): Theme {
  let stored: unknown = null;

  try {
    stored = localStorage.getItem(THEME_STORAGE_KEY);
  } catch {}

  return resolveTheme(
    stored,
    matchMedia("(prefers-color-scheme: dark)").matches,
  );
}

export function storeTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {}
}

export function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  root.dataset.theme = theme;

  const meta = document.querySelector<HTMLMetaElement>("[data-theme-color]");
  if (meta) meta.content = THEME_COLORS[theme];
}
