import { Header } from "../Header";
import { ThemeProvider } from "@/contexts/ThemeProvider";
import { AccessibilityProvider } from "@/contexts/AccessibilityProvider";

export default function HeaderExample() {
  return (
    <ThemeProvider>
      <AccessibilityProvider>
        <Header />
      </AccessibilityProvider>
    </ThemeProvider>
  );
}
