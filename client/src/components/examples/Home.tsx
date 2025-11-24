import Home from "@/pages/Home";
import { ThemeProvider } from "@/contexts/ThemeProvider";
import { AccessibilityProvider } from "@/contexts/AccessibilityProvider";

export default function HomeExample() {
  return (
    <ThemeProvider>
      <AccessibilityProvider>
        <Home />
      </AccessibilityProvider>
    </ThemeProvider>
  );
}
