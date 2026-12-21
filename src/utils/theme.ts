export type ThemePreference = "light" | "system" | "dark";

const THEME_KEY = "rubik_theme";
const THEME_COLORS = { light: "#f1f5f9", dark: "#04091a" };
const DARK_QUERY = "(prefers-color-scheme: dark)";

/** Runs inline in <head>, before first paint, so the page never flashes the wrong theme. */
export const themeScript = `(function(){var p=null;try{p=localStorage.getItem("${THEME_KEY}")}catch(e){}
var d=p==="dark"||(p!=="light"&&matchMedia("${DARK_QUERY}").matches);
document.documentElement.classList.toggle("dark",d);
var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=d?"${THEME_COLORS.dark}":"${THEME_COLORS.light}"})()`;

const listeners = new Set<() => void>();
// Used when storage is unavailable, so the choice still holds until reload.
let fallback: ThemePreference = "system";

export const getThemePreference = (): ThemePreference => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "light" || saved === "dark" ? saved : "system";
  } catch {
    return fallback;
  }
};

const applyTheme = () => {
  const preference = getThemePreference();
  const dark =
    preference === "dark" ||
    (preference === "system" && window.matchMedia(DARK_QUERY).matches);

  document.documentElement.classList.toggle("dark", dark);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", dark ? THEME_COLORS.dark : THEME_COLORS.light);
};

export const setThemePreference = (preference: ThemePreference) => {
  fallback = preference;
  try {
    if (preference === "system") localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, preference);
  } catch {
    // Storage is blocked: the in-memory fallback applies.
  }
  applyTheme();
  listeners.forEach((listener) => listener());
};

/** Follows changes made here, in other tabs, and in the operating system. */
export const subscribeToTheme = (listener: () => void) => {
  const media = window.matchMedia(DARK_QUERY);
  const onStorage = () => {
    applyTheme();
    listener();
  };

  listeners.add(listener);
  media.addEventListener("change", applyTheme);
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    media.removeEventListener("change", applyTheme);
    window.removeEventListener("storage", onStorage);
  };
};
