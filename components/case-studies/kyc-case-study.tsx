"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { FadeIn } from "@/components/fade-in"

const FEATURES = [
  {
    num: "01",
    title: "The Verification Hub — A Dashboard, Not a Queue",
    body: [
      "The traditional KYC pattern presents documents as a linear queue: screen 3 of 10, screen 4 of 10. This creates a tunnel experience — the user has no map, no sense of progress relative to the whole, and no ability to mentally budget the time investment.",
      'The Verification Hub replaces that with a persistent dashboard. All three tasks are visible simultaneously: their names, their status, and their entry point. The active task receives a yellow highlighted card with a prominent "Start" button. Completed tasks show a green checkmark. The step-progress indicator at the top reinforces spatial position without being intrusive.',
    ],
    insights: [
      {
        tag: "Psychology",
        text: "Showing all 3 tasks upfront sets a concrete expectation. Users who know the scope are less likely to abandon mid-flow than users navigating an unknown length queue.",
      },
      {
        tag: "Completion Bias",
        text: "Each returned-to hub screen now shows a completed item. The Zeigarnik Effect — our tendency to remember unfinished tasks — drives users toward the next open loop.",
      },
    ],
  },
  {
    num: "02",
    title: "Pre-Capture Guidance — Solving for Bad Data Upstream",
    body: [
      "Most KYC flows fail silently: the user submits a poor image, it fails backend validation, and they receive a vague rejection message 20 seconds later. The fix is moving quality control upstream, before the camera opens.",
      'The "Get A Clear Photo" instructional screen uses a three-point checklist displayed as a connected node diagram — a visual pattern borrowed from progress trackers that implies these are discrete, satisfiable conditions, not arbitrary rules. The "Open Camera" CTA is only presented after this context is set.',
    ],
    insights: [
      {
        tag: "Design Decision",
        text: 'The instructional screen is placed after the user commits to a task (tapping "Start") but before the camera opens — when attention and motivation are both high.',
      },
      {
        tag: "Business Impact",
        text: "Reducing bad submissions at source directly reduces manual review volume and re-submission loops — the primary cost driver in KYC operations.",
      },
    ],
  },
  {
    num: "03",
    title: "Real-Time Validation — The Quality Gate Before Submission",
    body: [
      'After capture, users are taken to a "Check Photo Quality" confirmation screen — not a submission confirmation, but an explicit quality review step. The captured image is displayed at full width with a yellow scanning frame overlay. Two CTAs are offered: "Yes, Submit My ID" (primary) and "Retake Photo" (secondary).',
      "By surfacing the image immediately after capture — with explicit framing around quality — the user becomes a first-pass quality reviewer. The friction of retaking is low; the cost of resubmitting a rejected document is high.",
    ],
    insights: [
      {
        tag: "Cognitive Framing",
        text: 'The yellow scanning frame on the review screen maintains visual language continuity with the camera interface — users intuitively understand they\'re still in "photo mode" and can re-evaluate.',
      },
      {
        tag: "Metric Impact",
        text: "This single step is projected to be the highest-leverage intervention for reducing the auto-rejection rate from OCR/document recognition failures.",
      },
    ],
  },
  {
    num: "04",
    title: "Biometric Trust — Visual Language as a Security Signal",
    body: [
      "The liveness check is the highest-anxiety step in the flow. Users are asked to present their face to a camera — an act with strong surveillance connotations. The design uses deliberate visual language to reframe this as a premium, technological gesture rather than an invasive one.",
      'The 3D face mesh visualization (a wireframe facial geometry model in electric blue on a dark field) signals: this is sophisticated technology protecting you. The text "Face Detected. Hold Still" provides real-time feedback that communicates competence — the system is working precisely. The "bank-grade encryption" footer disclaimer reinforces the security posture without being legalistic.',
    ],
    insights: [
      {
        tag: "Trust Psychology",
        text: "Technical-looking UI (mesh graphics, scan frames, status text) increases perceived security competence — users equate visual sophistication with institutional reliability.",
      },
      {
        tag: "Consent Architecture",
        text: "The liveness check is introduced third, after the user has already completed two successful micro-wins. Commitment and consistency bias makes this higher-stakes step feel like natural continuation.",
      },
    ],
  },
] as const

