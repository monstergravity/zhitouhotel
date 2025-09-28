"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Rocket } from "lucide-react"

export function HeroSection() {
  const [animatedText, setAnimatedText] = useState("")
  const targetText = "creators"

  useEffect(() => {
    let currentIndex = 0
    const interval = setInterval(() => {
      if (currentIndex <= targetText.length) {
        setAnimatedText(targetText.slice(0, currentIndex))
        currentIndex++
      } else {
        // Reset animation after a pause
        setTimeout(() => {
          currentIndex = 0
          setAnimatedText("")
        }, 2000)
      }
    }, 150)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary/20 to-accent/20 py-20 lg:py-32">
      <div className="container max-w-screen-2xl px-4">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-2xl font-medium text-primary">
            <Rocket className="h-4 w-4" />
            More than just the #1 Creator Marketing Platform
          </div>

          {/* Country Flags */}
          <div className="mb-8 flex justify-center items-center gap-2 text-4xl text-muted-foreground">
            <span>Available in:</span>
            <div className="flex gap-1">
              <span className="text-6xl">🇺🇸</span>
              <span className="text-6xl">🇬🇧</span>
              <span className="text-6xl">🇨🇦</span>
              <span className="text-6xl">🇩🇪</span>
              <span className="text-6xl">🇦🇺</span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            <span className="text-balance">
              Connect brands with{" "}
              <span className="inline-block bg-primary text-primary-foreground px-3 py-1 rounded-lg font-bold min-w-[200px] text-left">
                {animatedText}
                <span className="animate-pulse">|</span>
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mb-10 max-w-2xl text-2xl text-muted-foreground text-balance">
            Tap into an army of UGC creators and influencers to promote your products and services
          </p>

          {/* CTA Button */}
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-full font-semibold"
          >
            Get Started for FREE
          </Button>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
      </div>
    </section>
  )
}
