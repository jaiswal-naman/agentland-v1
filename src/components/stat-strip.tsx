"use client";

import { motion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
} as const;

export default function StatStrip() {
  return (
    <section
      className="relative py-24 px-8"
      style={{
        backgroundColor: "var(--surface-1)",
        borderTop: "1px solid var(--border-default)",
        borderBottom: "1px solid var(--border-default)",
      }}
    >
      <div className="max-w-4xl mx-auto">
        {/* --- Stat Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-12 md:gap-0">
          {/* Left Stat */}
          <motion.div
            className="text-center md:text-left"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0}
          >
            <div className="flex items-baseline justify-center md:justify-start gap-1">
              <span
                className="text-[140px] sm:text-[180px] font-extrabold tracking-tighter leading-none"
                style={{
                  background: "linear-gradient(180deg, #EDEDED 0%, #444444 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                79
              </span>
              <span className="text-5xl italic font-bold gradient-indigo">%</span>
            </div>
            <p
              className="mt-4 text-base sm:text-lg font-medium tracking-wide"
              style={{ color: "var(--text-3)" }}
            >
              of companies are adopting AI agents
            </p>
          </motion.div>

          {/* Center Divider */}
          <motion.div
            className="hidden md:flex items-center justify-center px-12"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={1}
          >
            <div className="relative h-[140px] flex items-center justify-center">
              {/* Vertical line */}
              <div
                className="w-px h-full"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent, rgba(255,255,255,0.08), transparent)",
                }}
              />
              {/* Center dot */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[10px] h-[10px] rounded-full"
                style={{
                  background: "var(--indigo)",
                  boxShadow: "0 0 20px rgba(99,102,241,0.4)",
                }}
              />
            </div>
          </motion.div>

          {/* Mobile divider */}
          <motion.div
            className="flex md:hidden items-center justify-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={1}
          >
            <div className="relative w-[140px] flex items-center justify-center">
              <div
                className="h-px w-full"
                style={{
                  background:
                    "linear-gradient(to right, transparent, rgba(255,255,255,0.08), transparent)",
                }}
              />
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[10px] h-[10px] rounded-full"
                style={{
                  background: "var(--indigo)",
                  boxShadow: "0 0 20px rgba(99,102,241,0.4)",
                }}
              />
            </div>
          </motion.div>

          {/* Right Stat */}
          <motion.div
            className="text-center md:text-right"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={2}
          >
            <div className="flex items-baseline justify-center md:justify-end gap-1">
              <span
                className="text-[140px] sm:text-[180px] font-extrabold tracking-tighter leading-none gradient-indigo"
              >
                11
              </span>
              <span className="text-5xl italic font-bold gradient-indigo">%</span>
            </div>
            <p
              className="mt-4 text-base sm:text-lg font-medium tracking-wide"
              style={{ color: "var(--text-3)" }}
            >
              have reached production deployment
            </p>
          </motion.div>
        </div>

        {/* --- Bottom Message --- */}
        <motion.div
          className="mt-16 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={3}
        >
          <p
            className="font-display text-2xl sm:text-3xl leading-relaxed"
            style={{ color: "var(--text-2)" }}
          >
            That gap is where companies lose.
            <br />
            <span className="gradient-accent">
              It&apos;s where AgentLand lives.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
