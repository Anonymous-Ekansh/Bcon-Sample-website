"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const speakers = [
  { name: "Rajesh Chopra", company: "Mastercard", type: "Keynote", initials: "RC" },
  { name: "Puneet Anand", company: "Hyundai Motor India", type: "Keynote", initials: "PA" },
  { name: "Adhish Rane", company: "Google", type: "Workshop", initials: "AR" },
  { name: "Aneesh Dhawan", company: "CommVault", type: "Canopy", initials: "AD" },
  { name: "Manasij Ganguli", company: "ZapScale", type: "Canopy", initials: "MG" },
  { name: "Bidhan Bidhuri", company: "Taazaa", type: "Canopy", initials: "BB" },
  { name: "Manish Gupta", company: "Aon", type: "Canopy", initials: "MG" },
  { name: "Dolveen Bhatti", company: "Independent", type: "Canopy", initials: "DB" },
];

export default function SpeakerMarquee() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const marqueeItems = [...speakers, ...speakers];

  return (
    <div
      className="w-full py-4 overflow-hidden relative cursor-default"
      style={{
        background: "rgba(255,255,255,0.015)",
        borderTop: "1px solid var(--border-subtle)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      <div
        className="flex whitespace-nowrap animate-marquee"
        style={{
          animationPlayState: hoveredIndex !== null ? "paused" : "running",
          width: "max-content",
        }}
      >
        {marqueeItems.map((speaker, index) => (
          <div
            key={index}
            className="inline-flex items-center px-8 relative"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold"
                style={{
                  background: "rgba(232,114,42,0.12)",
                  border: "1px solid rgba(232,114,42,0.25)",
                  color: "var(--accent-orange)",
                }}
              >
                {speaker.initials}
              </div>
              <span
                className="font-semibold text-sm"
                style={{ color: "var(--text-primary)" }}
              >
                {speaker.name}
              </span>
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {speaker.company}
              </span>
            </div>

            {/* Separator dot */}
            <span
              className="ml-8 w-1 h-1 rounded-full"
              style={{ background: "var(--border-subtle)" }}
            />

            {/* Hover tooltip */}
            <AnimatePresence>
              {hoveredIndex === index && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
                  style={{
                    background: "rgba(14,14,14,0.95)",
                    border: "1px solid rgba(232,114,42,0.15)",
                    borderRadius: "12px",
                    padding: "12px 16px",
                    backdropFilter: "blur(20px)",
                    minWidth: "180px",
                  }}
                >
                  <p className="text-white font-semibold text-sm">{speaker.name}</p>
                  <p className="text-xs mt-1" style={{ color: "var(--accent-orange)" }}>
                    {speaker.company}
                  </p>
                  <p className="text-[10px] mt-2 uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                    {speaker.type} · BC 2026
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
