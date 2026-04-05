"use client";

import { motion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

export default function Founder() {
  return (
    <section className="relative py-32 px-8 text-center">
      <div className="max-w-4xl mx-auto">
        {/* Label */}
        <motion.span
          className="inline-block text-xs font-bold uppercase tracking-[0.2em] mb-4"
          style={{ color: "var(--indigo)" }}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0}
        >
          The Builder
        </motion.span>

        {/* Heading */}
        <motion.h2
          className="text-4xl sm:text-5xl font-bold leading-tight mb-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={1}
        >
          Built for the companies AI was
          <br />
          <span className="gradient-text">leaving behind.</span>
        </motion.h2>

        {/* Card */}
        <motion.div
          className="relative max-w-xl mx-auto"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={2}
        >
          {/* Glow behind card */}
          <div
            className="absolute -inset-4 rounded-3xl blur-[80px] opacity-20 pointer-events-none"
            style={{
              background: "radial-gradient(circle at 50% 50%, rgba(99,102,241,0.4), rgba(139,92,246,0.15), transparent)",
            }}
          />

          <div className="relative glass p-8 sm:p-10 transition-transform duration-300 hover:-translate-y-1">
            {/* Avatar */}
            <div className="flex justify-center mb-6">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg"
                style={{
                  background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                  boxShadow: "0 0 24px rgba(99,102,241,0.3)",
                }}
              >
                N
              </div>
            </div>

            {/* Large quote mark */}
            <div
              className="text-6xl font-serif leading-none mb-2 select-none"
              style={{ color: "#333" }}
              aria-hidden="true"
            >
              &ldquo;
            </div>

            {/* Quote */}
            <blockquote
              className="text-xl sm:text-[22px] italic leading-relaxed mb-8"
              style={{ color: "var(--text-1)" }}
            >
              The bottleneck was never intelligence. It was the missing layer between
              &lsquo;we want AI&rsquo; and &lsquo;AI is running.&rsquo; The window opened
              in 2026 &mdash; and we&apos;re building it now.
            </blockquote>

            {/* Gradient divider */}
            <div
              className="h-px w-24 mx-auto mb-6"
              style={{
                background: "linear-gradient(to right, #6366F1, #8B5CF6, #22D3EE)",
              }}
            />

            {/* Attribution */}
            <p className="font-bold text-[#EDEDED] text-base">Naman Jaiswal</p>
            <p className="text-sm mt-1" style={{ color: "var(--text-3)" }}>
              NIT Rourkela &middot; YC Startup School &apos;26
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
