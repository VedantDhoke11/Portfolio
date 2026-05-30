"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileText, Terminal } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Certifications", id: "certifications" },
  { label: "Education", id: "education" },
  { label: "Leadership", id: "leadership" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);

  // Monitor scroll to update active nav link, background opacity, and visibility
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Determine visibility based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scroll down
        setVisible(false);
      } else {
        // Scroll up
        setVisible(true);
      }

      lastScrollY = currentScrollY;
      setScrolled(currentScrollY > 20);

      // Simple intersection observer logic for section detection
      const scrollPosition = currentScrollY + 200;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: (visible || mobileMenuOpen) ? 0 : -100, opacity: (visible || mobileMenuOpen) ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl transition-all duration-300 rounded-full px-6 py-3 glass-panel ${
          scrolled ? "bg-slate-950/80 shadow-lg border-emerald-500/10" : "bg-transparent border-transparent"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <div 
            onClick={() => handleNavClick("home")} 
            className="flex items-center gap-2 cursor-pointer text-emerald-400 font-bold tracking-wider text-xl group"
          >
            <Terminal className="w-5 h-5 transition-transform group-hover:rotate-6 text-emerald-400" />
            <span className="text-white group-hover:text-emerald-400 transition-colors">
              VEDANT<span className="text-emerald-400">.D</span>
            </span>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-all ${
                  activeSection === item.id
                    ? "text-emerald-400 bg-emerald-500/10"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Call-to-action button */}
          <div className="hidden md:block">
            <a
              href="https://drive.google.com/file/d/1AwCJMl_m9QpI1KaZqz-i5roIQ38o1Au3/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-emerald-500 hover:bg-emerald-600 text-slate-950 transition-all duration-300 shadow-md shadow-emerald-500/20 active:scale-95 cursor-pointer"
            >
              <FileText className="w-4.5 h-4.5" />
              Resume
            </a>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href="https://drive.google.com/file/d/1AwCJMl_m9QpI1KaZqz-i5roIQ38o1Au3/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-600 transition-all cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              Resume
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/5 transition-all"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 left-[2.5%] right-[2.5%] z-45 md:hidden glass-panel rounded-2xl p-6 shadow-2xl flex flex-col gap-3"
          >
            {NAV_ITEMS.map((item, idx) => (
              <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.04 }}
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeSection === item.id
                    ? "text-emerald-400 bg-emerald-500/10 font-semibold"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
