"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
export function ThemeToggle({locale="en"}:{locale?:string}) {
  const { resolvedTheme, setTheme } = useTheme();
  return <button type="button" className="yy-icon-button yy-theme-toggle" aria-label={locale==="ar"?"تغيير المظهر":locale==="fr"?"Changer le thème":"Switch color theme"} onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}><Sun className="yy-sun" size={18}/><Moon className="yy-moon" size={18}/></button>;
}
