import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { NavbarProvider, useNavbar } from "@/contexts/NavbarContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { Navbar as NavbarComponent } from "@/components/ui";

const queryClient = new QueryClient();

// Composant qui utilise le contexte Navbar
const NavbarWrapper = () => {
  const { hideLogo } = useNavbar();
  
  return (
    <NavbarComponent 
      logo="/logo-ernest-DUuBZcWTinvert.png"
      hideLogo={hideLogo}
    />
  );
};

const AppContent = () => (
  <BrowserRouter>
    <NavbarWrapper />
    <Routes>
      <Route path="/" element={<Index />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <NavbarProvider>
        <AppContent />
      </NavbarProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
