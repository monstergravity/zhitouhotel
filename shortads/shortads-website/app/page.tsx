import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CreatorShowcase } from "@/components/creator-showcase"
import { WhySection } from "@/components/why-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { HowItWorks } from "@/components/how-it-works"
import { MeetCreators } from "@/components/meet-creators"
import { AIMatching } from "@/components/ai-matching"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer" // Import the new footer component

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <CreatorShowcase />
        <WhySection />
        <TestimonialsSection />
        <HowItWorks />
        <MeetCreators />
        <AIMatching />
        <FAQSection />
      </main>
      <Footer /> {/* Add the footer component */}
    </div>
  )
}
