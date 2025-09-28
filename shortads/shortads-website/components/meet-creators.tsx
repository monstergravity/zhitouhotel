"use client"

import { useEffect, useRef } from "react"

export function MeetCreators() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  const videos = [
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/meet-creator-1-ssvx4kvlb1SfYm8RdxpU3VfpaiG5n9.webm",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/meet-creator-3-7QcpXeRQLJDfeWglGp82Xf2PWfUx7w.webm",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/meet-creator-5-RRWVDnU45NqfadTKPcXOQ3SPDxj3jP.webm",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/meet-creator-9-ktsYCKD4Nn01tG1Gr5JP90TkMFdtcZ.webm",
  ]

  const handleVideoMouseEnter = (index: number) => {
    const actualIndex = index % videos.length
    const video = videoRefs.current[actualIndex]
    if (video) {
      video.muted = false
    }
  }

  const handleVideoMouseLeave = (index: number) => {
    const actualIndex = index % videos.length
    const video = videoRefs.current[actualIndex]
    if (video) {
      video.muted = true
    }
  }

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    const scrollWidth = scrollContainer.scrollWidth
    const clientWidth = scrollContainer.clientWidth
    let scrollPosition = 0

    const scroll = () => {
      scrollPosition += 1
      if (scrollPosition >= scrollWidth - clientWidth) {
        scrollPosition = 0
      }
      scrollContainer.scrollLeft = scrollPosition
    }

    const interval = setInterval(scroll, 30)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container max-w-screen-2xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            <span className="gradient-text">Meet our creators</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Within minutes of posting your jobs, creators apply and you get to see their portfolios and choose the
            perfect match!
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div ref={scrollRef} className="flex gap-4 overflow-x-hidden scrollbar-hide" style={{ width: "fit-content" }}>
            {/* Duplicate videos for seamless loop */}
            {[...videos, ...videos, ...videos].map((video, index) => (
              <div
                key={index}
                className="flex-shrink-0 relative group cursor-pointer"
                onMouseEnter={() => handleVideoMouseEnter(index)}
                onMouseLeave={() => handleVideoMouseLeave(index)}
              >
                <video
                  ref={(el) => {
                    const actualIndex = index % videos.length
                    if (!videoRefs.current[actualIndex]) {
                      videoRefs.current[actualIndex] = el
                    }
                  }}
                  autoPlay
                  muted={true}
                  loop
                  playsInline
                  className="w-64 h-[360px] object-cover rounded-2xl"
                  style={{ aspectRatio: "9/16" }}
                >
                  <source src={video} type="video/webm" />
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
      </div>
    </section>
  )
}
