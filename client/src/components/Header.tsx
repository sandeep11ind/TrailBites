import { Moon, Sun, Type, Contrast } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "@/contexts/ThemeProvider";
import { useAccessibility } from "@/contexts/AccessibilityProvider";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { fontSize, setFontSize, highContrast, toggleHighContrast } = useAccessibility();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <span className="font-display text-xl font-bold" aria-label="Trail Chef Logo">TC</span>
          </div>
          <h1 className="font-display text-2xl font-bold">
            <span className="sr-only">Trail Chef - </span>
            Trail Chef
          </h1>
        </div>

        <nav className="flex items-center gap-2" aria-label="Accessibility controls">
          <Button
            size="icon"
            variant="ghost"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            data-testid="button-theme-toggle"
          >
            {theme === "light" ? (
              <Moon className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Sun className="h-5 w-5" aria-hidden="true" />
            )}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                aria-label="Font size options"
                data-testid="button-font-size"
              >
                <Type className="h-5 w-5" aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => setFontSize("small")}
                data-testid="menuitem-font-small"
                className={fontSize === "small" ? "bg-accent" : ""}
              >
                Small
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setFontSize("medium")}
                data-testid="menuitem-font-medium"
                className={fontSize === "medium" ? "bg-accent" : ""}
              >
                Medium
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setFontSize("large")}
                data-testid="menuitem-font-large"
                className={fontSize === "large" ? "bg-accent" : ""}
              >
                Large
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setFontSize("xl")}
                data-testid="menuitem-font-xl"
                className={fontSize === "xl" ? "bg-accent" : ""}
              >
                Extra Large
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            size="icon"
            variant="ghost"
            onClick={toggleHighContrast}
            aria-label={`${highContrast ? "Disable" : "Enable"} high contrast mode`}
            aria-pressed={highContrast}
            data-testid="button-contrast-toggle"
            className={highContrast ? "bg-accent" : ""}
          >
            <Contrast className="h-5 w-5" aria-hidden="true" />
          </Button>
        </nav>
      </div>
    </header>
  );
}
