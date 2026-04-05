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

/* ── Feature Data ── */
const features = [
  {
    title: "Discovery Engine",
    desc: "Connects to your tools, maps every workflow, and surfaces what's worth automating -- ranked by ROI.",
    span: "md:col-span-2",
    visual: "discovery",
  },
  {
    title: "One-Click Deploy",
    desc: "From identified opportunity to running agent in a single action. No infra team required.",
    span: "",
    visual: "deploy",
  },
  {
    title: "Enterprise Security",
    desc: "End-to-end encryption, audit trails, and compliance-ready architecture from day one.",
    span: "",
    visual: "security",
  },
  {
    title: "Human in the Loop",
    desc: "Agents ask before acting. Every critical decision goes through your team first.",
    span: "",
    visual: "approval",
  },
  {
    title: "Live Dashboard",
    desc: "Real-time metrics on every running agent. Time saved, tasks completed, ROI tracked.",
    span: "md:col-span-2",
    visual: "dashboard",
  },
];

/* ── Visuals ── */

function DiscoveryVisual() {
  return (
    <div className="relative h-[160px] w-full overflow-hidden rounded-t-2xl bg-gradient-to-b from-[#111113] to-[#0d0d0f] p-5">
      {/* Scan line */}
      <div
        className="absolute top-0 left-0 h-full w-[60%] opacity-20 pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)",
          animation: "scan-line 3s ease-in-out infinite",
        }}
      />
      {/* Result rows */}
      <div className="relative z-10 flex flex-col gap-3 mt-1">
        {[
          { label: "Email triage", pct: 87, color: "linear-gradient(90deg, #6366F1, #8B5CF6)" },
          { label: "Invoice processing", pct: 72, color: "linear-gradient(90deg, #8B5CF6, #22D3EE)" },
          { label: "Lead qualification", pct: 64, color: "linear-gradient(90deg, #22D3EE, #10B981)" },
        ].map((row) => (
          <div key={row.label} className="flex items-center gap-3">
            <span className="text-xs text-[#A1A1A1] w-[120px] truncate font-mono">{row.label}</span>
            <div className="flex-1 h-2 rounded-full bg-white/[0.04] overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{ width: `${row.pct}%`, background: row.color }}
              />
            </div>
            <span className="text-xs text-[#666] font-mono w-8 text-right">{row.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DeployVisual() {
  return (
    <div
      className="relative h-[160px] w-full overflow-hidden rounded-t-2xl flex flex-col items-center justify-center gap-3"
      style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.08), rgba(16,185,129,0.02))" }}
    >
      <button className="px-6 py-2.5 rounded-lg font-semibold text-sm text-white bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/20 pointer-events-none flex items-center gap-2">
        <span className="text-lg leading-none">&#9655;</span> Deploy Agent
      </button>
      <div className="flex items-center gap-1.5">
        <span
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: "var(--emerald)", boxShadow: "0 0 8px rgba(16,185,129,0.5)" }}
        />
        <span className="text-xs font-medium" style={{ color: "var(--emerald)" }}>Live</span>
      </div>
    </div>
  );
}

function SecurityVisual() {
  return (
    <div className="relative h-[160px] w-full overflow-hidden rounded-t-2xl bg-gradient-to-b from-[#111113] to-[#0d0d0f] flex flex-col items-center justify-center gap-3">
      {/* Shield */}
      <div className="relative">
        <div
          className="w-14 h-16"
          style={{
            clipPath: "polygon(50% 0%, 100% 20%, 100% 70%, 50% 100%, 0% 70%, 0% 20%)",
            background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
            boxShadow: "0 0 40px rgba(99,102,241,0.3)",
          }}
        />
        <div
          className="absolute inset-0 w-14 h-16 opacity-40"
          style={{
            clipPath: "polygon(50% 0%, 100% 20%, 100% 70%, 50% 100%, 0% 70%, 0% 20%)",
            boxShadow: "0 0 60px rgba(99,102,241,0.5)",
          }}
        />
      </div>
      {/* Badge pills */}
      <div className="flex gap-2">
        {["E2E Encrypted", "SOC 2"].map((label) => (
          <span
            key={label}
            className="px-2.5 py-1 rounded-full text-[10px] font-semibold"
            style={{
              background: "rgba(99,102,241,0.1)",
              border: "1px solid rgba(99,102,241,0.2)",
              color: "#8B5CF6",
            }}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function ApprovalVisual() {
  return (
    <div className="relative h-[160px] w-full overflow-hidden rounded-t-2xl bg-gradient-to-b from-[#111113] to-[#0d0d0f] flex items-center justify-center p-5">
      <div
        className="w-full max-w-[220px] rounded-xl p-4"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <p className="text-[11px] text-[#A1A1A1] leading-snug mb-3">
          Agent wants to send <span className="text-[#EDEDED] font-semibold">43 emails</span>. Approve?
        </p>
        <div className="flex gap-2">
          <button className="flex-1 py-1.5 rounded-lg text-[11px] font-semibold text-white bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] pointer-events-none">
            Approve
          </button>
          <button
            className="flex-1 py-1.5 rounded-lg text-[11px] font-semibold pointer-events-none"
            style={{ background: "rgba(255,255,255,0.05)", color: "#A1A1A1", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            Deny
          </button>
        </div>
      </div>
    </div>
  );
}

function DashboardVisual() {
  return (
    <div className="relative h-[160px] w-full overflow-hidden rounded-t-2xl bg-gradient-to-b from-[#111113] to-[#0d0d0f] p-5">
      {/* Metrics row */}
      <div className="grid grid-cols-4 gap-3 mb-4">
        {[
          { label: "Active", value: "12" },
          { label: "Tasks/hr", value: "847" },
          { label: "Saved", value: "63h" },
          { label: "ROI", value: "4.2x" },
        ].map((m) => (
          <div key={m.label} className="text-center">
            <div className="text-sm font-bold text-[#EDEDED]">{m.value}</div>
            <div className="text-[9px] text-[#666] uppercase tracking-wider">{m.label}</div>
          </div>
        ))}
      </div>
      {/* Bar chart */}
      <div className="flex items-end gap-[6px] h-[60px] px-2">
        {[40, 65, 50, 80, 70, 90, 55, 75].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-sm"
            style={{
              height: `${h}%`,
              background: `linear-gradient(180deg, #6366F1, #8B5CF6)`,
              opacity: 0.6 + (h / 250),
            }}
          />
        ))}
      </div>
    </div>
  );
}

const visualMap: Record<string, () => React.JSX.Element> = {
  discovery: DiscoveryVisual,
  deploy: DeployVisual,
  security: SecurityVisual,
  approval: ApprovalVisual,
  dashboard: DashboardVisual,
};

/* ── Main Component ── */

export default function Features() {
  return (
    <section
      className="relative py-32 px-8"
      style={{ backgroundColor: "var(--surface-1)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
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
            Platform
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Everything needed to
            <br />
            <span className="gradient-text">run AI at scale.</span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map((f, i) => {
            const Visual = visualMap[f.visual];
            return (
              <motion.div
                key={f.title}
                className={`glass overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:border-white/[0.10] ${f.span}`}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={i}
              >
                <Visual />
                <div className="p-5 pt-4">
                  <h3 className="font-bold text-[#EDEDED] text-base mb-1">{f.title}</h3>
                  <p className="text-sm text-[#A1A1A1] leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
