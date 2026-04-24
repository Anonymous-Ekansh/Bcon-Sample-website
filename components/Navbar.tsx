"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Speakers", href: "#speakers" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 w-full z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(5,5,5,0.85)"
            : "rgba(5,5,5,0.4)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.06)"
            : "1px solid transparent",
        }}
      >
        <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 lg:px-16 flex items-center justify-between h-16 lg:h-20">
          {/* Logo — using the third image (Business Conclave logo with flame) */}
          <Link href="/" className="flex items-center gap-3 group">
            <img
              alt="Business Conclave"
              src="/logo.png"
              className="h-12 lg:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="relative text-sm font-medium tracking-wide transition-colors duration-300 hover:text-white group"
                style={{ color: "var(--text-secondary)" }}
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-[2px] rounded-full transition-all duration-300 group-hover:w-full"
                  style={{ background: "var(--accent-orange)" }}
                />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href="https://instagram.com/snioebusinessconclave"
              target="_blank"
              rel="noreferrer"
              className="transition-opacity hover:opacity-80"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/snioe-business-conclave/"
              target="_blank"
              rel="noreferrer"
              className="transition-opacity hover:opacity-80"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href="#speakers">
              <button className="btn-primary text-xs px-5 py-2.5">
                Register Now →
              </button>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="flex lg:hidden flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="w-6 h-[2px] rounded-full transition-all duration-300"
              style={{
                background: "var(--text-primary)",
                transform: mobileOpen ? "rotate(45deg) translate(4px, 4px)" : "none",
              }}
            />
            <span
              className="w-6 h-[2px] rounded-full transition-all duration-300"
              style={{
                background: "var(--text-primary)",
                opacity: mobileOpen ? 0 : 1,
              }}
            />
            <span
              className="w-6 h-[2px] rounded-full transition-all duration-300"
              style={{
                background: "var(--text-primary)",
                transform: mobileOpen ? "rotate(-45deg) translate(4px, -4px)" : "none",
              }}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="fixed inset-0 z-40 pt-20 px-6"
          style={{
            background: "rgba(5,5,5,0.97)",
            backdropFilter: "blur(20px)",
          }}
        >
          <div className="flex flex-col gap-6 mt-8">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-2xl font-bold transition-colors"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--text-primary)",
                }}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-6">
              <button className="btn-primary w-full">Register Now →</button>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}
