"use client";

import { motion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const steps = [
  "We connect to your existing tools -- read-only, zero risk.",
  "Our engine maps every repeatable workflow across teams.",
  "You get a ranked list of automation opportunities with ROI estimates.",
  "We build a deployment plan you can execute same week.",
];

const opportunities = [
  { name: "Email triage", hours: "+12h/week", pct: 88, color: "linear-gradient(90deg, #6366F1, #8B5CF6)", roi: "9.2" },
  { name: "Invoice routing", hours: "+8h/week", pct: 74, color: "linear-gradient(90deg, #8B5CF6, #22D3EE)", roi: "7.1" },
  { name: "Lead scoring", hours: "+6h/week", pct: 61, color: "linear-gradient(90deg, #22D3EE, #10B981)", roi: "5.8" },
];

export default function FreeAudit() {
  return (
    <section className="relative py-32 px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* ── Left Column ── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0}
        >
          <span
            className="inline-block text-xs font-bold uppercase tracking-[0.2em] mb-4"
            style={{ color: "var(--indigo)" }}
          >
            The Free Audit
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold leading-tight mb-8">
            See what you&apos;re
            <br />
            <span className="gradient-text">leaving on the table.</span>
          </h2>

          {/* Steps */}
          <div className="flex flex-col gap-5 mb-10">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3 group cursor-default"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={i + 1}
              >
                <span
                  className="mt-0.5 flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white transition-shadow duration-300 group-hover:shadow-[0_0_16px_rgba(99,102,241,0.4)]"
                  style={{ backgroundColor: "var(--indigo)" }}
                >
                  &rarr;
                </span>
                <p className="text-[#A1A1A1] text-sm leading-relaxed transition-colors duration-300 group-hover:text-[#EDEDED]">
                  {step}
                </p>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.a
            href="#audit"
            className="inline-block rounded-xl py-4 px-8 font-bold text-white text-sm glow-indigo-strong transition-transform duration-300 hover:-translate-y-0.5"
            style={{ backgroundColor: "var(--indigo)" }}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={5}
          >
            Get Your Free Audit &rarr;
          </motion.a>
        </motion.div>

        {/* ── Right Column: Floating Card ── */}
        <motion.div
          className="relative flex items-center justify-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={2}
        >
          {/* Glow behind */}
          <div
            className="absolute w-[340px] h-[340px] rounded-full blur-[100px] opacity-30 pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(99,102,241,0.5), rgba(139,92,246,0.2), transparent)",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          />

          {/* Card */}
          <div
            className="relative glass w-full max-w-[380px] p-6 overflow-hidden"
            style={{
              animation: "float 6s ease-in-out infinite",
              boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
              transform: "perspective(1000px) rotateY(-2deg) rotateX(1deg)",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-base font-bold text-[#EDEDED]">Your Audit Report</h3>
              <span
                className="px-2.5 py-1 rounded-full text-[10px] font-bold"
                style={{
                  background: "rgba(16,185,129,0.1)",
                  border: "1px solid rgba(16,185,129,0.2)",
                  color: "var(--emerald)",
                }}
              >
                &#10022; 6 opportunities
              </span>
            </div>

            {/* Opportunity rows */}
            <div className="flex flex-col gap-4">
              {opportunities.map((opp) => (
                <div key={opp.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-[#EDEDED] font-medium">{opp.name}</span>
                    <span className="text-xs font-bold" style={{ color: "var(--emerald)" }}>
                      {opp.hours}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 rounded-full bg-white/[0.04] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${opp.pct}%`, background: opp.color }}
                      />
                    </div>
                    <span className="text-[10px] text-[#666] font-mono w-10 text-right">
                      ROI {opp.roi}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom fade line */}
            <div
              className="mt-6 h-px w-full"
              style={{
                background: "linear-gradient(to right, transparent, rgba(99,102,241,0.3), transparent)",
              }}
            />
            <p className="mt-3 text-[10px] text-[#666] text-center tracking-wide">
              Full report includes all 6 identified opportunities
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
