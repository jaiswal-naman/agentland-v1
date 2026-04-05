"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

/* ═══════════════════════════════════════════
   PHASE DEFINITIONS
   ═══════════════════════════════════════════ */

interface Phase {
  number: string;
  name: string;
  accent: string;
  description: string;
}

const phases: Phase[] = [
  {
    number: "01",
    name: "Connect",
    accent: "#22D3EE",
    description: "Plug into your existing stack. CRM, support, dev tools — all wired in minutes.",
  },
  {
    number: "02",
    name: "Discover",
    accent: "#8B5CF6",
    description: "AI scans your workflows and surfaces the highest-ROI automation opportunities.",
  },
  {
    number: "03",
    name: "Build & Deploy",
    accent: "#10B981",
    description: "Go from idea to production agent in a single command. No infra headaches.",
  },
  {
    number: "04",
    name: "Monitor",
    accent: "#F59E0B",
    description: "Real-time dashboards, drift alerts, and performance tracking from day one.",
  },
];

/* ═══════════════════════════════════════════
   PHASE 1 — CONNECT VISUAL
   ═══════════════════════════════════════════ */

const apps = [
  { name: "Salesforce", color: "#00A1E0", angle: 0 },
  { name: "HubSpot", color: "#FF7A59", angle: 60 },
  { name: "Slack", color: "#4A154B", angle: 120 },
  { name: "Jira", color: "#0052CC", angle: 180 },
  { name: "Gmail", color: "#EA4335", angle: 240 },
  { name: "Notion", color: "#000000", angle: 300 },
];

function ConnectVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Outer orbit ring */}
      <div
        className="absolute w-[130px] h-[130px] rounded-full border border-dashed"
        style={{
          borderColor: "rgba(34,211,238,0.15)",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          animation: "spin-slow 20s linear infinite",
        }}
      />
      {/* Inner orbit ring */}
      <div
        className="absolute w-[90px] h-[90px] rounded-full border border-dashed"
        style={{
          borderColor: "rgba(34,211,238,0.10)",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          animation: "spin-slow 15s linear infinite reverse",
        }}
      />

      {/* Central hub */}
      <div
        className="absolute w-[28px] h-[28px] rounded-full z-10"
        style={{
          background: "linear-gradient(135deg, #22D3EE, #06B6D4)",
          boxShadow: "0 0 24px rgba(34,211,238,0.35)",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* App icon squares */}
      {apps.map((app) => {
        const radius = 58;
        const rad = (app.angle * Math.PI) / 180;
        const x = Math.cos(rad) * radius;
        const y = Math.sin(rad) * radius;
        return (
          <div
            key={app.name}
            className="absolute w-[22px] h-[22px] rounded-[5px]"
            style={{
              backgroundColor: app.color,
              left: `calc(50% + ${x}px - 11px)`,
              top: `calc(50% + ${y}px - 11px)`,
              boxShadow: `0 0 12px ${app.color}33`,
              border: "1px solid rgba(255,255,255,0.08)",
            }}
            title={app.name}
          />
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════
   PHASE 2 — DISCOVER VISUAL
   ═══════════════════════════════════════════ */

const discoveries = [
  { label: "Invoice follow-ups", score: 88 },
  { label: "CRM enrichment", score: 74 },
  { label: "Support routing", score: 61 },
];

function DiscoverVisual() {
  return (
    <div className="relative w-full h-full flex flex-col justify-center px-5 overflow-hidden">
      {/* Animated scan line */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(139,92,246,0.08) 50%, transparent 100%)",
          animation: "scan-line 3s ease-in-out infinite",
        }}
      />

      <div className="relative z-10 space-y-3">
        {discoveries.map((item) => (
          <div key={item.label} className="flex items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-[11px] text-[#A1A1A1] truncate">{item.label}</p>
              <div className="mt-1 h-[3px] rounded-full bg-white/[0.04] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${item.score}%`,
                    background: "linear-gradient(90deg, #8B5CF6, #A78BFA)",
                  }}
                />
              </div>
            </div>
            <span
              className="text-xs font-mono font-semibold tabular-nums"
              style={{ color: "#8B5CF6" }}
            >
              {item.score}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   PHASE 3 — BUILD & DEPLOY VISUAL
   ═══════════════════════════════════════════ */

const terminalLines = [
  { text: "$ agentland deploy", color: "#22D3EE", delay: 0 },
  { text: "  Compiling workflow...", color: "#666666", delay: 600 },
  { text: "  Provisioning runtime...", color: "#666666", delay: 1200 },
  { text: "  Running checks...", color: "#666666", delay: 1800 },
  { text: "\u2713 Agent live", color: "#10B981", delay: 2400 },
];

function BuildDeployVisual() {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    terminalLines.forEach((line, i) => {
      timers.push(
        setTimeout(() => {
          setVisibleLines(i + 1);
        }, line.delay)
      );
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div
      className="w-full h-full flex flex-col justify-center px-4 py-3 font-mono text-[11px] leading-relaxed overflow-hidden"
      style={{ backgroundColor: "#0D0D0D", borderRadius: "8px" }}
    >
      {terminalLines.map((line, i) => (
        <div
          key={i}
          className="transition-opacity duration-300"
          style={{
            opacity: i < visibleLines ? 1 : 0,
            color: line.color,
          }}
        >
          {line.text}
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════
   PHASE 4 — MONITOR VISUAL
   ═══════════════════════════════════════════ */

const barHeights = [65, 45, 80, 55, 70, 90, 60, 75];

function MonitorVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between px-5 py-4 overflow-hidden">
      {/* 2x2 metric grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="text-center">
          <span className="text-lg font-bold" style={{ color: "#10B981" }}>
            98%
          </span>
          <p className="text-[9px] text-[#666] mt-0.5">uptime</p>
        </div>
        <div className="text-center">
          <span className="text-lg font-bold" style={{ color: "#F59E0B" }}>
            23h
          </span>
          <p className="text-[9px] text-[#666] mt-0.5">saved / week</p>
        </div>
      </div>

      {/* Bar chart */}
      <div className="flex items-end justify-between gap-[5px] h-[50px] mt-2">
        {barHeights.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm"
            style={{
              height: `${h}%`,
              background: `linear-gradient(180deg, #F59E0B, rgba(245,158,11,0.3))`,
              opacity: 0.6 + (i / barHeights.length) * 0.4,
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   PHASE VISUALS ROUTER
   ═══════════════════════════════════════════ */

function PhaseVisual({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <ConnectVisual />;
    case 1:
      return <DiscoverVisual />;
    case 2:
      return <BuildDeployVisual />;
    case 3:
      return <MonitorVisual />;
    default:
      return null;
  }
}

/* ═══════════════════════════════════════════
   CARD + SECTION
   ═══════════════════════════════════════════ */

const cardVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.12,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  }),
} as const;

const headingVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
} as const;

export default function HowItWorks() {
  return (
    <section className="relative py-32 px-8" style={{ backgroundColor: "var(--base)" }}>
      <div className="max-w-7xl mx-auto">
        {/* --- Section Header --- */}
        <motion.div
          className="mb-16"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p
            className="uppercase tracking-[0.25em] text-xs font-semibold mb-6"
            style={{ color: "#6366F1" }}
          >
            How It Works
          </p>
          <h2
            className="text-5xl sm:text-6xl font-bold leading-tight"
            style={{ color: "#EDEDED" }}
          >
            Four phases.
            <br />
            <span className="gradient-text">One platform.</span>
          </h2>
          <p
            className="mt-6 text-lg max-w-lg leading-relaxed"
            style={{ color: "#A1A1A1" }}
          >
            From first integration to autonomous production agents — a single pipeline that
            compounds.
          </p>
        </motion.div>

        {/* --- Cards Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {phases.map((phase, i) => (
            <motion.div
              key={phase.number}
              className="glass overflow-hidden hover:-translate-y-2 transition-transform duration-300"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={i}
            >
              {/* Visual area */}
              <div
                className="relative h-[180px]"
                style={{
                  borderBottom: "1px solid var(--border-default)",
                  background: `radial-gradient(ellipse at 50% 120%, ${phase.accent}08, transparent 70%)`,
                }}
              >
                <PhaseVisual index={i} />
              </div>

              {/* Text content */}
              <div className="p-5">
                <span
                  className="text-xs font-mono font-semibold"
                  style={{ color: phase.accent }}
                >
                  {phase.number}
                </span>
                <h3 className="mt-1 text-lg font-bold" style={{ color: "#EDEDED" }}>
                  {phase.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "#A1A1A1" }}>
                  {phase.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
