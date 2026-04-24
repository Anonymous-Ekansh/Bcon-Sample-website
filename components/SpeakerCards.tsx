"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const speakers = [
  {
    name: "Rajesh Chopra",
    role: "Sr. VP & Head - Services South Asia",
    company: "Mastercard",
    type: "Keynote",
    initials: "RC",
    color: "#E8722A",
  },
  {
    name: "Puneet Anand",
    role: "Associate VP & Vertical Head",
    company: "Hyundai Motor India",
    type: "Keynote",
    initials: "PA",
    color: "#C0392B",
  },
  {
    name: "Adhish Rane",
    role: "Global Commercial Enablement, APAC & EMEA",
    company: "Google",
    type: "Workshop",
    initials: "AR",
    color: "#F39C12",
  },
  {
    name: "Aneesh Dhawan",
    role: "Director Enterprise Sales",
    company: "CommVault, Ex-Microsoft",
    type: "Canopy",
    initials: "AD",
    color: "#E67E22",
  },
  {
    name: "Manasij Ganguli",
    role: "Co-Founder & CEO",
    company: "ZapScale",
    type: "Canopy",
    initials: "MG",
    color: "#E8722A",
  },
  {
    name: "Bidhan Bidhuri",
    role: "COO & Co-Founder",
    company: "Taazaa",
    type: "Canopy",
    initials: "BB",
    color: "#C0392B",
  },
  {
    name: "Manish Gupta",
    role: "Director - Sourcing & Real Estate, APAC",
    company: "Aon",
    type: "Canopy",
    initials: "MG",
    color: "#F39C12",
  },
  {
    name: "Dolveen Bhatti",
    role: "Clarity Coach",
    company: "Independent",
    type: "Canopy",
    initials: "DB",
    color: "#E67E22",
  },
];

const typeBadgeStyles: Record<string, { bg: string; text: string; border: string }> = {
  Keynote: {
    bg: "rgba(232,114,42,0.1)",
    text: "#E8722A",
    border: "rgba(232,114,42,0.25)",
  },
  Workshop: {
    bg: "rgba(243,156,18,0.1)",
    text: "#F39C12",
    border: "rgba(243,156,18,0.25)",
  },
  Canopy: {
    bg: "rgba(192,57,43,0.1)",
    text: "#E74C3C",
    border: "rgba(192,57,43,0.25)",
  },
};

const typeLabels: Record<string, string> = {
  Keynote: "Keynote Address",
  Workshop: "Workshop",
  Canopy: "Canopy Conversations",
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.08,
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export default function SpeakerCards() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="speakers" className="relative z-10 w-full py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="accent-line" />
            <span
              className="text-xs font-semibold tracking-[0.2em] uppercase"
              style={{ color: "var(--accent-orange)" }}
            >
              Featured Speakers
            </span>
          </div>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl leading-tight"
            style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
          >
            The Minds Behind
            <br />
            <span className="text-gradient-flame italic">the Movement</span>
          </h2>
          <p
            className="mt-4 text-sm sm:text-base max-w-xl leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Industry leaders, visionary founders, and seasoned executives converge 
            to share insights that will shape the future of business.
          </p>
        </motion.div>

        {/* Speaker Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {speakers.map((speaker, index) => {
            const badge = typeBadgeStyles[speaker.type];
            const isHovered = hoveredIdx === index;

            return (
              <motion.div
                key={index}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="glass-card speaker-card p-6 flex flex-col cursor-default group"
                style={{ minHeight: "280px" }}
              >
                {/* Top Row: Initials + Badge */}
                <div className="flex items-start justify-between mb-6">
                  {/* Avatar */}
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300"
                    style={{
                      background: `linear-gradient(135deg, ${speaker.color}20, ${speaker.color}08)`,
                      border: `1.5px solid ${speaker.color}40`,
                      color: speaker.color,
                      boxShadow: isHovered
                        ? `0 0 25px ${speaker.color}25`
                        : "none",
                    }}
                  >
                    {speaker.initials}
                  </div>

                  {/* Type Badge */}
                  <span
                    className="text-[10px] font-semibold tracking-wider uppercase px-3 py-1.5 rounded-full"
                    style={{
                      background: badge.bg,
                      color: badge.text,
                      border: `1px solid ${badge.border}`,
                    }}
                  >
                    {speaker.type}
                  </span>
                </div>

                {/* Name */}
                <h3
                  className="text-xl font-bold mb-1 transition-colors duration-300"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: isHovered ? "var(--accent-orange)" : "var(--text-primary)",
                  }}
                >
                  {speaker.name}
                </h3>

                {/* Company */}
                <p
                  className="text-sm font-semibold mb-3"
                  style={{ color: "var(--accent-orange)", opacity: 0.8 }}
                >
                  {speaker.company}
                </p>

                {/* Divider */}
                <div
                  className="w-full h-px my-3"
                  style={{ background: "var(--border-subtle)" }}
                />

                {/* Role */}
                <p
                  className="text-xs leading-relaxed flex-grow"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {speaker.role}
                </p>

                {/* Footer */}
                <div className="mt-4 flex items-center justify-between">
                  <span
                    className="text-[10px] tracking-[0.15em] uppercase font-medium"
                    style={{
                      background: badge.bg,
                      color: badge.text,
                      padding: "4px 10px",
                      borderRadius: "4px",
                    }}
                  >
                    {typeLabels[speaker.type]}
                  </span>

                  {/* Arrow indicator on hover */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                        style={{ color: "var(--accent-orange)" }}
                        className="text-sm"
                      >
                        →
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
