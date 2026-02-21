import { Link, useLocation } from "react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Scroll progress for the thin top bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  // Detect scroll to change header appearance
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // All pages with dark hero sections get transparent header on top
  const darkHeroPages = ["/", "/services", "/about", "/resources", "/contact", "/book-appointment"];
  const hasDarkHero = darkHeroPages.includes(location.pathname);
  const isTransparent = hasDarkHero && !scrolled;

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[200] origin-left pointer-events-none"
        style={{
          scaleX,
          background: isTransparent
            ? "linear-gradient(90deg, rgba(255,255,255,0.4), rgba(255,255,255,0.7))"
            : "linear-gradient(90deg, var(--foreground), rgba(26,26,26,0.6))",
        }}
      />

      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-400 ${
          isTransparent
            ? "bg-transparent border-b border-transparent"
            : scrolled
            ? "border-b border-border bg-background/85 backdrop-blur-xl shadow-sm"
            : "border-b border-border bg-background/90 backdrop-blur-md"
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <motion.div
                className="flex items-center gap-2"
                whileHover={{ opacity: 0.85 }}
              >
                {/* Logo mark */}
                <div
                  className={`h-7 w-7 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                    isTransparent ? "bg-white/10 border border-white/15" : "bg-foreground/5 border border-border"
                  }`}
                >
                  <svg className={`h-3.5 w-3.5 ${isTransparent ? "text-white/80" : "text-foreground/70"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <span
                  className={`text-lg tracking-tight transition-colors duration-300 ${
                    isTransparent ? "text-white" : "text-foreground"
                  }`}
                >
                  HealthCare<span className="font-medium">Plus</span>
                </span>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger
                      className={`bg-transparent hover:bg-transparent data-[state=open]:bg-transparent text-sm transition-colors ${
                        isTransparent ? "text-white/65 hover:text-white" : "text-foreground/65 hover:text-foreground"
                      }`}
                    >
                      Services
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[400px] gap-2 p-4 md:w-[480px] md:grid-cols-2">
                        {[
                          { href: "/services", title: "All Services", desc: "Browse our complete healthcare services" },
                          { href: "/services#telemedicine", title: "Telemedicine", desc: "Virtual consultations with our doctors" },
                          { href: "/services#primary-care", title: "Primary Care", desc: "Comprehensive primary healthcare" },
                          { href: "/services#specialty-care", title: "Specialty Care", desc: "Expert specialists for complex conditions" },
                        ].map((item) => (
                          <li key={item.href}>
                            <NavigationMenuLink asChild>
                              <Link
                                to={item.href}
                                className="block select-none space-y-1 rounded-lg p-3 leading-none no-underline outline-none transition-colors hover:bg-muted focus:bg-muted"
                              >
                                <div className="text-sm font-medium leading-none">{item.title}</div>
                                <p className="line-clamp-2 text-xs leading-snug text-muted-foreground mt-1">{item.desc}</p>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              {[
                { to: "/about", label: "About Us" },
                { to: "/resources", label: "Resources" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-sm transition-colors animated-underline ${
                    isTransparent
                      ? "text-white/65 hover:text-white"
                      : "text-foreground/65 hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA Buttons */}
            <div className="hidden md:flex items-center gap-2.5">
              <Link to="/login">
                <motion.span
                  className={`text-sm cursor-pointer transition-colors px-4 py-2 rounded-full ${
                    isTransparent
                      ? "text-white/65 hover:text-white"
                      : "text-foreground/65 hover:text-foreground"
                  }`}
                  whileHover={{ opacity: 0.85 }}
                >
                  Sign In
                </motion.span>
              </Link>
              <Link to="/book-appointment">
                <motion.button
                  className={`inline-flex items-center px-5 py-2 rounded-full text-sm transition-all ${
                    isTransparent
                      ? "bg-white text-[#0f0f0e] hover:bg-white/90"
                      : "bg-foreground text-background hover:bg-foreground/90"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book Appointment
                </motion.button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isTransparent ? "text-white" : "text-foreground"
              }`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={mobileMenuOpen ? "close" : "open"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </motion.div>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="md:hidden overflow-hidden border-t border-border bg-background/96 backdrop-blur-xl"
            >
              <motion.nav
                className="flex flex-col px-4 py-5 gap-1"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
                }}
              >
                {[
                  { to: "/services", label: "Services" },
                  { to: "/about", label: "About Us" },
                  { to: "/resources", label: "Resources" },
                  { to: "/contact", label: "Contact" },
                ].map((link) => (
                  <motion.div
                    key={link.to}
                    variants={{
                      hidden: { opacity: 0, x: -12 },
                      visible: { opacity: 1, x: 0 },
                    }}
                  >
                    <Link
                      to={link.to}
                      className="block py-2.5 px-3 rounded-lg text-sm text-foreground/65 hover:text-foreground hover:bg-foreground/5 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  className="pt-4 mt-2 border-t border-border flex flex-col gap-2"
                  variants={{
                    hidden: { opacity: 0, y: 8 },
                    visible: { opacity: 1, y: 0 },
                  }}
                >
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2.5 px-3 rounded-lg text-sm text-center text-foreground/65 hover:text-foreground border border-border hover:border-foreground/20 transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/book-appointment"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2.5 px-3 rounded-lg text-sm text-center bg-foreground text-background hover:bg-foreground/90 transition-colors"
                  >
                    Book Appointment
                  </Link>
                </motion.div>
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}