import { useEffect, useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

function RouteScrollReset() {
  const location = useLocation();

  useEffect(() => {
    if (!('scrollRestoration' in window.history)) return;

    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';

    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  useLayoutEffect(() => {
    if (location.hash) return;

    if (location.pathname.startsWith('/services/')) {
      const resetScroll = () => {
        const previousScrollBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = 'auto';
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        document.documentElement.style.scrollBehavior = previousScrollBehavior;
      };
      const frame = window.requestAnimationFrame(resetScroll);
      const timeouts = [0, 80, 240, 520].map((delay) => window.setTimeout(resetScroll, delay));
      resetScroll();

      return () => {
        window.cancelAnimationFrame(frame);
        timeouts.forEach((timeout) => window.clearTimeout(timeout));
      };
    }
  }, [location.pathname, location.hash, location.key]);

  return null;
}

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-lime selection:text-ink overflow-x-hidden">
      <RouteScrollReset />
      <Navbar />
      <main className="flex-grow pt-12 overflow-hidden">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