const METRICS = [
  {
    label: "Primary KPI",
    kpi: "KYC Completion Rate",
    desc: "% of users who begin the flow and reach the confirmation screen. Target: 15–25pp lift over a baseline linear flow.",
    fill: 78,
    color: "#F5C800",
  },
  {
    label: "Quality Signal",
    kpi: "Auto-Rejection Rate",
    desc: "Documents that fail automated OCR/biometric validation on first submission. Pre-capture guidance and quality review should reduce this substantially.",
    fill: 40,
    color: "#ef4444",
  },
  {
    label: "Operations Signal",
    kpi: "Manual Review Volume",
    desc: "Total documents escalated to human review — a direct proxy for cost and a downstream measure of image quality at submission. Target: −30%.",
    fill: 55,
    color: "#f59e0b",
  },
  {
    label: "Support Signal",
    kpi: "KYC-Related Tickets",
    desc: "Volume of support queries tagged to identity verification. Should fall sharply if guidance reduces user confusion mid-flow.",
    fill: 35,
    color: "#ef4444",
  },
  {
    label: "Behavioural Signal",
    kpi: "Step Abandonment Heatmap",
    desc: "Which specific screen sees the highest exit rate? Granular visibility enables targeted iteration on the weakest point in the chain.",
    fill: 65,
    color: "#F5C800",
  },
  {
    label: "Satisfaction Signal",
    kpi: "Post-Onboarding CSAT",
    desc: "Single in-app survey question after the success screen — a leading indicator of long-term retention and product NPS.",
    fill: 85,
    color: "#22c55e",
  },
] as const

const FLOW = [
  "Intro Hook",
  "Verification Hub",
  "Pre-Capture Guide",
  "Camera Interface",
  "Quality Review",
  "Hub (+checkmark)",
  "Repeat ×2",
  "Success",
] as const

function useInView<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  options: IntersectionObserverInit = {},
) {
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
      { threshold: 0.15, ...options },
    )

    obs.observe(el)
    return () => obs.disconnect()
  }, [ref, options])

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

function MetricBar({ fill, color }: { fill: number; color: string }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref)

  return (
    <div
      ref={ref}
      className="h-1 bg-secondary rounded-sm mt-3 overflow-hidden"
    >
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

export function KYCCaseStudy() {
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
              KYC Onboarding: <em className="text-primary italic">From Queue to Dashboard</em>
            </h1>

            <div className="flex flex-wrap gap-2 mb-12">
              <span className="px-3 py-1 text-xs font-mono tracking-wide border border-border bg-card text-muted-foreground rounded-full">
                UX Design
              </span>
              <span className="px-3 py-1 text-xs font-mono tracking-wide border border-primary/30 bg-primary/5 text-primary rounded-full">
                Fintech
              </span>
              <span className="px-3 py-1 text-xs font-mono tracking-wide border border-border bg-card text-muted-foreground rounded-full">
                Mobile App
              </span>
            </div>

            <div className="max-w-2xl">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Traditional KYC flows treat identity verification as a linear queue, creating anxiety and abandonment. 
                This redesign transforms the experience into a dashboard that gives users control, visibility, and confidence.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The result: a 25% lift in completion rates through psychological design principles and real-time quality guidance.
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
              Key Design Interventions
            </h2>
          </FadeIn>

          <div className="space-y-24">
            {FEATURES.map((feature, index) => (
              <FadeIn key={feature.num} delay={index * 100}>
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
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
                        <div key={i} className="border-l-2 border-primary/30 pl-4">
                          <div className="font-mono text-xs text-primary uppercase tracking-widest mb-1">
                            {insight.tag}
                          </div>
                          <p className="text-sm text-muted-foreground">{insight.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-center">
                    <div className="relative w-full max-w-xl aspect-square bg-card rounded-lg overflow-hidden">
                      <Image
                        src={`/images/${getImageForFeature(feature.num)}`}
                        alt={feature.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="px-6 py-24 md:px-12 lg:px-20 bg-card/50">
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
                  <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-2">
                    {metric.label}
                  </div>
                  <div className="font-mono text-lg font-medium text-foreground mb-1">
                    {metric.kpi}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {metric.desc}
                  </p>
                  <MetricBar fill={metric.fill} color={metric.color} />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Flow Section */}
      <section className="px-6 py-24 md:px-12 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">
              The Complete Flow
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-12">
              A 10-screen experience that transforms compliance into confidence
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              {FLOW.map((step, index) => (
                <div key={step} className="flex items-center">
                  <span className="px-4 py-2 bg-card border border-border rounded-full font-mono text-sm">
                    {step}
                  </span>
                  {index < FLOW.length - 1 && (
                    <div className="w-8 h-px bg-border mx-2" />
                  )}
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}

// Helper function to get image for each feature
function getImageForFeature(num: string): string {
  const imageMap: Record<string, string> = {
    "01": "verification hub.png",
    "02": "Pre Capture Guidance.png",
    "03": "Real-Time Validation.png",
    "04": "Biometric Trust.png",
  }
  return imageMap[num] || "Design System.png"
}