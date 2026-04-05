"use client";

import { useRef, MouseEvent } from "react";
import { motion } from "motion/react";

/* ───── Card data ───── */

const cards = [
  {
    id: "discover",
    title: "Find what to automate",
    desc: "AI reads your actual business data — messy, real-world workflows.",
    tag: "Previously impossible",
    tagColor: "bg-[#6366F1]/20 text-[#A5B4FC]",
  },
  {
    id: "build",
    title: "Generate the agent",
    desc: "Template-based generation. 95%+ reliability by design.",
    tag: "No code required",
    tagColor: "bg-[#8B5CF6]/20 text-[#C4B5FD]",
  },
  {
    id: "deploy",
    title: "One click to production",
    desc: "Sandboxed. Secure. Rollback-ready.",
    tag: "Sandboxed execution",
    tagColor: "bg-[#10B981]/20 text-[#6EE7B7]",
  },
  {
    id: "monitor",
    title: "Full visibility, always",
    desc: "ROI tracked. Costs monitored. Alerts on drift.",
    tag: "Real-time",
    tagColor: "bg-[#22D3EE]/20 text-[#67E8F9]",
  },
] as const;

/* ───── Spotlight wrapper ───── */

function SpotlightCard({
  children,
  className = "",
  delay,
}: {
  children: React.ReactNode;
  className?: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMouse(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`spotlight glass overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ───── Visual: Discover ───── */

function DiscoverVisual() {
  return (
    <div className="h-[140px] border-b border-white/[0.04] flex flex-col items-center justify-center gap-3 bg-[#0D0D10] relative overflow-hidden">
      {/* Flow nodes */}
      <div className="flex items-center gap-2 text-xs relative z-10">
        <span className="rounded-full border border-white/[0.08] bg-[#111113] px-3 py-1 text-[#A1A1A1]">
          Slack
        </span>
        <span className="text-[#444]">&rarr;</span>
        <span className="rounded-full border border-white/[0.08] bg-[#111113] px-3 py-1 text-[#A1A1A1]">
          HubSpot
        </span>
        <span className="text-[#444]">&rarr;</span>
        <span className="rounded-full bg-[#6366F1]/20 border border-[#6366F1]/30 px-3 py-1 text-[#A5B4FC] font-medium">
          AI Analysis
        </span>
        <span className="text-[#444]">&rarr;</span>
        <span className="rounded-full bg-[#6366F1]/20 border border-[#6366F1]/30 px-3 py-1 text-[#A5B4FC] font-medium">
          47 found
        </span>
      </div>

      {/* Scan line */}
      <div className="w-48 h-[2px] rounded-full bg-[#1A1A1F] overflow-hidden relative z-10">
        <div
          className="absolute inset-y-0 w-1/3 rounded-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, #6366F1, transparent)",
            animation: "scan-line 2.4s ease-in-out infinite",
          }}
        />
      </div>
    </div>
  );
}

/* ───── Visual: Build ───── */

function BuildVisual() {
  return (
    <div className="h-[140px] border-b border-white/[0.04] bg-[#0D0D10] px-5 py-4 overflow-hidden">
      <pre className="font-mono text-[11px] leading-[1.6] select-none">
        <span className="text-[#444]">{"// Auto-generated agent"}</span>
        {"\n"}
        <span className="text-[#8B5CF6]">const</span>{" "}
        <span className="text-[#EDEDED]">agent</span>{" "}
        <span className="text-[#8B5CF6]">=</span>{" "}
        <span className="text-[#A5B4FC]">AgentLand</span>
        <span className="text-[#EDEDED]">.</span>
        <span className="text-[#A5B4FC]">create</span>
        <span className="text-[#EDEDED]">{"({"}</span>
        {"\n"}
        {"  "}
        <span className="text-[#EDEDED]">type</span>
        <span className="text-[#EDEDED]">: </span>
        <span className="text-[#6EE7B7]">&apos;invoice-followup&apos;</span>
        <span className="text-[#EDEDED]">,</span>
        {"\n"}
        {"  "}
        <span className="text-[#EDEDED]">trigger</span>
        <span className="text-[#EDEDED]">: </span>
        <span className="text-[#6EE7B7]">&apos;overdue &gt; 7d&apos;</span>
        <span className="text-[#EDEDED]">,</span>
        {"\n"}
        {"  "}
        <span className="text-[#EDEDED]">action</span>
        <span className="text-[#EDEDED]">: </span>
        <span className="text-[#6EE7B7]">&apos;send-reminder&apos;</span>
        {"\n"}
        <span className="text-[#EDEDED]">{"});"}</span>
      </pre>
    </div>
  );
}

/* ───── Visual: Deploy ───── */

function DeployVisual() {
  return (
    <div className="h-[140px] border-b border-white/[0.04] bg-[#0D0D10] flex flex-col items-center justify-center gap-3">
      {/* Status pill */}
      <div className="flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-4 py-1.5 text-xs text-[#6EE7B7]">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
        </span>
        Agent deployed&nbsp;&middot;&nbsp;Sandbox active
      </div>

      {/* Info pills */}
      <div className="flex items-center gap-2">
        <span className="rounded-full border border-white/[0.06] bg-white/[0.03] px-3 py-1 text-[10px] text-[#A1A1A1]">
          Rollback ready
        </span>
        <span className="rounded-full border border-white/[0.06] bg-white/[0.03] px-3 py-1 text-[10px] text-[#A1A1A1]">
          Human approved
        </span>
      </div>
    </div>
  );
}

/* ───── Visual: Monitor ───── */

const barHeights = [40, 65, 50, 80, 60, 90];

function MonitorVisual() {
  return (
    <div className="h-[140px] border-b border-white/[0.04] bg-[#0D0D10] flex flex-col items-center justify-center gap-4">
      {/* Metrics row */}
      <div className="flex items-baseline gap-6 text-center">
        <div>
          <span className="text-lg font-bold text-[#A5B4FC]">98%</span>
          <p className="text-[9px] text-[#666] mt-0.5">Success</p>
        </div>
        <div>
          <span className="text-lg font-bold text-[#6EE7B7]">23h</span>
          <p className="text-[9px] text-[#666] mt-0.5">Saved / wk</p>
        </div>
        <div>
          <span className="text-lg font-bold text-[#FCD34D]">$1.2k</span>
          <p className="text-[9px] text-[#666] mt-0.5">ROI / mo</p>
        </div>
      </div>

      {/* Mini bar chart */}
      <div className="flex items-end gap-1.5 h-6">
        {barHeights.map((h, i) => (
          <div
            key={i}
            className="w-2.5 rounded-sm bg-[#8B5CF6]"
            style={{ height: `${(h / 100) * 24}px`, opacity: 0.5 + (h / 100) * 0.5 }}
          />
        ))}
      </div>
    </div>
  );
}

/* ───── Visuals map ───── */

const visuals: Record<string, () => React.JSX.Element> = {
  discover: DiscoverVisual,
  build: BuildVisual,
  deploy: DeployVisual,
  monitor: MonitorVisual,
};

/* ═══════════════════════════════════════════
   Platform Section
   ═══════════════════════════════════════════ */

export default function Platform() {
  return (
    <section className="relative bg-[var(--base)] py-32 px-8">
      {/* Top gradient border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-16 max-w-2xl"
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#6366F1]">
            The Complete Picture
          </p>
          <h2 className="text-5xl font-bold leading-tight tracking-tight text-[#EDEDED]">
            Every company has the tools.{" "}
            <span className="gradient-text">Few have the platform.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[#A1A1A1]">
            Discovery. Building. Deployment. Monitoring. Most platforms do one.
            AgentLand does all four.
          </p>
        </motion.div>

        {/* 2x2 Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {cards.map((card, i) => {
            const Visual = visuals[card.id];
            return (
              <SpotlightCard key={card.id} delay={i * 0.1}>
                {/* Visual area */}
                <Visual />

                {/* Text area */}
                <div className="relative z-10 p-5">
                  <h3 className="text-base font-semibold text-[#EDEDED]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1A1]">
                    {card.desc}
                  </p>
                  <span
                    className={`mt-3 inline-block rounded-full px-3 py-0.5 text-[11px] font-medium ${card.tagColor}`}
                  >
                    {card.tag}
                  </span>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
