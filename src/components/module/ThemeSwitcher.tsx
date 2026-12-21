"use client";

import { useSyncExternalStore } from "react";
import { MdDarkMode, MdLightMode, MdOutlineDesktopWindows } from "react-icons/md";
import {
  getThemePreference,
  setThemePreference,
  subscribeToTheme,
  type ThemePreference,
} from "@/src/utils/theme";

const options = [
  { value: "light", label: "Light theme", Icon: MdLightMode },
  { value: "system", label: "Use system theme", Icon: MdOutlineDesktopWindows },
  { value: "dark", label: "Dark theme", Icon: MdDarkMode },
] as const;

const ThemeSwitcher = () => {
  const preference = useSyncExternalStore<ThemePreference | null>(
    subscribeToTheme,
    getThemePreference,
    () => null
  );

  return (
    <div role="group" aria-label="Theme" className="flex rounded-lg border border-line bg-inset p-0.5">
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          aria-label={label}
          aria-pressed={preference === value}
          title={label}
          onClick={() => setThemePreference(value)}
          className="flex h-9 w-9 items-center justify-center rounded-md text-lg text-muted transition-colors hover:text-fg aria-pressed:bg-surface aria-pressed:text-accent aria-pressed:shadow-card"
        >
          <Icon aria-hidden />
        </button>
      ))}
    </div>
  );
};

export default ThemeSwitcher;
