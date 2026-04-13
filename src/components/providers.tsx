import Preloader from "./preloader";
import { ThemeProvider } from "./theme-provider";
import { Toaster } from "./ui/toaster";

import { TooltipProvider } from "./ui/tooltip";
import { LanguageProvider } from "@/contexts/language-context";

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return <ThemeProvider
    attribute="class"
    defaultTheme="dark"
    disableTransitionOnChange
  >
    <LanguageProvider>
      <Preloader>
        <TooltipProvider>
          {children}
        </TooltipProvider>
        <Toaster />
      </Preloader>
    </LanguageProvider>
  </ThemeProvider>;
};
