"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"

export function CreatorHero() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const [animatedText, setAnimatedText] = useState("")
  const targetText = "Monertize"

  const categories = [
    "Shoppable",
    "Social Media Blasts",
    "Spark Ads",
    "Instagram Reels",
    "YouTube Shorts",
    "B-Rolls",
    "Product Launches",
    "TikTok Shop Affiliates",
    "TikTok Creators",
    "Instagram Influencers",
    "Amazon Influencers",
    "YouTube Influencers",
    "Social Media Managers",
    "AI Creators",
  ]

  const brands = [
    "Mary Ruth's",
    "LELO",
    "DRMTLGY",
    "KOS",
    "BEAUTY",
    "GARNER'S GARDEN",
    "art naturals",
    "Physician's Choice",
    "SPORTS RESEARCH",
    "Natural",
    "Zesty Paws",
    "mother's promise",
    "BACK BAY",
    "Moringa",
    "NUTRA CHAMPS",
    "GRAVITIQ",
  ]

  const creatorVideos = [
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-7vuOb91xm0aiiBQ9HYauGBzOnEZGTI.webm",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-aIOvGvFVP3jdP56K6mXZP91jtWrfXG.webm",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/10-DpHQtqS3lFxELNsSGkSyqOLJekmQqC.webm",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/11-A3bbRjfUwQcZFRgJSKrASYGIPNYkuq.webm",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/12-bHhqzjcOj1dt1p5ndnNdZDu97ueOJU.webm",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/13-C1ZOA8GikJbA9lgqFqf7RHzTAjawUi.webm",
  ]

  const handleVideoMouseEnter = (index: number) => {
    const video = videoRefs.current[index]
    if (video) {
      video.muted = false
    }
  }

  const handleVideoMouseLeave = (index: number) => {
    const video = videoRefs.current[index]
    if (video) {
      video.muted = true
    }
  }

  // Letter-by-letter animation for "Monetise"
  useEffect(() => {
    let currentIndex = 0
    const interval = setInterval(() => {
      if (currentIndex <= targetText.length) {
        setAnimatedText(targetText.slice(0, currentIndex))
        currentIndex++
      } else {
        // Reset and loop
        currentIndex = 0
        setAnimatedText("")
      }
    }, 200)

    return () => clearInterval(interval)
  }, [])

  // Auto-scroll for videos
  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    const scroll = () => {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainer
      const maxScroll = scrollWidth - clientWidth

      if (scrollLeft >= maxScroll) {
        scrollContainer.scrollTo({ left: 0, behavior: "smooth" })
      } else {
        scrollContainer.scrollBy({ left: 300, behavior: "smooth" })
      }
    }

    const interval = setInterval(scroll, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container max-w-screen-2xl px-4">
        {/* Hero Text */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <br />
            <span className="bg-primary text-primary-foreground px-3 py-1 rounded-lg font-bold">
              {animatedText}
              <span className="animate-pulse">|</span>
            </span>
            <span className="text-foreground"> your talent.</span>
          </h1>
          <p className="text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Earn for shooting authentic images and videos for brands looking for real people
          </p>
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-full font-semibold">
            Get started - it's free ♥
          </Button>
        </div>

        {/* Video Grid */}
        <div className="mb-16 overflow-hidden relative">
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {creatorVideos.map((video, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-64 h-114 relative group cursor-pointer"
                onMouseEnter={() => handleVideoMouseEnter(index)}
                onMouseLeave={() => handleVideoMouseLeave(index)}
              >
                <video
                  ref={(el) => (videoRefs.current[index] = el)}
                  autoPlay
                  muted={true}
                  loop
                  playsInline
                  className="w-full h-full object-cover rounded-2xl"
                >
                  <source src={video} type="video/webm" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors rounded-2xl flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                    Hover for sound
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="mb-16 flex flex-wrap justify-center gap-4 text-2xl text-muted-foreground">
          {categories.map((category, index) => (
            <span key={index} className="whitespace-nowrap">
              {category}
            </span>
          ))}
        </div>

        {/* Brand Logos */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center opacity-60">
          {brands.map((brand, index) => (
            <div key={index} className="flex items-center justify-center h-12">
              <span className="text-sm font-medium text-muted-foreground text-center">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
