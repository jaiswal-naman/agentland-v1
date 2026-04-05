"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Platform", href: "#platform" },
  { label: "FAQ", href: "#faq" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#09090B]/80 backdrop-blur-xl border-b border-white/[0.06]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-0.5 select-none">
          <span className="text-[#6366F1] text-2xl font-bold leading-none">
            .
          </span>
          <span className="text-[#EDEDED] text-lg font-bold tracking-tight font-[family-name:var(--font-space-grotesk)]">
            AgentLand
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-sm text-[#A1A1A1] transition-colors duration-200 hover:text-[#EDEDED]"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-[#6366F1] transition-all duration-300 ease-out group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a
            href="#book-demo"
            className="inline-flex items-center gap-1 bg-[#6366F1] text-white text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200 hover:glow-indigo-strong hover:-translate-y-0.5"
            style={{
              boxShadow:
                "0 0 0 1px rgba(99,102,241,0.3), 0 4px 16px rgba(0,0,0,0.3)",
            }}
          >
            Book a Demo
            <span className="ml-0.5">&rarr;</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="relative z-50 flex md:hidden h-10 w-10 items-center justify-center"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <div className="flex flex-col items-end gap-[5px]">
            <span
              className={`block h-[1.5px] bg-[#EDEDED] transition-all duration-300 ease-out ${
                mobileOpen
                  ? "w-5 translate-y-[6.5px] rotate-45"
                  : "w-5"
              }`}
            />
            <span
              className={`block h-[1.5px] bg-[#EDEDED] transition-all duration-300 ease-out ${
                mobileOpen ? "w-0 opacity-0" : "w-3.5"
              }`}
            />
            <span
              className={`block h-[1.5px] bg-[#EDEDED] transition-all duration-300 ease-out ${
                mobileOpen
                  ? "w-5 -translate-y-[6.5px] -rotate-45"
                  : "w-4"
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-b border-white/[0.06] bg-[#09090B]/95 backdrop-blur-xl"
          >
            <div className="flex flex-col gap-1 px-6 pb-6 pt-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                  className="text-base text-[#A1A1A1] py-3 border-b border-white/[0.04] transition-colors hover:text-[#EDEDED]"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#book-demo"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: navLinks.length * 0.06,
                  duration: 0.3,
                }}
                className="mt-3 inline-flex items-center justify-center gap-1 bg-[#6366F1] text-white text-sm font-medium px-4 py-3 rounded-lg"
              >
                Book a Demo &rarr;
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
