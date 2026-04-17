"use client"

import React, { useEffect, useRef, useState } from "react"

const FEATURES = [
  {
    num: "01",
    title: "Predictive Logic — why pace beats total spent",
    body: [
      'The insight "Dining: $340 spent" is arithmetic. The insight "Dining is running at 2.1x your usual pace — you\'ll overshoot by $152 before month-end" is predictive modeling. The distinction is the difference between a rearview mirror and a windshield.',
      "Pace is computed by comparing the user's current daily spend rate in each category against their established 90-day baseline for the same calendar position. The multiplier (2.1x) is displayed inline, in amber, within the contextual Heads Up card — surfacing the anomaly in natural language, anchored to a dollar consequence the user can actually act on.",
    ],
    insights: [
      {
        tag: "Behavioral Logic",
        text: "Showing trajectory, not position, creates actionable urgency. A user at 60% of budget on Day 15 who is spending at 2.1x pace needs to act now — even though the number looks safe.",
        color: "#f59e0b",
      },
      {
        tag: "Cognitive Offloading",
        text: "Expressing pace as a multiplier (2.1x) rather than a percentage delta reduces the computation the user must perform mentally. The number already carries its own interpretation.",
        color: "#f59e0b",
      },
    ],
  },
  {
    num: "02",
    title: "Category Prioritization — Needs vs. Wants architecture",
    body: [
      "A critical source of user anxiety in budget apps is the conflation of fixed obligations (rent, utilities, subscriptions) with discretionary choices (dining, entertainment, travel). Showing these in a single chart creates false urgency.",
      "The Pulse separates the dashboard into two explicit segments: Needs (Fixed) — rendered in blue, signalling structural stability — and Wants (Flex) — rendered dynamically in the status color matching their pace. This architecture tells the user exactly where their agency lives, reducing the cognitive noise of non-actionable alerts.",
    ],
    insights: [
      {
        tag: "Anxiety Reduction",
        text: "When a fixed Need appears to exceed budget, there is nothing actionable to do. Separating it from Wants prevents false alarm states and preserves the credibility of the alert system.",
        color: "#60a5fa",
      },
      {
        tag: "Color Semantics",
        text: "Blue is reserved exclusively for fixed, stable categories — a deliberate semantic hygiene decision. Urgency colors (amber, red) must never appear on obligations the user cannot change.",
        color: "#60a5fa",
      },
    ],
  },
  {
    num: "03",
    title: "Micro-interactions — the Deep Dive as contextual continuity",
    body: [
      'The transition from Pulse dashboard to the Deep Dive screen is not a navigation event — it is a contextual drill-down. The "See What\'s Driving This" CTA explicitly frames the action as causal investigation, not menu navigation. The user is not going somewhere new; they are going deeper into the same problem.',
      'The Deep Dive screen maintains orientation through breadcrumb context (← The Pulse / Discretionary), a persistent Pace Alert card at the top restating the root cause, and category-level progress bars that use the same color-signal language as the orb. Individual transactions are surfaced below the category cards, closing the loop between abstract insight and concrete action.',
    ],
    insights: [
      {
        tag: "Context Preservation",
        text: "The Pace Alert card is repeated at the top of the Deep Dive — not as redundancy, but as a north star. The user should never have to remember why they tapped through.",
        color: "#f59e0b",
      },
      {
        tag: "Pace Tick",
        text: "A white vertical marker on every progress bar shows where spending should be at today's date. When the fill bar overtakes the tick, the system makes the overrun viscerally visible without a single word.",
        color: "#f59e0b",
      },
    ],
  },
  {
    num: "04",
    title: "The Design System — a grammar of financial urgency",
    body: [
      "The five Delightful Details defined in the system are not decoration — each encodes a behavioral signal. The Breathing Orb's pulse rate is an ambient anxiety meter. The Pace Tick on every bar is a real-time benchmark. The Month Arc creates temporal awareness that static charts cannot. The Contextual Progress Bar visualises speed, not position.",
      "Typography follows the system literally: Syne 800 for display hierarchy and DM Mono for all financial data — a deliberate choice that signals precision. The near-black background and coral card surfaces reduce visual fatigue from number-dense interfaces while elevating color signals to maximum contrast effectiveness.",
    ],
    insights: [
      {
        tag: "Motion as Message",
        text: "The orb's breathing tempo is processed by the same perceptual system that reads body language. A faster rhythm triggers a felt sense of urgency that static amber coloring physically cannot replicate.",
        color: "#f59e0b",
      },
      {
        tag: "Pre-linguistic Design",
        text: "The four-color signal system maps to universal emotional registers: green (calm), amber (alert), red (danger), blue (stable). No legend required — the color associations predate language.",
        color: "#22c55e",
      },
    ],
  },
] as const

