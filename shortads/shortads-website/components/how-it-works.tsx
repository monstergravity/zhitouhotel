"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

export function HowItWorks() {
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    {
      number: "1",
      title: "Create a campaign",
      description: "Add your brand, products and creative details and creators will start applying in minutes!",
      image: "/images/how-it-works-1.webp",
      alt: "Campaign creation interface showing product setup with different service tiers",
    },
    {
      number: "2",
      title: "Pick creators",
      description:
        "Creator will apply to your jobs, and you will be able to browse their profiles and choose the perfect fit for your brand.",
      image: "/images/how-it-works-2.webp",
      alt: "Creator selection interface with profiles and match percentages",
    },
    {
      number: "3",
      title: "Deliver your products",
      description: "Deliver the products to creators or have creators buy them from your shop and cover the costs.",
      image: "/images/how-it-works-3.webp",
      alt: "Product delivery options interface",
    },
    {
      number: "4",
      title: "Manage your content",
      description:
        "You can set up a budget for the campaign and choose the videos going viral and cooperate with the creator. We guarantee you an exciting experience.",
      image: "/images/how-it-works-4.webp",
      alt: "Content management and communication interface",
    },
    {
      number: "5",
      title: "Spark Ads",
      description: "Boost your best performing content and turn creator videos into powerful advertising campaigns.",
      image: "/images/how-it-works-5.webp",
      alt: "Content promotion and advertising interface",
    },
  ]

  const nextStep = () => {
    setCurrentStep((prev) => (prev + 1) % steps.length)
  }

  const prevStep = () => {
    setCurrentStep((prev) => (prev - 1 + steps.length) % steps.length)
  }

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container max-w-screen-2xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            <span className="gradient-text">How it works?</span>
          </h2>

          {/* Steps Overview */}
          <div className="flex flex-wrap justify-center gap-2 mb-12 text-lg text-muted-foreground">
            {steps.map((step, index) => (
              <span key={index} className="whitespace-nowrap">
                {step.number}. {step.title}
                {index < steps.length - 1 && <span className="mx-2">•</span>}
              </span>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl font-bold text-primary">{steps[currentStep].number}</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{steps[currentStep].title}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">{steps[currentStep].description}</p>
              </div>
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center gap-4 pt-6">
              <Button
                variant="outline"
                size="icon"
                onClick={prevStep}
                className="rounded-full w-12 h-12 bg-transparent"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <div className="flex gap-2">
                {steps.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentStep(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentStep ? "bg-primary" : "bg-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={nextStep}
                className="rounded-full w-12 h-12 bg-transparent"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <Image
              src={steps[currentStep].image || "/placeholder.svg"}
              alt={steps[currentStep].alt}
              width={600}
              height={400}
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground mb-6">Ready to get started?</p>
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-full px-8">
            Sign up now
          </Button>
        </div>
      </div>
    </section>
  )
}
