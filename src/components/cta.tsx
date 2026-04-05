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

export default function CTA() {
  return (
    <section className="relative py-40 px-8 text-center overflow-hidden">
      {/* ── Animated Gradient Blobs ── */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full blur-[160px] opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,0.6), rgba(139,92,246,0.2), transparent)",
          top: "20%",
          left: "10%",
          animation: "blob-float 12s ease-in-out infinite",
        }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full blur-[140px] opacity-15 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(139,92,246,0.5), rgba(99,102,241,0.15), transparent)",
          bottom: "10%",
          right: "10%",
          animation: "blob-float 10s ease-in-out infinite reverse",
        }}
      />

      {/* ── Dot Grid Overlay ── */}
      <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.h2
          className="text-6xl sm:text-7xl font-bold leading-[1.05] mb-6"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0}
        >
          Your business.
          <br />
          <span className="gradient-accent">Automated.</span>
        </motion.h2>

        <motion.p
          className="text-lg mb-12 max-w-lg mx-auto"
          style={{ color: "var(--text-3)" }}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={1}
        >
          We&apos;re working with our first design partners this quarter.
          Spots are limited.
        </motion.p>

        <motion.a
          href="#early-access"
          className="inline-block rounded-xl py-4 px-10 font-bold text-sm transition-transform duration-300 hover:-translate-y-0.5"
          style={{
            backgroundColor: "#FFFFFF",
            color: "#09090B",
            boxShadow: "0 0 30px rgba(255,255,255,0.12), 0 4px 20px rgba(0,0,0,0.4)",
          }}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={2}
        >
          Become a Design Partner
        </motion.a>
      </div>
    </section>
  );
}