const METRICS = [
  {
    label: "Primary KPI",
    kpi: "Overspend Rate Reduction",
    desc: "% of users who end the month within budget. Target: 25pp lift over baseline PFM. Pace alerts create mid-month correction windows.",
    fill: 75,
    color: "#22c55e",
  },
  {
    label: "Financial Literacy",
    kpi: "Pace Comprehension Rate",
    desc: "% of users who correctly interpret a pace multiplier without tutorial. Target: 85%+ unprompted comprehension within first session.",
    fill: 85,
    color: "#60a5fa",
  },
  {
    label: "Intervention Signal",
    kpi: "Alert-to-Action Rate",
    desc: "% of users who modify behavior within 48h of a Pace Alert. The direct measure of whether predictive design drives real decisions.",
    fill: 60,
    color: "#f59e0b",
  },
  {
    label: "Retention Signal",
    kpi: "Day-15 Return Rate",
    desc: "Mid-month is the highest-risk drop-off point for PFM apps. A compelling mid-cycle signal should drive return visits exactly when they matter most.",
    fill: 68,
    color: "#60a5fa",
  },
  {
    label: "Quality Signal",
    kpi: "Deep Dive Conversion",
    desc: "% of Pace Alert views that result in a Deep Dive session. Measures whether the contextual card positions investigation as the natural next step.",
    fill: 52,
    color: "#f59e0b",
  },
  {
    label: "Health Signal",
    kpi: "Category Accuracy",
    desc: "How often automated category assignment is correct. Pace modeling degrades with miscategorisation — data quality is a design problem.",
    fill: 80,
    color: "#22c55e",
  },
] as const

const COLOR_SIGNALS = [
  { color: "#22c55e", label: "Safety Green", meaning: "Breathing room — slow pulse" },
  { color: "#f59e0b", label: "Amber Warning", meaning: "Attention needed — medium pulse" },
  { color: "#ef4444", label: "Danger Red", meaning: "Act now — fast pulse" },
  { color: "#60a5fa", label: "Needs Blue", meaning: "Fixed & stable — no variance" },
] as const

const PACE_BARS = [
  {
    label: "Dining 2.1×",
    fill: 85,
    color: "#ef4444",
    tag: "−$60 over",
    tagBg: "rgba(239,68,68,0.12)",
    tagBorder: "rgba(239,68,68,0.25)",
  },
  {
    label: "Shopping 0.6×",
    fill: 45,
    color: "#22c55e",
    tag: "on track",
    tagBg: "rgba(74,222,128,0.1)",
    tagBorder: "rgba(74,222,128,0.2)",
  },
  {
    label: "Travel 0.75×",
    fill: 60,
    color: "#f59e0b",
    tag: "−$110 over",
    tagBg: "rgba(245,158,11,0.1)",
    tagBorder: "rgba(245,158,11,0.2)",
  },
] as const

function useInView<T extends HTMLElement>(ref: React.RefObject<T | null>) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const obs = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setInView(true)
          obs.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    obs.observe(el)
    return () => obs.disconnect()
  }, [ref])

  return inView
}

function AnimatedSection({
  children,
  delay = 0,
}: {
  children: React.ReactNode
  delay?: number
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref)

  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

function AnimatedBar({ fill, color }: { fill: number; color: string }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref)

  return (
    <div
      ref={ref}
      style={{
        height: 3,
        background: "#222",
        borderRadius: 2,
        marginTop: 12,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: "100%",
          width: inView ? `${fill}%` : "0%",
          background: color,
          borderRadius: 2,
          transition: "width 1.2s cubic-bezier(0.4,0,0.2,1) 0.2s",
        }}
      />
    </div>
  )
}

