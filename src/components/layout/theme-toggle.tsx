"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [theme, setTheme] = React.useState<"light" | "dark">("dark");

  React.useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <Button
      variant="ghost"
      onClick={toggleTheme}
      className="w-full justify-start gap-2 px-2"
    >
      {theme === "dark" ? <Sun /> : <Moon />}
      <span className="group-data-[collapsible=icon]:hidden">
        {theme === "dark" ? "Modo Claro" : "Modo Oscuro"}
      </span>
      <span className="sr-only">Cambiar tema</span>
    </Button>
  );
}
