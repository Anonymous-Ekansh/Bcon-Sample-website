"use client";

import React from "react";
import { motion } from "framer-motion";

const highlights = [
  {
    image: "/card-keynote.png",
    title: "Keynote Speaker Reveal",
    subtitle: "Mr. Rohit Kapoor · CEO, Swiggy India",
    tag: "Keynote",
  },
  {
    image: "/card-swiggy.png",
    title: "BCON × Swiggy",
    subtitle: "A bold collaboration event",
    tag: "Collaboration",
  },
  {
    image: "/card-pitch.png",
    title: "Pitch Perfect",
    subtitle: "Business Idea Challenge for School Students",
    tag: "Competition",
  },
  {
    image: "/card-bizquest.png",
    title: "BizQuest",
    subtitle: "Do you have what it takes to be the next business leader?",
    tag: "Competition",
  },
];

const tagColors: Record<string, string> = {
  Keynote: "#E8722A",
  Collaboration: "#F39C12",
  Competition: "#C0392B",
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.92 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.12,
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export default function Highlights() {
  return (
    <section id="highlights" className="relative z-10 w-full py-20 lg:py-28">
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
              This Year&apos;s Highlights
            </span>
          </div>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl leading-tight"
            style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
          >
            What We&apos;ve Been
            <br />
            <span className="text-gradient-flame italic">Building</span>
          </h2>
          <p
            className="mt-4 text-sm sm:text-base max-w-xl leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            From keynote reveals to nationwide competitions — a look at
            the events and collaborations that defined our year.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {highlights.map((item, index) => {
            const color = tagColors[item.tag] || "#E8722A";
            const isLarge = index === 0 || index === 3;

            return (
              <motion.div
                key={index}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className={`group relative overflow-hidden rounded-2xl cursor-default ${
                  isLarge ? "md:row-span-1" : ""
                }`}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-card)",
                  minHeight: "360px",
                }}
              >
                {/* Image */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Gradient overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(5,5,5,0.95) 0%, rgba(5,5,5,0.6) 40%, rgba(5,5,5,0.2) 100%)",
                    }}
                  />
                </div>

                {/* Content overlay */}
                <div className="relative z-10 flex flex-col justify-end h-full p-6 lg:p-8">
                  {/* Tag */}
                  <span
                    className="inline-flex self-start text-[10px] font-bold tracking-[0.15em] uppercase px-3 py-1.5 rounded-full mb-4 transition-all duration-300 group-hover:scale-105"
                    style={{
                      background: `${color}15`,
                      color: color,
                      border: `1px solid ${color}30`,
                    }}
                  >
                    {item.tag}
                  </span>

                  {/* Title */}
                  <h3
                    className="text-2xl lg:text-3xl font-bold mb-2 transition-colors duration-300 group-hover:text-gradient-flame"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.title}
                  </h3>

                  {/* Subtitle */}
                  <p
                    className="text-sm leading-relaxed max-w-md"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item.subtitle}
                  </p>

                  {/* Hover arrow */}
                  <div
                    className="mt-4 flex items-center gap-2 text-sm font-medium opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                    style={{ color: color }}
                  >
                    <span>View Details</span>
                    <span>→</span>
                  </div>
                </div>

                {/* Top accent line on hover */}
                <div
                  className="absolute top-0 left-0 right-0 h-[3px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(90deg, ${color}, transparent)`,
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
