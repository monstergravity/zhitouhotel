import { Header } from "@/components/header"
import { CreatorHero } from "@/components/creator-hero"
import { CreatorEarnings } from "@/components/creator-earnings"
import { CreatorHowItWorks } from "@/components/creator-how-it-works"
import { CreatorGetPaid } from "@/components/creator-get-paid"
import { CreatorScale } from "@/components/creator-scale"
import { CreatorFAQ } from "@/components/creator-faq"
import { Footer } from "@/components/footer"

export default function CreatorPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header isCreatorPage={true} />
      <CreatorHero />
      <CreatorEarnings />
      <CreatorHowItWorks />
      <CreatorGetPaid />
      <CreatorScale />
      <CreatorFAQ />
      <Footer />
    </main>
  )
}
