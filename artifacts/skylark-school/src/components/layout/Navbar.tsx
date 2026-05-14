import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Academics", href: "/academics" },
    { name: "Campus Life", href: "/campus-life" },
    { name: "Smart Campus", href: "/smart-campus" },
    { name: "Parent Portal", href: "/parent-portal" },
    { name: "Gallery", href: "/gallery" },
    { name: "Events", href: "/events" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <motion.header
      className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-shadow duration-300"
      animate={{ boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.10)" : "none" }}
      data-testid="navbar"
    >
      <div
        className={`container mx-auto flex items-center justify-between px-4 transition-all duration-300 ${scrolled ? "h-12" : "h-16"}`}
      >
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <motion.div
            className="rounded-full bg-primary flex items-center justify-center overflow-hidden"
            animate={{ width: scrolled ? 28 : 32, height: scrolled ? 28 : 32 }}
            transition={{ duration: 0.25 }}
          >
            <span className="text-primary-foreground font-bold text-lg">S</span>
          </motion.div>
          <motion.span
            className="font-serif font-bold hidden sm:inline-block text-foreground"
            animate={{ fontSize: scrolled ? "1rem" : "1.125rem" }}
            transition={{ duration: 0.25 }}
          >
            The Sky Lark School
          </motion.span>
        </Link>

        <nav className="hidden md:flex items-center gap-5 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="transition-colors hover:text-primary text-muted-foreground hover:text-foreground"
            >
              {link.name}
            </Link>
          ))}
          <Link href="/admissions">
            <Button
              variant="default"
              className="bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300"
              size={scrolled ? "sm" : "default"}
              data-testid="button-nav-admissions"
            >
              Admissions
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-label="Toggle theme"
            data-testid="button-theme-toggle"
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>
        </nav>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-mobile-menu">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="flex items-center gap-2 mb-8 mt-2">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold">S</span>
              </div>
              <span className="font-serif font-bold text-lg">The Sky Lark School</span>
            </div>
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href} className="text-base font-medium hover:text-primary transition-colors">
                  {link.name}
                </Link>
              ))}
              <Link href="/admissions">
                <Button className="w-full mt-4 bg-accent text-accent-foreground" data-testid="button-mobile-admissions">Admissions</Button>
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  );
}
