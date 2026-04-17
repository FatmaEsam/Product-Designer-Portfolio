import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FadeIn } from "@/components/fade-in"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="px-6 pt-32 pb-24 md:px-12 lg:px-20">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Bio */}
          <FadeIn>
            <div className="max-w-xl">
              <h1 className="mb-8 text-3xl font-semibold tracking-tight md:text-4xl">
                About Me
              </h1>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  I&apos;m Fatma Mourad, a Product Designer with a deep fascination for the 
                  intersection of finance and technology. After graduating with a degree 
                  in design, I spent two years immersed in the world of trading — first 
                  forex, then crypto — not as a designer, but as a participant trying to 
                  make sense of increasingly complex financial instruments.
                </p>
                <p>
                  That experience fundamentally shaped how I approach design. I know 
                  firsthand the anxiety of staring at charts that feel more like abstract 
                  art than actionable information. I understand the frustration of apps 
                  that assume you already know what you&apos;re doing. And I&apos;ve felt the relief 
                  when someone finally explains a concept in a way that actually makes sense.
                </p>
                <p>
                  Currently, I&apos;m diving deep into blockchain technology — not because it&apos;s 
                  trendy, but because I believe understanding the underlying systems makes 
                  me a better designer of the interfaces that sit on top of them. The best 
                  fintech design doesn&apos;t just look good; it translates complexity into clarity.
                </p>
                <p>
                  When I&apos;m not pushing pixels, you&apos;ll find me at the gym (my version of 
                  meditation), lost in music production, or hunting down the next immersive 
                  art experience. The Beyond Van Gogh exhibition last year? Absolutely 
                  transcendent — a reminder that good design moves people emotionally, 
                  not just functionally.
                </p>
              </div>

              <div className="mt-12 flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="font-mono text-sm text-muted-foreground">Based in Cairo, Egypt</span>
              </div>
            </div>
          </FadeIn>

          {/* Profile Image */}
          <FadeIn delay={150}>
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-card lg:aspect-[4/5]">
              <Image
                src="/images/profile.jpg"
                alt="Fatma Mourad"
                fill
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="px-6 pb-32 md:px-12 lg:px-20">
        <FadeIn>
          <h2 className="mb-8 text-xl font-semibold tracking-tight">Life Outside Work</h2>
        </FadeIn>
        
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <FadeIn delay={100}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-card">
              <Image
                src="/images/At The Gym.jpg"
                alt="At the gym"
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </FadeIn>
          <FadeIn delay={200}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-card">
              <Image
                src="/images/van Gogh.jpg"
                alt="Beyond Van Gogh experience"
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </FadeIn>
          <FadeIn delay={300}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-card">
              <Image
                src="/images/Co Space.jpg"
                alt="Creative workspace"
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </main>
  )
}
