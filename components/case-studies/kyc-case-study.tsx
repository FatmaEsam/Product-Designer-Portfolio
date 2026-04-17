"use client"

import React, { useEffect, useRef, useState } from "react"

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
          transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)",
        }}
      />
    </div>
  )
}

export function KYCCaseStudy() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=Syne:wght@400;500;700;800&display=swap');

        .kyc-root, .kyc-root * { box-sizing: border-box; }
        .kyc-root * { margin: 0; padding: 0; }

        .kyc-root {
          background: #080808;
          color: #EFEFEF;
          font-family: 'Syne', sans-serif;
          min-height: 100vh;
          padding-bottom: 100px;
        }

        .kyc-hero {
          padding: 72px 48px 64px;
          border-bottom: 0.5px solid rgba(255,255,255,0.07);
          position: relative;
          overflow: hidden;
        }

        .kyc-hero::before {
          content: '';
          position: absolute;
          top: -80px; right: -80px;
          width: 420px; height: 420px;
          background: radial-gradient(circle, rgba(245,200,0,0.07) 0%, transparent 70%);
          pointer-events: none;
        }

        .kyc-eyebrow {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.2em;
          color: #F5C800;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 24px;
        }

        .kyc-eyebrow::before {
          content: '';
          display: block;
          width: 24px; height: 1px;
          background: #F5C800;
        }

        .kyc-h1 {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(36px, 5.5vw, 60px);
          font-weight: 400;
          line-height: 1.08;
          max-width: 720px;
          margin-bottom: 28px;
        }

        .kyc-h1 em { font-style: italic; color: #F5C800; }

        .kyc-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 36px;
        }

        .kyc-tag {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.08em;
          padding: 5px 13px;
          border-radius: 100px;
          border: 0.5px solid rgba(255,255,255,0.1);
          color: #888;
          background: #181818;
        }

        .kyc-tag.accent {
          border-color: rgba(245,200,0,0.3);
          color: #c9a300;
          background: rgba(245,200,0,0.05);
        }

        .kyc-exec {
          background: #111;
          border: 0.5px solid rgba(245,200,0,0.2);
          border-radius: 12px;
          padding: 28px 32px;
          max-width: 760px;
        }

        .kyc-exec p {
          font-size: 15px;
          line-height: 1.82;
          color: #ccc;
        }

        .kyc-exec p + p { margin-top: 12px; }

        .kyc-body {
          padding: 0 48px;
          max-width: 960px;
          margin: 0 auto;
        }

        .kyc-section { padding-top: 64px; }

        .kyc-section-label {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #444;
          margin-bottom: 8px;
        }

        .kyc-h2 {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: 30px;
          font-weight: 400;
          line-height: 1.2;
          margin-bottom: 20px;
        }

        .kyc-h2 em { font-style: italic; color: #F5C800; }

        .kyc-prose {
          font-size: 14px;
          line-height: 1.85;
          color: #999;
        }

        .kyc-prose + .kyc-prose { margin-top: 14px; }
        .kyc-prose strong { color: #EFEFEF; font-weight: 500; }

        .kyc-hr { width: 100%; height: 0.5px; background: rgba(255,255,255,0.07); margin-top: 64px; }

        .problem-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
          margin-top: 28px;
        }

        .problem-card {
          background: #111;
          border: 0.5px solid rgba(255,255,255,0.07);
          border-radius: 10px;
          padding: 20px;
        }

        .problem-card h3 {
          font-size: 13px;
          font-weight: 500;
          color: #EFEFEF;
          margin-bottom: 6px;
        }

        .problem-card p {
          font-size: 12px;
          line-height: 1.65;
          color: #777;
        }

        .flow-steps {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
          margin-top: 24px;
        }

        .flow-step {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          color: #666;
          padding: 6px 12px;
          border: 0.5px solid rgba(255,255,255,0.08);
          border-radius: 6px;
          background: #181818;
        }

        .flow-arrow { color: #444; font-size: 12px; }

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
          color: #F5C800;
          background: rgba(245,200,0,0.08);
          border: 0.5px solid rgba(245,200,0,0.25);
          border-radius: 5px;
          padding: 3px 8px;
        }

        .feature-header h3 {
          font-size: 13px;
          font-weight: 500;
          color: #EFEFEF;
        }

        .feature-body { padding: 22px 24px; background: #111; }

        .insight-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 16px;
        }

        .insight {
          background: #1a1a1a;
          border-radius: 8px;
          padding: 14px 16px;
          border-left: 2px solid #F5C800;
        }

        .insight .itag {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.14em;
          color: #c9a300;
          text-transform: uppercase;
          margin-bottom: 6px;
        }

        .insight p {
          font-size: 12px;
          line-height: 1.6;
          color: #777;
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

        .metric-card .mc-label {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #444;
          margin-bottom: 8px;
        }

        .metric-card .mc-kpi {
          font-size: 13px;
          font-weight: 500;
          color: #EFEFEF;
          margin-bottom: 5px;
        }

        .metric-card .mc-desc {
          font-size: 11px;
          line-height: 1.6;
          color: #777;
        }

        .conclusion {
          margin-top: 56px;
          padding: 40px;
          background: #111;
          border: 0.5px solid rgba(245,200,0,0.18);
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
          color: rgba(245,200,0,0.04);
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

        .conclusion p em { font-style: normal; color: #F5C800; }

        .conclusion-sub {
          margin-top: 16px;
          font-size: 13px;
          color: #777;
          line-height: 1.78;
          max-width: 640px;
        }

        .check-list { margin-top: 20px; display: flex; flex-direction: column; gap: 8px; }

        .check-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 13px;
          color: #888;
          line-height: 1.55;
        }

        .check-icon {
          width: 16px; height: 16px;
          border-radius: 50%;
          background: rgba(34,197,94,0.1);
          border: 0.5px solid rgba(34,197,94,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 1px;
        }

        @media (max-width: 700px) {
          .kyc-hero { padding: 40px 20px; }
          .kyc-body { padding: 0 20px; }
          .problem-grid, .metrics-grid { grid-template-columns: 1fr; }
          .insight-row { grid-template-columns: 1fr; }
          .flow-steps { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <div className="kyc-root">
        <div className="kyc-hero">
          <div className="kyc-eyebrow">Portfolio Case Study</div>
          <h1 className="kyc-h1">
            Designing for <em>Trust</em> Under Pressure:
            <br />A KYC Verification Flow
          </h1>
          <div className="kyc-tags">
            <span className="kyc-tag">Fintech · Mobile</span>
            <span className="kyc-tag">UX / Product Design</span>
            <span className="kyc-tag accent">Identity Verification · KYC</span>
            <span className="kyc-tag">10-Screen Flow</span>
            <span className="kyc-tag">Dark Mode · Swiss Aesthetic</span>
          </div>
          <div className="kyc-exec">
            <p>
              Redesigned a high-friction, multi-document identity verification flow for a mobile fintech app —
              reducing cognitive overload through a hub-and-spoke navigation model, progressive disclosure, and
              deliberate trust signalling.
            </p>
            <p>
              The result is a compliance-grade KYC experience that feels less like a government form and more
              like a premium product — converting anxious first-time users into verified customers at a
              meaningfully higher rate.
            </p>
          </div>
        </div>

        <div className="kyc-body">
          <AnimatedSection>
            <div className="kyc-section">
              <div className="kyc-section-label">01 — The Problem</div>
              <h2 className="kyc-h2">
                KYC Kills <em>Momentum</em>
              </h2>
              <p className="kyc-prose">
                Identity verification is the most trust-critical moment in a fintech onboarding flow — and
                traditionally, the most conversion-hostile. Users arrive with momentum from sign-up, then hit a
                wall: a long, undifferentiated sequence of document requests with no sense of progress, no
                clarity on what comes next, and no feedback when something goes wrong.
              </p>
              <p className="kyc-prose">
                The failure modes compound each other. <strong>Anxiety from document exposure</strong> (uploading
                a passport to an unfamiliar app) meets <strong>cognitive overload</strong> from a 10-step linear
                scroll. <strong>Poor capture guidance</strong> produces blurry, rejected photos — which generate
                support tickets, manual review queues, and user drop-off.
              </p>
              <div className="problem-grid">
                {[
                  {
                    title: "Abandonment at Friction Points",
                    text: "Users drop off mid-flow with no clear indication of how many steps remain or what they've already completed.",
                  },
                  {
                    title: "High Document Rejection Rate",
                    text: "Without pre-capture guidance, users submit blurry or poorly framed photos — driving up manual review volume and re-submission friction.",
                  },
                  {
                    title: "Trust Deficit at Sensitive Steps",
                    text: "Requesting a government ID or live selfie with no trust signals triggers user hesitation and refusal.",
                  },
                ].map((c) => (
                  <div className="problem-card" key={c.title}>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <div className="kyc-hr" />

          <AnimatedSection delay={100}>
            <div className="kyc-section">
              <div className="kyc-section-label">02 — Strategic Solution</div>
              <h2 className="kyc-h2">
                Progressive Disclosure + <em>Micro-Wins</em>
              </h2>
              <p className="kyc-prose">
                The core strategic insight is that{" "}
                <strong>the problem isn&apos;t the number of steps — it&apos;s the user&apos;s inability to see the
                shape of the task.</strong>{" "}
                A 10-screen flow that feels like 10 steps is overwhelming. A 10-screen flow that feels like 3
                discrete, completable tasks is achievable.
              </p>
              <p className="kyc-prose">
                The hub-and-spoke model restructures the flow around a central <strong>Verification Steps</strong>{" "}
                dashboard. Users always know where they are, what they&apos;ve done, and what remains. Each
                sub-task is a self-contained loop: enter, complete, return to hub with a visible checkmark. This
                activates <strong>completion bias</strong> — the psychological pull toward finishing a list once
                it&apos;s been started.
              </p>
              <div className="flow-steps">
                {FLOW.map((step, i) => (
                  <span key={step} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span className="flow-step">{step}</span>
                    {i < FLOW.length - 1 && <span className="flow-arrow">→</span>}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <div className="kyc-hr" />

          <AnimatedSection delay={100}>
            <div className="kyc-section">
              <div className="kyc-section-label">03 — Key Feature Deep-Dives</div>
              <h2 className="kyc-h2">
                Four Decisions That <em>Changed the Outcome</em>
              </h2>
              {FEATURES.map((f) => (
                <div className="feature-block" key={f.num}>
                  <div className="feature-header">
                    <span className="feature-num">{f.num}</span>
                    <h3>{f.title}</h3>
                  </div>
                  <div className="feature-body">
                    {f.body.map((p, i) => (
                      <p className="kyc-prose" key={`${f.num}-${i}`} style={i > 0 ? { marginTop: 12 } : {}}>
                        {p}
                      </p>
                    ))}
                    <div className="insight-row">
                      {f.insights.map((ins) => (
                        <div className="insight" key={ins.tag}>
                          <div className="itag">{ins.tag}</div>
                          <p>{ins.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <div className="kyc-hr" />

          <AnimatedSection delay={100}>
            <div className="kyc-section">
              <div className="kyc-section-label">04 — Success Metrics</div>
              <h2 className="kyc-h2">
                How We&apos;d <em>Measure</em> What Matters
              </h2>
              <p className="kyc-prose">Design decisions are hypotheses. These are the metrics that validate or refute them.</p>
              <div className="metrics-grid">
                {METRICS.map((m) => (
                  <div className="metric-card" key={m.kpi}>
                    <div className="mc-label">{m.label}</div>
                    <div className="mc-kpi">{m.kpi}</div>
                    <div className="mc-desc">{m.desc}</div>
                    <MetricBar fill={m.fill} color={m.color} />
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <div className="kyc-hr" />

          <AnimatedSection delay={100}>
            <div className="kyc-section">
              <div className="kyc-section-label">05 — Reflection</div>
              <h2 className="kyc-h2">
                The Hardest Constraint <em>Is the Most Important</em>
              </h2>
              <p className="kyc-prose">
                Compliance requirements are non-negotiable. A KYC flow cannot be &quot;delightful&quot; in the
                conventional sense — it cannot skip steps, offer shortcuts, or gamify what is ultimately a legal
                obligation. The design challenge is not to make the hard parts disappear, but to make the user
                feel <strong>accompanied</strong> through them.
              </p>
              <div className="check-list">
                {[
                  "Hub-and-spoke navigation solves cognitive overload without removing any compliance-required steps.",
                  "Progressive disclosure ensures instruction complexity is matched to user readiness at each stage.",
                  "The premium visual language (dark field, yellow accents, 3D biometric UI) earns trust before the copy has to.",
                  "Micro-win moments (checkmarks, success toasts) sustain motivation through a high-effort task.",
                ].map((item) => (
                  <div className="check-item" key={item}>
                    <div className="check-icon">
                      <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                        <path
                          d="M1 3l2 2 4-4"
                          stroke="#22c55e"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={150}>
            <div className="conclusion">
              <p>
                Regulatory compliance and <em>human-centred design</em> are not in opposition. The best KYC
                experience makes the user feel the process was designed for them — not at them.
              </p>
              <p className="conclusion-sub">
                The most compliant outcome is also the most converted outcome: a user who trusts the product
                enough to complete the process, correctly, on the first attempt.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </>
  )
}

