import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProjectCard } from "@/components/project-card"
import { ArchiveItem } from "@/components/archive-item"
import { FadeIn } from "@/components/fade-in"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="flex min-h-screen flex-col justify-center px-6 pt-24 md:px-12 lg:px-20">
        <FadeIn>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl xl:text-7xl">
            Turning Complex Financial Data into Clear, Confident Decisions
          </h1>
        </FadeIn>
      </section>

      {/* Projects Section */}
      <section className="space-y-24 pb-32">
        <FadeIn delay={100}>
          <ProjectCard
            title="Contextual Spending Insights"
            date="Mar 2026"
            imageSrc="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ORB.gif-S3rabY1PaXpZ2i5b0NDYuDz5Lp5EWt.jpeg"
            href="/case-study/contextual-spending"
            isVideo={true}
          />
        </FadeIn>

        <FadeIn delay={100}>
          <ProjectCard
            title="KYC Onboarding"
            date="Feb 2026"
            imageSrc="/images/verification hub.png"
            href="/case-study/kyc-onboarding"
          />
        </FadeIn>
      </section>

      {/* Archive Section */}
      <section className="px-6 pb-32 md:px-12 lg:px-20">
        <FadeIn>
          <h2 className="mb-12 text-2xl font-semibold tracking-tight">Archive</h2>
        </FadeIn>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <FadeIn delay={100}>
            <ArchiveItem
              title="Garlic - Digital Solution"
              imageSrc="/images/garlic-img.png"
              href="https://www.behance.net/gallery/241739493/Designing-Garlic-Website-App-Case-Study"
            />
          </FadeIn>
          <FadeIn delay={200}>
            <ArchiveItem
              title="Neuroscience"
              imageSrc="/images/educational-learning-platform-img.jpg"
              href="https://www.behance.net/gallery/175196361/Ui-Design"
            />
          </FadeIn>
          <FadeIn delay={300}>
            <ArchiveItem
              title="Doctor At Home"
              imageSrc="/images/dah-img.jpg"
              href="https://www.behance.net/gallery/172704195/App_DAH"
            />
          </FadeIn>
        </div>
      </section>

      <Footer />
    </main>
  )
}
