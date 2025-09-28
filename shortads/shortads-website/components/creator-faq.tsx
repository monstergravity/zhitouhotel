"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export function CreatorFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "What do I need to become a Creator?",
      answer:
        "You need to be 18+ years old, have a social media presence, and be able to create authentic content. No minimum follower count required!",
    },
    {
      question: "How do I get paid?",
      answer: "We pay creators via PayPal within 7-14 days after content approval. Payments are fast and secure.",
    },
    {
      question: "How will I get the product?",
      answer:
        "Products are shipped directly to your address once you're selected for a campaign. Shipping is completely free.",
    },
    {
      question: "Do I need to post videos on my social media?",
      answer:
        "It depends on the campaign requirements. Some campaigns require posting, while others just need content creation for the brand's use.",
    },
    {
      question: "How much can I earn?",
      answer:
        "Earnings vary by campaign type: $15+ per image, $60+ per video, and $100+ per social media post. Top creators earn thousands monthly.",
    },
    {
      question: "Do I need special equipment to film a video?",
      answer:
        "No special equipment needed! Most campaigns can be completed with just your smartphone. Good lighting and clear audio are helpful but not required.",
    },
  ]

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container max-w-screen-2xl px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently asked questions</h2>
          <p className="text-lg text-muted-foreground">
            Haven't found what you're looking for? <br />
            Check our <span className="underline cursor-pointer">help center</span> — we're here to help.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-2xl border shadow-sm overflow-hidden">
              <button
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-lg font-medium">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${openIndex === index ? "rotate-180" : ""}`} />
              </button>
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
