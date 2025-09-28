"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"

export function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  const clientVideos = ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/client%201-g94vE4lLj4olCXzMtwx7O8GkzqwFO0.webm", "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/client%202-2ylO7wYIcvp211aqYt8pROAoovTsZE.webm", "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/client%203-aBHmXX5sDhYod3ZhzJXXBFtNh8OHZ7.webm"]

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
        scrollContainer.scrollBy({ left: 320, behavior: "smooth" })
      }
    }

    const interval = setInterval(scroll, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container max-w-screen-2xl px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">What our brands say about us</h2>

            <div className="mb-8">
              <p className="text-lg text-muted-foreground mb-4">
                <span className="text-primary font-semibold">Hey, guys. My name is Abby,</span>
                <span className="text-primary font-semibold"> and this is Gabrielle,</span> and we are a part of the
                social team here at Physician's Choice. We just want to take some time to talk about the platform
                ShortAds and what it has done for just our overall
              </p>
            </div>

            <Button className="bg-foreground text-background hover:bg-foreground/90 text-lg px-8 py-6 rounded-full px-8">
              Book a Demo
            </Button>
          </div>

          <div className="relative">
            <div
              ref={scrollRef}
              className="flex gap-4 overflow-x-auto scrollbar-hide pb-4"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {clientVideos.map((video, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-80 h-114 relative group cursor-pointer"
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
        </div>
      </div>
    </section>
  )
}
