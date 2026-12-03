"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return <button type="button" className="yy-icon-button yy-theme-toggle" aria-label="Switch color theme" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}><Sun className="yy-sun" size={18}/><Moon className="yy-moon" size={18}/></button>;
}
