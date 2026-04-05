"use client";

import { useState, useRef } from "react";
import { motion } from "motion/react";

/* ═══════════════════════════════════════════════
   Animation helpers
   ═══════════════════════════════════════════════ */
const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay: number = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.7,
    delay,
    ease,
  },
});

/* ═══════════════════════════════════════════════
   Dashboard mock data
   ═══════════════════════════════════════════════ */
const stats = [
  { label: "Workflows Found", value: "847", gradient: "from-[#6366F1] to-[#8B5CF6]" },
  { label: "Agents Deployed", value: "6", gradient: "from-[#22D3EE] to-[#6366F1]" },
  { label: "Hours Saved / wk", value: "124", gradient: "from-[#10B981] to-[#22D3EE]" },
  { label: "ROI This Month", value: "18x", gradient: "from-[#F59E0B] to-[#EF4444]" },
];

const agents = [
  {
    name: "Invoice Processor",
    status: "live",
    statusColor: "#10B981",
    progress: 92,
    progressColor: "bg-[#10B981]",
  },
  {
    name: "Lead Qualifier",
    status: "live",
    statusColor: "#10B981",
    progress: 78,
    progressColor: "bg-[#6366F1]",
  },
  {
    name: "Support Triager",
    status: "training",
    statusColor: "#F59E0B",
    progress: 45,
    progressColor: "bg-[#F59E0B]",
  },
];

/* ═══════════════════════════════════════════════
   Hero Component
   ═══════════════════════════════════════════════ */
export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: "50%", y: "50%" });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x: `${x}px`, y: `${y}px` });
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={
        {
          "--mouse-x": mousePos.x,
          "--mouse-y": mousePos.y,
        } as React.CSSProperties
      }
    >
      {/* ── Gradient Blobs ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Blob 1 */}
        <div
          className="absolute rounded-full"
          style={{
            width: 700,
            height: 700,
            top: "-20%",
            left: "20%",
            background: "rgba(99,102,241,.15)",
            filter: "blur(100px)",
            animation: "blob-float 20s ease-in-out infinite",
          }}
        />
        {/* Blob 2 */}
        <div
          className="absolute rounded-full"
          style={{
            width: 500,
            height: 500,
            top: "10%",
            right: "-10%",
            background: "rgba(139,92,246,.10)",
            filter: "blur(100px)",
            animation: "blob-float 25s ease-in-out infinite reverse",
          }}
        />
        {/* Blob 3 */}
        <div
          className="absolute rounded-full"
          style={{
            width: 400,
            height: 400,
            bottom: 0,
            left: "10%",
            background: "rgba(34,211,238,.06)",
            filter: "blur(100px)",
            animation: "blob-float 22s ease-in-out infinite 3s",
          }}
        />
        {/* Blob 4 */}
        <div
          className="absolute rounded-full"
          style={{
            width: 300,
            height: 300,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: "rgba(99,102,241,.08)",
            filter: "blur(100px)",
            animation: "blob-float 18s ease-in-out infinite 1s",
          }}
        />
      </div>

      {/* ── Dot Grid Overlay ── */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(ellipse 70% 70% at 50% 50%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 70% at 50% 50%, black 30%, transparent 100%)",
        }}
      />

      {/* ── Cursor Spotlight ── */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(99,102,241,0.06), transparent 40%)`,
          opacity: 1,
        }}
      />

      {/* ═══════════════════════════════════════
           HERO CONTENT
         ═══════════════════════════════════════ */}
      <div className="relative z-10 flex flex-col items-center px-6 pt-32 pb-12 text-center">
        {/* Pill Badge */}
        <motion.div {...fadeUp(0.1)}>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm px-4 py-1.5 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6366F1] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6366F1]" />
            </span>
            <span className="text-sm text-[#A1A1A1] font-medium">
              The AI Adoption Platform
            </span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...fadeUp(0.2)}
          className="font-[family-name:var(--font-space-grotesk)] text-5xl sm:text-7xl lg:text-[88px] font-bold tracking-tight leading-[0.95] max-w-5xl"
        >
          <span className="block text-[#EDEDED]">Your company is full</span>
          <span className="block text-[#EDEDED]">of automation.</span>
          <span className="block gradient-text">
            You just can&rsquo;t see it yet.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          {...fadeUp(0.35)}
          className="mt-8 max-w-xl text-lg text-[#A1A1A1] leading-relaxed"
        >
          AgentLand connects to your systems, discovers every workflow worth
          automating, builds the agents, and deploys them&nbsp;&mdash; without an
          AI team.
        </motion.p>

        {/* CTA Row */}
        <motion.div
          {...fadeUp(0.5)}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#see-what-youre-missing"
            className="inline-flex items-center gap-1 bg-[#6366F1] text-white font-medium px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 glow-indigo-strong"
          >
            See What You&rsquo;re Missing
            <span className="ml-1">&rarr;</span>
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-1 border border-white/[0.08] text-[#A1A1A1] font-medium px-6 py-4 rounded-xl transition-all duration-200 hover:border-[#6366F1] hover:text-[#6366F1]"
          >
            How It Works
            <span className="ml-1">&darr;</span>
          </a>
        </motion.div>

        {/* Credibility */}
        <motion.p {...fadeUp(0.6)} className="mt-8 text-sm text-[#444444]">
          YC Startup School &rsquo;26 &middot; Built at NIT Rourkela
        </motion.p>
      </div>

      {/* ═══════════════════════════════════════
           FLOATING DASHBOARD CARD
         ═══════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-3xl mx-auto px-6 pb-20"
      >
        <div
          className="group rounded-2xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-md overflow-hidden transition-transform duration-500 ease-out hover:[transform:perspective(1200px)_rotateX(0deg)]"
          style={{
            transform: "perspective(1200px) rotateX(5deg)",
            boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
          }}
        >
          {/* Card Header */}
          <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-4">
            <div className="flex items-center gap-3">
              {/* Window dots */}
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/[0.08]" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/[0.08]" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/[0.08]" />
              </div>
              <span className="text-sm font-medium text-[#EDEDED] font-[family-name:var(--font-space-grotesk)]">
                AgentLand Dashboard
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/10 px-2.5 py-0.5 text-xs font-medium text-[#10B981]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
              6 agents live
            </span>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/[0.04]">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.9 + i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="bg-[#09090B] px-5 py-4"
              >
                <p
                  className={`text-2xl sm:text-3xl font-bold font-[family-name:var(--font-space-grotesk)] bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}
                >
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-[#666666]">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Agent Rows */}
          <div className="divide-y divide-white/[0.04]">
            {agents.map((agent, i) => (
              <motion.div
                key={agent.name}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 1.2 + i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-center gap-4 px-6 py-3.5"
              >
                {/* Status dot */}
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: agent.statusColor }}
                />
                {/* Name & status */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#EDEDED] truncate font-[family-name:var(--font-jetbrains-mono)]">
                      {agent.name}
                    </span>
                    <span className="ml-2 text-xs text-[#666666] capitalize shrink-0">
                      {agent.status}
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-1.5 h-1 w-full rounded-full bg-white/[0.06] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${agent.progress}%` }}
                      transition={{
                        duration: 1,
                        delay: 1.4 + i * 0.15,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`h-full rounded-full ${agent.progressColor}`}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
