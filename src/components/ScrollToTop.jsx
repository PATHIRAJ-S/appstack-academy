import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  // 1. Disable browser automatic scroll restoration so every page refresh starts at the very top (Hero)
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // Clean any lingering anchor hash from previous sessions/bookmarks
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    // Immediately snap to the top of the page
    window.scrollTo(0, 0);
  }, []);

  // 2. On route change, reset viewport to the top of the page
  useEffect(() => {
    let triggered = false;
    try {
      triggered = sessionStorage.getItem('scroll_to_enquiry') === 'true';
      if (triggered) {
        sessionStorage.removeItem('scroll_to_enquiry');
      }
    } catch {
      // ignore storage errors
    }

    if (triggered) {
      const timer = setTimeout(() => {
        const target =
          document.getElementById('enquiry-form') ||
          document.getElementById('enquiry') ||
          document.getElementById('contact');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
      return () => clearTimeout(timer);
    }

    // Default: Always scroll to top immediately on route change
    window.scrollTo(0, 0);
  }, [pathname]);

  // 3. Show floating button when scrolled down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-[#2563EB] text-white shadow-xl hover:bg-blue-700 hover:shadow-2xl focus:outline-none transition-all duration-300 group cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
