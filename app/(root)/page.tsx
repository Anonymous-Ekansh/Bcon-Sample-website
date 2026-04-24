"use client";

import React from "react";
import { motion } from "framer-motion";
import Navbar from "../../components/Navbar";
import HeroSection from "../../components/HeroSection";
import SpeakerMarquee from "../../components/SpeakerMarquee";
import SpeakerCards from "../../components/SpeakerCards";
import Highlights from "../../components/Highlights";

export default function Page() {
  return (
    <div
      className="w-screen min-h-screen overflow-x-hidden"
      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <HeroSection />

      {/* SPEAKER MARQUEE STRIP */}
      <SpeakerMarquee />

      {/* SPEAKER CARDS */}
      <SpeakerCards />

      {/* DIVIDER */}
      <div className="section-divider" />

      {/* HIGHLIGHTS - Club Activities Showcase */}
      <Highlights />

      {/* DIVIDER */}
      <div className="section-divider" />

      {/* ABOUT SECTION */}
      <section id="about" className="relative z-10 w-full py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            {/* Section header */}
            <div className="flex items-center gap-4 mb-4">
              <div className="accent-line" />
              <span
                className="text-xs font-semibold tracking-[0.2em] uppercase"
                style={{ color: "var(--accent-orange)" }}
              >
                About the Conclave
              </span>
            </div>
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Charting <span className="text-gradient-flame italic">New Horizons</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-10">
            {/* Left - About text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex gap-3 mb-6">
                <span
                  className="text-sm font-bold px-4 py-1.5 rounded-full"
                  style={{
                    background: "rgba(232,114,42,0.1)",
                    color: "var(--accent-orange)",
                    border: "1px solid rgba(232,114,42,0.2)",
                  }}
                >
                  #BusinessAndBeyond
                </span>
                <span
                  className="text-sm font-bold px-4 py-1.5 rounded-full"
                  style={{
                    background: "rgba(192,57,43,0.1)",
                    color: "#E74C3C",
                    border: "1px solid rgba(192,57,43,0.2)",
                  }}
                >
                  #13YearsOfInspiria
                </span>
              </div>

              <p
                className="text-sm sm:text-base leading-[1.8]"
                style={{ color: "var(--text-secondary)" }}
              >
                The SNIOE Business Conclave is an annual flagship event organized by
                Inspiria, the esteemed Business Society of Shiv Nadar University.
                This prestigious conclave serves as a platform for students and
                industry leaders to come together, exchange ideas, and explore
                various aspects of the business world.
              </p>
              <p
                className="text-sm sm:text-base leading-[1.8] mt-4"
                style={{ color: "var(--text-secondary)" }}
              >
                The conclave aims to provide an all-rounded experience that equips
                one with knowledge, networks, and inspiration. Whether you&apos;re a
                student, a budding entrepreneur, or a seasoned professional, our
                event offers something for everyone.
              </p>
              <p
                className="text-sm sm:text-base leading-[1.8] mt-4"
                style={{ color: "var(--text-secondary)" }}
              >
                This year, the celebrations are a notch bigger, better, and grander
                as we celebrate our legacy at Inspiria in 2026. We have curated this
                year&apos;s conclave, keeping in mind our motto —{" "}
                <span style={{ color: "var(--accent-orange)", fontWeight: 600 }}>
                  &lsquo;Business and Beyond&rsquo;
                </span>.
              </p>
            </motion.div>

            {/* Right - Highlight cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { number: "V", label: "Edition", sub: "Half a decade of excellence" },
                { number: "8+", label: "Speakers", sub: "Industry titans & innovators" },
                { number: "1.2K+", label: "Attendees", sub: "From colleges across India" },
                { number: "₹5L+", label: "Prize Pool", sub: "Across competitions" },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="glass-card p-6 flex flex-col justify-center"
                >
                  <span
                    className="text-3xl lg:text-4xl font-bold mb-1 text-gradient-flame"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {stat.number}
                  </span>
                  <span
                    className="text-xs font-semibold tracking-[0.15em] uppercase mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {stat.label}
                  </span>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {stat.sub}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="section-divider" />

      {/* CONTACT SECTION */}
      <section id="contact" className="relative z-10 w-full py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="accent-line" />
              <span
                className="text-xs font-semibold tracking-[0.2em] uppercase"
                style={{ color: "var(--accent-orange)" }}
              >
                Get in Touch
              </span>
            </div>
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl leading-tight mb-16"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Let&apos;s <span className="text-gradient-flame italic">Connect</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left - Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-center"
            >
              {/* Logo */}
              <div className="mb-8">
                <img
                  alt="Business Conclave"
                  src="/logo.png"
                  className="h-14 object-contain mb-6"
                />
              </div>

              <h3
                className="text-2xl font-bold mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Saanvi Jain
              </h3>
              <p className="text-sm mb-1" style={{ color: "var(--accent-orange)" }}>
                Head of Directors
              </p>

              <div className="flex items-center gap-4 mt-8">
                <a
                  href="https://instagram.com/snioebusinessconclave"
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card w-10 h-10 flex items-center justify-center rounded-full hover:border-[rgba(232,114,42,0.3)]"
                  style={{ transform: "none" }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/company/snioe-business-conclave/"
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card w-10 h-10 flex items-center justify-center rounded-full hover:border-[rgba(232,114,42,0.3)]"
                  style={{ transform: "none" }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </motion.div>

            {/* Right - Contact form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card p-8 lg:p-10"
              style={{ transform: "none" }}
            >
              <h3
                className="text-xl font-bold mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Send a Message
              </h3>
              <form className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label
                      className="text-[10px] font-semibold tracking-[0.2em] uppercase"
                      style={{ color: "var(--accent-orange)" }}
                    >
                      First Name
                    </label>
                    <input
                      className="w-full h-11 rounded-lg px-4 text-sm text-white outline-none transition-all duration-300 focus:border-[rgba(232,114,42,0.4)]"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid var(--border-card)",
                      }}
                      name="firstName"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      className="text-[10px] font-semibold tracking-[0.2em] uppercase"
                      style={{ color: "var(--accent-orange)" }}
                    >
                      Last Name
                    </label>
                    <input
                      className="w-full h-11 rounded-lg px-4 text-sm text-white outline-none transition-all duration-300 focus:border-[rgba(232,114,42,0.4)]"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid var(--border-card)",
                      }}
                      name="lastName"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    className="text-[10px] font-semibold tracking-[0.2em] uppercase"
                    style={{ color: "var(--accent-orange)" }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full h-11 rounded-lg px-4 text-sm text-white outline-none transition-all duration-300 focus:border-[rgba(232,114,42,0.4)]"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid var(--border-card)",
                    }}
                    name="email"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    className="text-[10px] font-semibold tracking-[0.2em] uppercase"
                    style={{ color: "var(--accent-orange)" }}
                  >
                    Message
                  </label>
                  <textarea
                    className="w-full rounded-lg p-4 text-sm text-white outline-none transition-all duration-300 focus:border-[rgba(232,114,42,0.4)] min-h-[120px] resize-none"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid var(--border-card)",
                    }}
                    name="message"
                  />
                </div>
                <div className="flex justify-end pt-2">
                  <button type="submit" className="btn-primary text-sm">
                    Send Message →
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="relative z-10 w-full py-8"
        style={{
          borderTop: "1px solid var(--border-subtle)",
          background: "rgba(255,255,255,0.015)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © 2026 Business Conclave, Inspiria — Shiv Nadar University. All rights
            reserved.
          </p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Designed with{" "}
            <span style={{ color: "var(--accent-orange)" }}>♦</span> by Inspiria
          </p>
        </div>
      </footer>
    </div>
  );
}
