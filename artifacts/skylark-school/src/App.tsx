import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatbotWidget } from "@/components/layout/ChatbotWidget";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import NotFound from "@/pages/not-found";

import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import AcademicsPage from "@/pages/AcademicsPage";
import AdmissionsPage from "@/pages/AdmissionsPage";
import CampusLifePage from "@/pages/CampusLifePage";
import SmartCampusPage from "@/pages/SmartCampusPage";
import ParentPortalPage from "@/pages/ParentPortalPage";
import GalleryPage from "@/pages/GalleryPage";
import EventsPage from "@/pages/EventsPage";
import CareersPage from "@/pages/CareersPage";
import ContactPage from "@/pages/ContactPage";

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/about" component={AboutPage} />
          <Route path="/academics" component={AcademicsPage} />
          <Route path="/admissions" component={AdmissionsPage} />
          <Route path="/campus-life" component={CampusLifePage} />
          <Route path="/smart-campus" component={SmartCampusPage} />
          <Route path="/parent-portal" component={ParentPortalPage} />
          <Route path="/gallery" component={GalleryPage} />
          <Route path="/events" component={EventsPage} />
          <Route path="/careers" component={CareersPage} />
          <Route path="/contact" component={ContactPage} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <ChatbotWidget />
      <WhatsAppButton />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
