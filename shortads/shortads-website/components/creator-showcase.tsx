"use client"

import { useEffect, useRef, useState } from "react"

export function CreatorShowcase() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isMuted, setIsMuted] = useState(true) // Start with videos muted by default
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  const categories = [
    "Affiliates",
    "TikTok Creators",
    "Instagram Influencers",
    "Amazon Influencers",
    "YouTube Influencers",
    "Social Media Managers",
    "AI Creators",
    "UGC Creators",
    "TikTok Videos",
    "UGC Content",
    "TikTok Shop Affiliates",
    "Amazon Shopping",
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
                onMouseEnter={() => handleVideoMouseEnter(index)} // Add hover sound control
                onMouseLeave={() => handleVideoMouseLeave(index)} // Add hover sound control
              >
                <video
                  ref={(el) => (videoRefs.current[index] = el)}
                  autoPlay
                  muted={true} // Always start muted, controlled by hover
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
