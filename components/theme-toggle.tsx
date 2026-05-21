"use client";

import * as React from "react";
import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const cycleTheme = React.useCallback(() => {
    const next =
      theme === "light" ? "dark" : theme === "dark" ? "system" : "light";
    setTheme(next);
  }, [theme, setTheme]);

  const label =
    theme === "light"
      ? "Light mode (click for dark)"
      : theme === "dark"
      ? "Dark mode (click for system)"
      : "System mode (click for light)";

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={cycleTheme}
      title={mounted ? label : "Toggle theme"}
      aria-label={mounted ? label : "Toggle theme"}
      suppressHydrationWarning
    >
      {mounted ? (
        theme === "light" ? (
          <Sun className="h-4 w-4" />
        ) : theme === "dark" ? (
          <Moon className="h-4 w-4" />
        ) : (
          <Monitor className="h-4 w-4" />
        )
      ) : (
        <Sun className="h-4 w-4 opacity-0" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