function PaceBar({
  label,
  fill,
  color,
  tag,
  tagBg,
  tagBorder,
}: {
  label: string
  fill: number
  color: string
  tag: string
  tagBg: string
  tagBorder: string
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref)

  return (
    <div ref={ref} style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: 11,
          color,
          width: 90,
          flexShrink: 0,
        }}
      >
        {label}
      </span>
      <div
        style={{
          flex: 1,
          height: 4,
          background: "#1e1e1e",
          borderRadius: 2,
          position: "relative",
        }}
      >
        <div
          style={{
            height: "100%",
            width: inView ? `${fill}%` : "0%",
            background: color,
            borderRadius: 2,
            transition: "width 1.1s cubic-bezier(0.4,0,0.2,1) 0.3s",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -5,
            left: "50%",
            width: 1.5,
            height: 14,
            background: "rgba(255,255,255,0.25)",
          }}
        />
      </div>
      <span
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: 9,
          padding: "3px 8px",
          borderRadius: 100,
          background: tagBg,
          color,
          border: `0.5px solid ${tagBorder}`,
          whiteSpace: "nowrap",
        }}
      >
        {tag}
      </span>
    </div>
  )
}

function BreathingOrb() {
  const [scale, setScale] = useState(1)

  useEffect(() => {
    let frame = 0
    const start = Date.now()

    const animate = () => {
      const t = (Date.now() - start) / 1000
      setScale(0.96 + Math.sin(t * 1.4) * 0.05)
      frame = requestAnimationFrame(animate)
    }

    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [])

  const r = 42
  const circ = 2 * Math.PI * r

  return (
    <div style={{ position: "relative", width: 160, height: 160 }}>
      <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%" }}>
        <circle cx="50" cy="50" r={r} fill="none" stroke="#222" strokeWidth={5} />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth={2}
          strokeDasharray={`${circ * 0.5} ${circ * 0.5}`}
          strokeDashoffset={circ * 0.25}
          strokeLinecap="round"
        />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#C8860A"
          strokeWidth={3}
          strokeDasharray={`${circ * 0.67} ${circ * 0.33}`}
          strokeDashoffset={circ * 0.25}
          strokeLinecap="round"
        />
        <circle
          cx="50"
          cy="50"
          r={32 * scale}
          fill="#1a1000"
          style={{ transition: "r 0.05s linear" }}
        />
        <circle cx="50" cy="50" r={24} fill="#120d00" />
        <text
          x="50"
          y="47"
          fontFamily="'DM Mono', monospace"
          fontSize="10"
          fill="#E8A020"
          textAnchor="middle"
          fontWeight="500"
        >
          $2,140
        </text>
        <text
          x="50"
          y="57"
          fontFamily="'DM Mono', monospace"
          fontSize="5.5"
          fill="#666"
          textAnchor="middle"
        >
          Day 15/30
        </text>
      </svg>
    </div>
  )
}

export function PulseCaseStudy() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=Syne:wght@400;500;700;800&display=swap');

        .pl-root, .pl-root * { box-sizing: border-box; }
        .pl-root * { margin: 0; padding: 0; }

        .pl-root {
          background: #080808;
          color: #EFEFEF;
          font-family: 'Syne', sans-serif;
          min-height: 100vh;
          padding-bottom: 100px;
        }

        .pl-hero {
          padding: 72px 48px 64px;
          border-bottom: 0.5px solid rgba(255,255,255,0.07);
          position: relative;
          overflow: hidden;
        }

        .pl-hero::before {
          content: '';
          position: absolute;
          top: -100px; right: -100px;
          width: 480px; height: 480px;
          background: radial-gradient(circle, rgba(200,134,10,0.06) 0%, transparent 70%);
          pointer-events: none;
        }

        .pl-eyebrow {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.2em;
          color: #C8860A;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 24px;
        }

        .pl-eyebrow::before {
          content: '';
          display: block;
          width: 24px; height: 1px;
          background: #C8860A;
        }

        .pl-h1 {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(34px, 5.5vw, 58px);
          font-weight: 400;
          line-height: 1.08;
          max-width: 700px;
          margin-bottom: 28px;
        }

        .pl-h1 em { font-style: italic; color: #E8A020; }

        .pl-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 36px;
        }

        .pl-tag {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.08em;
          padding: 5px 13px;
          border-radius: 100px;
          border: 0.5px solid rgba(255,255,255,0.1);
          color: #888;
          background: #181818;
        }

        .pl-tag.accent {
          border-color: rgba(200,134,10,0.35);
          color: #C8860A;
          background: rgba(200,134,10,0.06);
        }

        .pl-exec {
          background: #111;
          border: 0.5px solid rgba(200,134,10,0.2);
          border-radius: 12px;
          padding: 28px 32px;
          max-width: 760px;
        }

        .pl-exec p {
          font-size: 15px;
          line-height: 1.82;
          color: #ccc;
        }

        .pl-exec p + p { margin-top: 12px; }

        .pl-body {
          padding: 0 48px;
          max-width: 960px;
          margin: 0 auto;
        }

        .pl-section { padding-top: 64px; }

        .pl-section-label {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #444;
          margin-bottom: 8px;
        }

        .pl-h2 {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: 30px;
          font-weight: 400;
          line-height: 1.18;
          margin-bottom: 20px;
        }

        .pl-h2 em { font-style: italic; color: #E8A020; }

        .pl-prose {
          font-size: 14px;
          line-height: 1.85;
          color: #999;
        }

        .pl-prose + .pl-prose { margin-top: 14px; }
        .pl-prose strong { color: #EFEFEF; font-weight: 500; }

        .pl-hr { width: 100%; height: 0.5px; background: rgba(255,255,255,0.07); margin-top: 64px; }

        .fog-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
          margin-top: 28px;
        }

        .fog-card {
          background: #111;
          border: 0.5px solid rgba(255,255,255,0.07);
          border-radius: 10px;
          padding: 20px;
        }

        .fog-card h3 { font-size: 13px; font-weight: 500; color: #EFEFEF; margin-bottom: 6px; }
        .fog-card p { font-size: 12px; line-height: 1.65; color: #777; }

        .orb-section {
          display: grid;
          grid-template-columns: 220px 1fr;
          gap: 24px;
          align-items: start;
          margin-top: 28px;
        }

        .orb-card {
          background: #111;
          border: 0.5px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          padding: 28px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .orb-state-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 100%;
        }

        .orb-state-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          color: #888;
        }

        .orb-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }

        .orb-insights { display: flex; flex-direction: column; gap: 10px; }

        .orb-insight {
          background: #111;
          border: 0.5px solid rgba(255,255,255,0.07);
          border-radius: 10px;
          padding: 16px 18px;
        }

        .orb-insight .oi-tag {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          margin-bottom: 7px;
        }

        .orb-insight p { font-size: 12px; line-height: 1.65; color: #888; }

        .feature-block {
          border: 0.5px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          overflow: hidden;
          margin-top: 16px;
        }

        .feature-header {
          padding: 18px 24px;
          background: #181818;
          border-bottom: 0.5px solid rgba(255,255,255,0.07);
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .feature-num {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          color: #E8A020;
          background: rgba(200,134,10,0.08);
          border: 0.5px solid rgba(200,134,10,0.25);
          border-radius: 5px;
          padding: 3px 8px;
        }

        .feature-header h3 { font-size: 13px; font-weight: 500; color: #EFEFEF; }

        .feature-body { padding: 22px 24px; background: #111; }

        .insight-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 16px;
        }

        .insight-card {
          background: #1a1a1a;
          border-radius: 8px;
          padding: 14px 16px;
          border-left: 2px solid #C8860A;
        }

        .insight-card .itag {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          margin-bottom: 6px;
        }

        .insight-card p { font-size: 12px; line-height: 1.6; color: #777; }

        .pace-demo {
          background: #181818;
          border: 0.5px solid rgba(255,255,255,0.07);
          border-radius: 8px;
          padding: 16px;
          margin-top: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .pace-demo-label {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #444;
        }

        .needs-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 16px;
        }

        .needs-card {
          border-radius: 8px;
          padding: 14px;
        }

        .needs-card .nc-label {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          margin-bottom: 6px;
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
          margin-top: 28px;
        }

        .metric-card {
          background: #111;
          border: 0.5px solid rgba(255,255,255,0.07);
          border-radius: 10px;
          padding: 18px;
        }

        .mc-label {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #444;
          margin-bottom: 8px;
        }

        .mc-kpi { font-size: 13px; font-weight: 500; color: #EFEFEF; margin-bottom: 5px; }
        .mc-desc { font-size: 11px; line-height: 1.6; color: #777; }

        .signal-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 24px;
        }

        .signal-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          border-radius: 8px;
          border: 0.5px solid rgba(255,255,255,0.07);
          background: #181818;
        }

        .signal-pill .sp-label {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          color: #777;
          letter-spacing: 0.1em;
        }

        .signal-pill .sp-meaning { font-size: 11px; color: #EFEFEF; }

        .conclusion {
          margin-top: 56px;
          padding: 40px;
          background: #111;
          border: 0.5px solid rgba(200,134,10,0.18);
          border-radius: 12px;
          position: relative;
          overflow: hidden;
        }

        .conclusion::after {
          content: '"';
          position: absolute;
          bottom: -20px; right: 24px;
          font-family: 'DM Serif Display', serif;
          font-size: 160px;
          color: rgba(200,134,10,0.04);
          line-height: 1;
          pointer-events: none;
        }

        .conclusion p {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: 20px;
          font-style: italic;
          line-height: 1.65;
          color: #EFEFEF;
          max-width: 700px;
        }

        .conclusion p em { font-style: normal; color: #E8A020; }
        .conclusion-sub { margin-top: 16px; font-size: 13px; color: #777; line-height: 1.78; max-width: 640px; }

        @media (max-width: 700px) {
          .pl-hero { padding: 40px 20px; }
          .pl-body { padding: 0 20px; }
          .fog-grid, .metrics-grid { grid-template-columns: 1fr; }
          .orb-section { grid-template-columns: 1fr; }
          .insight-row, .needs-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="pl-root">
        <div className="pl-hero">
          <div className="pl-eyebrow">Portfolio Case Study</div>
          <h1 className="pl-h1">
            Contextual Spending Insights:
            <br />
            <em>The Pulse</em>
          </h1>
          <div className="pl-tags">
            <span className="pl-tag">Personal Finance · Mobile</span>
            <span className="pl-tag">UX / Product Design</span>
            <span className="pl-tag accent">Pace Tracking · Predictive PFM</span>
            <span className="pl-tag">Behavioral Intervention</span>
            <span className="pl-tag">Dark Mode · Swiss Type</span>
          </div>
          <div className="pl-exec">
            <p>
              Most personal finance apps are autopsies. They tell you how you spent your money after the
              damage is done — a pie chart of regret. The Pulse reframes the question: not &quot;what did I
              spend?&quot; but &quot;where am I <strong>going</strong>, and will I get there safely?&quot;
            </p>
            <p>
              By replacing static chart-reading with ambient, motion-driven pace signals, The Pulse shifts the
              user&apos;s relationship with money from reactive accounting to{" "}
              <strong>predictive behavioral intervention</strong> — catching spending trajectories before they
              become overdrafts.
            </p>
          </div>
        </div>

        <div className="pl-body">
          <AnimatedSection>
            <div className="pl-section">
              <div className="pl-section-label">01 — The Problem</div>
              <h2 className="pl-h2">
                The Era of <em>Financial Fog</em>
              </h2>
              <p className="pl-prose">
                Conventional PFM design is built around a fundamental misunderstanding of when insight is
                useful. A pie chart that shows you spent 73% of your dining budget on Day 15 is informative —
                but not actionable. The behavioral window has closed.
              </p>
              <p className="pl-prose">
                The deeper problem is compounding micro-habits. A $12 lunch, a $9 coffee, a $42 dinner —
                individually, none trigger alarm. Aggregated over 15 days at 2.1× usual pace, they constitute a{" "}
                <strong>structural budget failure</strong> that static charts cannot surface until it&apos;s too
                late. This is Financial Fog: the gap between daily lived experience and the month-end reality
                users never see coming.
              </p>
              <div className="fog-grid">
                {[
                  {
                    title: "Retrospective-only data",
                    text: "Charts display the past. By the time a category turns red, the purchases are irreversible and the month is compromised.",
                  },
                  {
                    title: "Velocity is invisible",
                    text: "A balance figure carries no directional signal. $340 spent is meaningless without knowing if that's fast, slow, or on pace for the date.",
                  },
                  {
                    title: "Cognitive overload",
                    text: "Reading multiple charts, cross-referencing dates, and computing remaining budgets demands deliberate effort — which most users avoid.",
                  },
                ].map((c) => (
                  <div className="fog-card" key={c.title}>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <div className="pl-hr" />

          <AnimatedSection delay={100}>
            <div className="pl-section">
              <div className="pl-section-label">02 — The Design Concept</div>
              <h2 className="pl-h2">
                The Breathing <em>Orb</em>
              </h2>
              <p className="pl-prose">
                The central design decision was to encode budget health as a <strong>living, ambient signal</strong>{" "}
                rather than a static readout. The Breathing Orb — a pulsing circle at the heart of the dashboard
                — communicates financial state through the language the brain processes before conscious thought:
                motion tempo and color.
              </p>
              <p className="pl-prose">
                This is <strong>cognitive offloading</strong> in its most literal form. The user should not need
                to read a number to understand their financial status. At a glance — at arm&apos;s length,
                mid-scroll — the orb&apos;s pulse rate and hue communicate the answer.
              </p>

              <div className="orb-section">
                <div className="orb-card">
                  <BreathingOrb />
                  <div className="orb-state-list">
                    {[
                      { color: "#22c55e", label: "Safe — breathing slowly" },
                      { color: "#f59e0b", label: "Attention — medium pulse" },
                      { color: "#ef4444", label: "Urgent — rapid pulse" },
                      { color: "#60a5fa", label: "Needs — stable, calm" },
                    ].map((s) => (
                      <div className="orb-state-item" key={s.label}>
                        <div className="orb-dot" style={{ background: s.color }} />
                        <span>{s.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="orb-insights">
                  {[
                    {
                      tag: "Motion as message",
                      tagColor: "#E8A020",
                      text: "Pulse tempo encodes urgency without numbers. A faster rhythm triggers a felt sense of something requiring attention — the same mechanism that makes a blinking notification impossible to ignore.",
                    },
                    {
                      tag: "Color semantics",
                      tagColor: "#60a5fa",
                      text: "The four-color signal system maps to universal emotional registers: green (calm), amber (alert), red (danger), blue (stable predictability). No legend required — the color associations are pre-linguistic.",
                    },
                    {
                      tag: "Month Arc",
                      tagColor: "#22c55e",
                      text: "A thin outer ring fills with the month's elapsed time. When the spending fill overtakes the time arc, the tick flashes briefly — a silent mid-month reckoning requiring zero conscious computation.",
                    },
                  ].map((ins) => (
                    <div className="orb-insight" key={ins.tag}>
                      <div className="oi-tag" style={{ color: ins.tagColor }}>
                        {ins.tag}
                      </div>
                      <p>{ins.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          <div className="pl-hr" />

          <AnimatedSection delay={100}>
            <div className="pl-section">
              <div className="pl-section-label">03 — Key Feature Deep-Dives</div>
              <h2 className="pl-h2">
                Four Systems That <em>Change Behavior</em>
              </h2>
              {FEATURES.map((f, fi) => (
                <div className="feature-block" key={f.num}>
                  <div className="feature-header">
                    <span className="feature-num">{f.num}</span>
                    <h3>{f.title}</h3>
                  </div>
                  <div className="feature-body">
                    {f.body.map((p, i) => (
                      <p className="pl-prose" key={`${f.num}-${i}`} style={i > 0 ? { marginTop: 12 } : {}}>
                        {p}
                      </p>
                    ))}

                    {fi === 0 && (
                      <div className="pace-demo">
                        <div className="pace-demo-label">Pace vs. Time — Day 15 of 30</div>
                        {PACE_BARS.map((pb) => (
                          <PaceBar key={pb.label} {...pb} />
                        ))}
                      </div>
                    )}

                    {fi === 1 && (
                      <div className="needs-grid">
                        <div
                          className="needs-card"
                          style={{
                            background: "rgba(96,165,250,0.05)",
                            border: "0.5px solid rgba(96,165,250,0.2)",
                          }}
                        >
                          <div className="nc-label" style={{ color: "#60a5fa" }}>
                            Needs (Fixed)
                          </div>
                          <div
                            style={{
                              height: 3,
                              background: "#1a2233",
                              borderRadius: 2,
                              margin: "8px 0",
                              position: "relative",
                            }}
                          >
                            <div style={{ width: "80%", height: "100%", background: "#60a5fa", borderRadius: 2 }} />
                            <div
                              style={{
                                position: "absolute",
                                top: -4,
                                left: "50%",
                                width: 1.5,
                                height: 11,
                                background: "rgba(255,255,255,0.2)",
                              }}
                            />
                          </div>
                          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#777" }}>
                            $1,120 / $1,400
                          </div>
                          <div style={{ fontSize: 10, fontWeight: 500, color: "#60a5fa", marginTop: 4 }}>On Pace</div>
                        </div>

                        <div
                          className="needs-card"
                          style={{
                            background: "rgba(239,68,68,0.05)",
                            border: "0.5px solid rgba(239,68,68,0.2)",
                          }}
                        >
                          <div className="nc-label" style={{ color: "#ef4444" }}>
                            Wants (Flex)
                          </div>
                          <div
                            style={{
                              height: 3,
                              background: "#231616",
                              borderRadius: 2,
                              margin: "8px 0",
                              position: "relative",
                            }}
                          >
                            <div style={{ width: "100%", height: "100%", background: "#ef4444", borderRadius: 2 }} />
                            <div
                              style={{
                                position: "absolute",
                                top: -4,
                                left: "50%",
                                width: 1.5,
                                height: 11,
                                background: "rgba(255,255,255,0.2)",
                              }}
                            />
                          </div>
                          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#777" }}>
                            $1,020 / $800
                          </div>
                          <div style={{ fontSize: 10, fontWeight: 500, color: "#ef4444", marginTop: 4 }}>127.5% of budget</div>
                        </div>
                      </div>
                    )}

                    <div className="insight-row">
                      {f.insights.map((ins) => (
                        <div className="insight-card" key={ins.tag} style={{ borderLeftColor: ins.color }}>
                          <div className="itag" style={{ color: ins.color }}>
                            {ins.tag}
                          </div>
                          <p>{ins.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <div className="pl-hr" />

          <AnimatedSection delay={100}>
            <div className="pl-section">
              <div className="pl-section-label">04 — Success Metrics</div>
              <h2 className="pl-h2">
                Measuring <em>Behavioral Change</em>
              </h2>
              <p className="pl-prose">
                The Pulse is not measured by engagement. A budgeting tool that users check obsessively has
                failed. Success is measured by how effectively the design intervenes on spending trajectories —
                and then becomes unnecessary.
              </p>
              <div className="metrics-grid">
                {METRICS.map((m) => (
                  <div className="metric-card" key={m.kpi}>
                    <div className="mc-label">{m.label}</div>
                    <div className="mc-kpi">{m.kpi}</div>
                    <div className="mc-desc">{m.desc}</div>
                    <AnimatedBar fill={m.fill} color={m.color} />
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <div className="pl-hr" />

          <AnimatedSection delay={100}>
            <div className="pl-section">
              <div className="pl-section-label">05 — Reflection</div>
              <h2 className="pl-h2">
                Motion, Color, and the <em>New Financial Intuition</em>
              </h2>
              <p className="pl-prose">
                The most significant design claim in The Pulse is that financial awareness can be made{" "}
                <strong>pre-conscious</strong>. Not faster — pre-conscious. The orb&apos;s breathing tempo is
                processed by the same perceptual system that reads a friend&apos;s body language. It requires no
                deliberate attention. It simply lands.
              </p>
              <p className="pl-prose" style={{ marginTop: 14 }}>
                The color signal grammar — green, amber, red, blue — works because it does not require learning.
                It leverages pre-existing associations so deeply embedded they function as biological shortcuts.
                Assigning blue exclusively to Needs is a deliberate act of <strong>semantic hygiene</strong>: blue
                means &quot;stable, structural, predictable&quot; — and those associations must never be contaminated by urgency use-cases.
              </p>
              <p className="pl-prose" style={{ marginTop: 14 }}>
                The result is an interface that aspires to something unusual in fintech: a product that changes
                the user&apos;s relationship with money without requiring them to think harder about it.{" "}
                <strong>
                  Financial literacy delivered not as education, but as intuition cultivated through daily use.
                </strong>
              </p>
              <div className="signal-row">
                {COLOR_SIGNALS.map((s) => (
                  <div className="signal-pill" key={s.label}>
                    <div className="orb-dot" style={{ background: s.color }} />
                    <div>
                      <div className="sp-label">{s.label}</div>
                      <div className="sp-meaning">{s.meaning}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={150}>
            <div className="conclusion">
              <p>
                The goal was never to make a better budget tracker. It was to make a product that makes the user a{" "}
                <em>better financial decision-maker</em> — without them noticing the intervention.
              </p>
              <p className="conclusion-sub">
                When design works at the level of intuition rather than instruction, compliance disappears and
                behavior changes. That is the aspiration of The Pulse — and the standard against which every
                micro-interaction in this system was evaluated.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </>
  )
}

