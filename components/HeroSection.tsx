"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function HeroSection() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const wordVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { type: "spring", stiffness: 80, damping: 18 },
    },
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero-bg.png')" }}
      />

      {/* Dark overlay to ensure text readability */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to right, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.75) 50%, rgba(5,5,5,0.5) 100%)",
        }}
      />

      {/* Secondary vertical gradient for bottom fade */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(5,5,5,0.3) 0%, rgba(5,5,5,0.1) 40%, rgba(5,5,5,0.7) 90%, rgba(5,5,5,1) 100%)",
        }}
      />

      {/* Ambient glow orbs */}
      <div
        className="absolute top-[-20%] right-[10%] w-[500px] h-[500px] rounded-full pointer-events-none z-[2]"
        style={{
          background:
            "radial-gradient(circle, rgba(232,114,42,0.08) 0%, transparent 60%)",
          filter: "blur(80px)",
        }}
      />

      {/* tsParticles - floating gold dust */}
      {init && (
        <Particles
          id="hero-particles"
          className="absolute inset-0 z-[3]"
          options={{
            background: { color: { value: "transparent" } },
            fpsLimit: 60,
            particles: {
              color: { value: ["#E8722A", "#F39C12", "#ffffff"] },
              links: { enable: false },
              move: {
                direction: "none",
                enable: true,
                outModes: { default: "out" },
                random: true,
                speed: 0.3,
                straight: false,
              },
              number: { density: { enable: true, width: 1200, height: 1200 }, value: 35 },
              opacity: { value: { min: 0.1, max: 0.35 } },
              shape: { type: "circle" },
              size: { value: { min: 0.5, max: 2 } },
            },
            detectRetina: true,
          }}
        />
      )}

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pt-32 pb-20">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex items-center gap-3 mb-8"
        >
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-[0.15em] uppercase"
            style={{
              background: "rgba(232,114,42,0.08)",
              border: "1px solid rgba(232,114,42,0.2)",
              color: "var(--accent-orange)",
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{
                background: "var(--accent-orange)",
                boxShadow: "0 0 8px rgba(232,114,42,0.6)",
                animation: "pulse-glow 2s ease-in-out infinite",
              }}
            />
            SN IoE, Delhi NCR · 28 Oct 2026
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.9] tracking-tight mb-8"
          style={{ fontFamily: "var(--font-display)" }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            variants={wordVariants}
            className="block text-gradient-flame"
          >
            Business
          </motion.span>
          <motion.span
            variants={wordVariants}
            className="block mt-2"
            style={{
              WebkitTextStroke: "1.5px rgba(255,255,255,0.15)",
              color: "transparent",
            }}
          >
            Conclave
          </motion.span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-sm sm:text-base max-w-lg leading-relaxed mb-12"
          style={{
            color: "var(--text-secondary)",
            fontFamily: "var(--font-body)",
          }}
        >
          India&apos;s boldest student business conclave. Where future founders
          pitch ideas, build networks, and shape the next era of commerce.
        </motion.p>

        {/* CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="flex flex-wrap items-center gap-4"
        >
          <a href="#speakers">
            <button className="btn-primary">Meet Our Speakers →</button>
          </a>
          <a href="#about">
            <button className="btn-secondary">About the Conclave</button>
          </a>
        </motion.div>
      </div>

      {/* Bottom Stats Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="relative z-10 w-full mt-auto"
        style={{
          background: "rgba(255,255,255,0.02)",
          borderTop: "1px solid var(--border-subtle)",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 lg:px-16 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "Edition", value: "2026" },
            { label: "Speakers", value: "8+" },
            { label: "Attendees", value: "1,200+" },
            { label: "Prize Pool", value: "₹5L+" },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col gap-1">
              <span
                className="text-[10px] uppercase tracking-[0.2em] font-medium"
                style={{ color: "var(--text-muted)" }}
              >
                {item.label}
              </span>
              <span
                className="text-lg font-bold"
                style={{
                  fontFamily: "var(--font-display)",
                  color:
                    idx === 0
                      ? "var(--accent-orange)"
                      : "var(--text-primary)",
                }}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
