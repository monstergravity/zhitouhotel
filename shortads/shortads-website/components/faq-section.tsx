"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "What sets ShortAds apart from other services?",
      answer:
        "ShortAds offers AI-powered creator matching, comprehensive creator vetting, and end-to-end campaign management all in one platform.",
    },
    {
      question: "Who owns the content created through ShortAds?",
      answer:
        "You own all the content created through ShortAds campaigns. Creators grant you full usage rights for the content they produce.",
    },
    {
      question: "How quickly will I receive my content?",
      answer:
        "Most creators deliver content within 7-14 days of receiving your products, though timelines can vary based on campaign requirements.",
    },
    {
      question: "Do creators post content on their social media?",
      answer:
        "This depends on your campaign settings. You can choose whether creators post on their channels or provide content for your own use.",
    },
    {
      question: "Can ShortAds work for my agency?",
      answer:
        "Yes! ShortAds offers agency-specific features including white-label options and bulk campaign management tools.",
    },
    {
      question: "Can I communicate with creators?",
      answer:
        "Our platform includes built-in messaging tools to communicate directly with creators throughout your campaigns.",
    },
  ]

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container max-w-screen-2xl px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              <span className="gradient-text">Frequently asked</span> <span className="text-primary">questions</span>
            </h2>
            <p className="text-lg text-muted-foreground">Haven't found what you're looking for?</p>
            <p className="text-lg text-muted-foreground">
              Check our{" "}
              <Button variant="link" className="p-0 h-auto text-lg underline">
                help center
              </Button>{" "}
              — we're here to help.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-border rounded-lg overflow-hidden">
                <button
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className="font-medium text-foreground">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-muted-foreground transition-transform ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-4">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
