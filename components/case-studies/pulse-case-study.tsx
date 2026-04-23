"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { FadeIn } from "@/components/fade-in"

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
  {
    num: "05",
    title: "Handling the Cold Start (The Day-1 Problem)",
    body: [
      "The Problem: Predictive models fail when there is no history. Showing \"2.1x pace\" on Day 1 is misleading.",
      "The Solution: Three-Phase Baseline Ramp",
      "To maintain trust, the system transitions through three states of data confidence:",
      "Phase 1 (Days 1–7): Uses industry-average benchmarks (Seed Data). The UI labels insights as \"Estimated\" with a \"40% Profile Complete\" progress indicator.",
      "Phase 2 (Days 8–30): A hybrid model blending the user's emerging patterns with benchmarks.",
      "Phase 3 (Day 31+): Full personal baseline. The \"Pace\" becomes 100% personalized and high-confidence.",
    ],
    insights: [
      {
        tag: "Trust Management",
        text: "Interview Note: \"I designed for uncertainty. A predictive tool that guesses without data loses user trust instantly. By labeling early insights as 'estimated,' we manage expectations while providing value from day one.\"",
        color: "#f59e0b",
      },
    ],
  },
  {
    num: "06",
    title: "From Insight to Action (The Recovery Plan)",
    body: [
      "The Problem: Identifying an overspend creates anxiety; providing a solution creates control.",
      "The Feature: The Contextual Nudge",
      "When a category hits \"Amber\" or \"Red,\" the Deep Dive screen now surfaces a Recovery Plan card:",
      "Actionable Logic: Instead of just saying \"You'll overshoot by $150,\" the app calculates: \"To finish the month on track, keep Dining spend under $12/day for the next 14 days.\"",
      "The \"Scenario\" Toggle: A simple \"What if?\" tool that allows users to see how cutting back in one \"Want\" category (e.g., Travel) can offset an overspend in another (e.g., Dining).",
    ],
    insights: [
      {
        tag: "Behavioral Economics",
        text: "Transforming anxiety into agency by providing concrete, actionable recovery paths rather than just highlighting problems.",
        color: "#22c55e",
      },
    ],
  },
  {
    num: "07",
    title: "Inclusive & Ethical Design",
    body: [
      "Accessibility (WCAG 2.1 AA):",
      "Redundant Encoding: Urgency is never communicated by color alone. Each state uses a unique combination of Color + Icon (Shield vs. Exclamation) + Text Label.",
      "Motion Semantics: For color-blind users, the Orb's tempo communicates status. Safe = Slow/Fluid; Danger = Fast/Staccato.",
      "Financial Wellbeing:",
      "The Anxiety Ceiling: The Orb's pulse rate has a physical \"cap.\" It speeds up to alert, but never reaches a \"frantic\" speed that could trigger a panic response for users with financial anxiety.",
      "Calm Mode: A toggle in settings that replaces all motion with static high-contrast rings for a more \"analytical\" rather than \"emotional\" experience.",
    ],
    insights: [
      {
        tag: "Ethical Design",
        text: "Designing for financial anxiety means recognizing that not all users want emotional engagement with their money — some need calm, analytical tools.",
        color: "#60a5fa",
      },
      {
        tag: "Inclusive UX",
        text: "Accessibility isn't just compliance — it's better design. Redundant encoding ensures the interface works for everyone, regardless of ability.",
        color: "#f59e0b",
      },
    ],
  },
  {
    num: "08",
    title: "Technical & Data Integrity",
    body: [
      "The \"One-Time\" Exception:",
      "I added a \"Exclude from Baseline\" toggle for transactions. If a user pays for a one-time emergency (e.g., a $500 dental bill), they can flag it so it doesn't permanently distort their \"Needs\" baseline for the next 90 days.",
      "Data Freshness:",
      "Sync Transparency: Since bank APIs have latency, the UI includes a \"Last synced 15m ago\" timestamp.",
      "Confidence Threshold: Pace alerts only trigger when the categorization engine is >85% confident. If confidence is low, the UI asks: \"Is this Dining?\"—turning a data problem into a micro-interaction that trains the model.",
    ],
    insights: [
      {
        tag: "Data Quality",
        text: "Poor categorization breaks the entire predictive model. By making confidence thresholds visible and actionable, we turn potential errors into learning opportunities.",
        color: "#ef4444",
      },
      {
        tag: "User Agency",
        text: "Giving users control over what data affects their baseline acknowledges that life isn't always predictable — emergencies happen.",
        color: "#60a5fa",
      },
    ],
  },
  {
    num: "09",
    title: "The Missing Loop (Month-End Recap)",
    body: [
      "The journey doesn't end on Day 30. The Month-End Recap is the primary retention driver:",
      "The \"Victory\" Narrative: \"You were on pace to spend $300 over budget, but you corrected on Day 18. You finished the month $15 under budget. Well done.\"",
      "Behavioral Reward: This closes the loop between the mid-month \"Anxiety\" and the end-month \"Success,\" proving the product's value.",
    ],
    insights: [
      {
        tag: "Retention Design",
        text: "Most PFM apps focus on mid-month alerts but forget the crucial feedback loop. Celebrating wins reinforces the behavior we want to encourage.",
        color: "#22c55e",
      },
      {
        tag: "Narrative Arc",
        text: "Financial management isn't just about numbers — it's about the story of progress. The Month-End Recap provides the satisfying conclusion to that story.",
        color: "#f59e0b",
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
    <div className="h-1 bg-secondary rounded-sm mt-3 overflow-hidden">
      <div
        className="h-full rounded-sm transition-all duration-1000 ease-out"
        style={{
          width: inView ? `${fill}%` : "0%",
          backgroundColor: color,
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
    <div ref={ref} className="flex flex-col gap-3 md:flex-row md:items-center">
      <span className="font-mono text-sm md:w-[90px] w-full break-words" style={{ color, flexShrink: 0 }}>
        {label}
      </span>
      <div className="flex-1 min-w-0 h-1 bg-secondary rounded-sm relative">
        <div
          className="h-full rounded-sm transition-all duration-1000 ease-out"
          style={{
            width: inView ? `${fill}%` : "0%",
            backgroundColor: color,
          }}
        />
        <div className="absolute top-0 left-1/2 w-px h-4 bg-foreground/25 -translate-x-px -translate-y-1" />
      </div>
      <span
        className="font-mono text-xs px-2 py-1 rounded-full border whitespace-nowrap"
        style={{
          backgroundColor: tagBg,
          color,
          borderColor: tagBorder,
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
    <div className="relative w-40 h-40">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--border)" strokeWidth={5} />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="var(--muted-foreground)"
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
          className="font-mono text-xs fill-primary text-center"
          textAnchor="middle"
          fontWeight="500"
        >
          $2,140
        </text>
        <text
          x="50"
          y="57"
          className="font-mono text-[5.5px] fill-muted-foreground text-center"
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
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative px-6 py-24 md:px-12 lg:px-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-24 translate-x-24" />
        
        <FadeIn>
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-px bg-primary" />
              <span className="font-mono text-xs tracking-widest text-primary uppercase">
                Case Study
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight mb-8">
              Contextual Spending Insights: <em className="text-primary italic">The Pulse</em>
            </h1>

            <div className="flex flex-wrap gap-2 mb-12">
              <span className="px-3 py-1 text-xs font-mono tracking-wide border border-border bg-card text-muted-foreground rounded-full">
                UX Design
              </span>
              <span className="px-3 py-1 text-xs font-mono tracking-wide border border-primary/30 bg-primary/5 text-primary rounded-full">
                Fintech
              </span>
              <span className="px-3 py-1 text-xs font-mono tracking-wide border border-border bg-card text-muted-foreground rounded-full">
                Product Strategy
              </span>
            </div>

            <div className="max-w-2xl">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Traditional budgeting apps show you what you've spent. The Pulse shows you what you're about to spend — 
                transforming reactive financial management into predictive control.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                A design system that turns spending pace into behavioral signals, helping users stay within budget 
                through contextual awareness rather than restrictive rules.
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Features Section */}
      <section className="px-6 py-24 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-16">
              Core Design Principles
            </h2>
          </FadeIn>

          <div className="space-y-24">
            {FEATURES.map((feature, index) => (
              <FadeIn key={feature.num} delay={index * 100}>
                <div className={`grid gap-12 lg:gap-16 ${feature.num === "02" ? "lg:grid-cols-1" : "lg:grid-cols-2"}`}>
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <span className="font-mono text-sm text-primary">{feature.num}</span>
                      <h3 className="text-xl md:text-2xl font-semibold tracking-tight">
                        {feature.title}
                      </h3>
                    </div>
                    
                    <div className="space-y-4 text-muted-foreground leading-relaxed">
                      {feature.body.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))}
                    </div>

                    <div className="mt-8 space-y-4">
                      {feature.insights.map((insight, i) => (
                        <div key={i} className="border-l-2 pl-4" style={{ borderColor: insight.color + '40' }}>
                          <div className="font-mono text-xs uppercase tracking-widest mb-1" style={{ color: insight.color }}>
                            {insight.tag}
                          </div>
                          <p className="text-sm text-muted-foreground">{insight.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {feature.num !== "02" ? (
                    <div className="flex items-center justify-center">
                      {feature.num === "04" ? (
                        <div className="space-y-8">
                          <BreathingOrb />
                          <div className="text-center">
                            <p className="text-sm text-muted-foreground mb-4">The Breathing Orb</p>
                            <div className="space-y-2">
                              {COLOR_SIGNALS.map((signal) => (
                                <div key={signal.label} className="flex items-center gap-3">
                                  <div 
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: signal.color }}
                                  />
                                  <span className="font-mono text-xs text-muted-foreground">{signal.label}</span>
                                  <span className="text-xs text-muted-foreground">{signal.meaning}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="relative w-full max-w-xl aspect-square bg-card rounded-lg overflow-hidden">
                          <Image
                            src={`/images/${getImageForFeature(feature.num)}`}
                            alt={feature.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}
                    </div>
                  ) : null}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Pace Visualization Section */}
      <section className="px-6 py-24 md:px-12 lg:px-20 bg-card/50">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">
              Pace Visualization
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-12">
              Each category shows current spending pace against the baseline, with visual markers 
              indicating where spending should be at today's date.
            </p>
          </FadeIn>

          <div className="space-y-6">
            {PACE_BARS.map((bar, index) => (
              <FadeIn key={bar.label} delay={index * 100}>
                <PaceBar {...bar} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="px-6 py-24 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-16">
              Impact Metrics
            </h2>
          </FadeIn>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {METRICS.map((metric, index) => (
              <FadeIn key={metric.label} delay={index * 50}>
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest mb-2">
                    <span
                      className="block h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: metric.color }}
                    />
                    <span style={{ color: metric.color }}>{metric.label}</span>
                  </div>
                  <div className="font-mono text-lg font-medium text-foreground mb-1">
                    {metric.kpi}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {metric.desc}
                  </p>
                  <AnimatedBar fill={metric.fill} color={metric.color} />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

// Helper function to get image for each feature
function getImageForFeature(num: string): string {
  const imageMap: Record<string, string> = {
    "01": "Contextual Spending Insights.png",
    "02": "Design System.png",
    "03": "orb-spending.gif",
  }
  return imageMap[num] || "Contextual Spending Insights.png"
}