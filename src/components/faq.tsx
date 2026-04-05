"use client";

import { useState } from "react";
import { motion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const faqs = [
  {
    q: "Is this built yet?",
    a: "We're in active development with early design partners. The discovery engine and deployment pipeline are functional -- we're onboarding companies this quarter to validate and refine the full platform.",
  },
  {
    q: "What systems does it connect to?",
    a: "Email (Gmail, Outlook), CRMs (Salesforce, HubSpot), project management (Jira, Asana, Linear), communication (Slack, Teams), and more. We add integrations based on partner needs -- read-only access to start.",
  },
  {
    q: "Do I need an AI team?",
    a: "No. That's the entire point. AgentLand handles discovery, agent selection, deployment, and monitoring. Your team stays focused on their actual work while automation runs in the background.",
  },
  {
    q: "How long does an audit take?",
    a: "The initial audit completes in under 48 hours. You'll get a ranked report of automation opportunities with ROI projections, time-saved estimates, and a recommended deployment sequence.",
  },
  {
    q: "Is my data safe?",
    a: "End-to-end encryption, no data storage beyond what's needed for analysis, and full audit trails. We connect read-only by default and never train on your data. SOC 2 compliance is on our roadmap.",
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="border-b"
      style={{ borderColor: "rgba(255,255,255,0.06)" }}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      custom={index}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left cursor-pointer group"
      >
        <span className="text-[#EDEDED] font-semibold text-base pr-4 transition-colors duration-200 group-hover:text-white">
          {q}
        </span>
        <span
          className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-lg transition-transform duration-300"
          style={{
            color: "var(--indigo)",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          +
        </span>
      </button>
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{
          maxHeight: open ? "200px" : "0px",
          opacity: open ? 1 : 0,
        }}
      >
        <p className="text-sm text-[#A1A1A1] leading-relaxed pb-5">
          {a}
        </p>
      </div>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section
      className="relative py-32 px-8"
      style={{ backgroundColor: "var(--surface-1)" }}
    >
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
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
            Questions
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold leading-tight">
            Answers to what
            <br />
            <span className="gradient-text">you&apos;re wondering.</span>
          </h2>
        </motion.div>

        {/* FAQ Items */}
        <div>
          {faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
