import { Outlet, useLocation } from "react-router";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { Toaster } from "./components/ui/sonner";
import { PageTransition } from "./components/page-transition";
import { useEffect } from "react";

export function RootLayout() {
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header handles the scroll progress bar internally */}
      <Header />
      <main className="flex-1">
        <PageTransition key={location.pathname}>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
      <Toaster position="top-center" />
    </div>
  );
}