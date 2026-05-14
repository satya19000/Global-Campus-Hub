import { lazy, Suspense } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatbotWidget } from "@/components/layout/ChatbotWidget";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { PageSkeleton } from "@/components/ui/page-skeleton";
import NotFound from "@/pages/not-found";

const HomePage = lazy(() => import("@/pages/HomePage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const AcademicsPage = lazy(() => import("@/pages/AcademicsPage"));
const AdmissionsPage = lazy(() => import("@/pages/AdmissionsPage"));
const CampusLifePage = lazy(() => import("@/pages/CampusLifePage"));
const SmartCampusPage = lazy(() => import("@/pages/SmartCampusPage"));
const ParentPortalPage = lazy(() => import("@/pages/ParentPortalPage"));
const GalleryPage = lazy(() => import("@/pages/GalleryPage"));
const EventsPage = lazy(() => import("@/pages/EventsPage"));
const CareersPage = lazy(() => import("@/pages/CareersPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));

const queryClient = new QueryClient();

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" as const } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2, ease: "easeIn" as const } },
};

function AnimatedRoutes() {
  const [location] = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="flex-grow"
      >
        <Suspense fallback={<PageSkeleton />}>
          <Switch location={location}>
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
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <AnimatedRoutes />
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
            <Layout />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
