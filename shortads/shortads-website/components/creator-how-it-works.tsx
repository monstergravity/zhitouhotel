"use client"

import { useRef } from "react"
import Image from "next/image"

export function CreatorHowItWorks() {
  const videoRef = useRef<HTMLVideoElement>(null)

  const handleVideoMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.muted = false
    }
  }

  const handleVideoMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.muted = true
    }
  }

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container max-w-screen-2xl px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">How it works?</h2>
          <p className="text-xl text-muted-foreground">Book your first job in minutes</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Pick a job */}
          <div className="space-y-8">
            <div className="bg-blue-500 text-white p-8 rounded-3xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">Pick a job</h3>
                <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm">01</span>
              </div>
              <p className="text-blue-100 mb-6">
                Choose brands and products that really <span className="bg-primary px-2 py-1 rounded">fit</span> with
                your personality and preferences!
              </p>
              <div className="relative">
                <Image
                  src="/images/creator-how-it-work-2.webp"
                  alt="Pick a job interface"
                  width={400}
                  height={300}
                  className="w-full rounded-2xl"
                />
              </div>
            </div>
          </div>

          {/* Right Side - Create content */}
          <div className="space-y-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-3xl font-bold">Create content</h3>
              <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm">02</span>
            </div>
            <p className="text-muted-foreground text-lg mb-8">
              Show off your <span className="bg-primary text-white px-2 py-1 rounded">creativity</span> while creating
              content. And, if you're feeling ambitious (and want more cash), go ahead with extra photos or videos for
              higher potential earnings!
            </p>
            <div
              className="relative group cursor-pointer flex justify-center"
              onMouseEnter={handleVideoMouseEnter}
              onMouseLeave={handleVideoMouseLeave}
            >
              <video ref={videoRef} autoPlay muted={true} loop playsInline className="w-full max-w-[400px] rounded-2xl">
                <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/video-xkLrlzyO1tZJ5ZHqH9lg5cwob5SZcd.webm" type="video/webm" />
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 group-hover:bg-black/10 transition-colors rounded-2xl flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                  Hover for sound
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
