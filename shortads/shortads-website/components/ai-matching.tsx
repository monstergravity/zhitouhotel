"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"

export function AIMatching() {
  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container max-w-screen-2xl px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">
            Find your <span className="gradient-text">perfect</span> creators with our{" "}
            <span className="gradient-text">AI matching algorithm</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Sign up and let <span className="font-semibold text-foreground">ShortAds AI</span> recommend the creators
            tailored to your brand's needs.
          </p>
        </div>

        {/* Process Images */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="text-center">
            <div className="relative mb-4">
              <Image
                src="/images/create-1.webp"
                alt="Create campaign with product details"
                width={400}
                height={300}
                className="w-full h-auto rounded-2xl"
              />
            </div>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <span className="text-lg font-bold text-primary">1</span>
            </div>
            <h3 className="text-lg font-bold mb-2">Create a campaign</h3>
            <p className="text-sm text-muted-foreground">
              Start your campaign by entering <span className="font-semibold">product details</span> and{" "}
              <span className="font-semibold">setting creator</span> and{" "}
              <span className="font-semibold">content criteria.</span>
            </p>
          </div>

          <div className="text-center">
            <div className="relative mb-4">
              <Image
                src="/images/create-2.webp"
                alt="Analyze creators using AI"
                width={400}
                height={300}
                className="w-full h-auto rounded-2xl"
              />
            </div>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <span className="text-xl font-bold text-primary">2</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Analyze creators using AI</h3>
            <p className="text-sm text-muted-foreground">
              We <span className="font-semibold">scan creators' existing content</span> across platforms{" "}
              <span className="font-semibold">based on</span> what they actually{" "}
              <span className="font-semibold">talk about and show.</span>
            </p>
          </div>

          <div className="text-center">
            <div className="relative mb-4">
              <Image
                src="/images/create-3.webp"
                alt="Find your perfect creators"
                width={400}
                height={300}
                className="w-full h-auto rounded-2xl"
              />
            </div>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <span className="text-lg font-bold text-primary">3</span>
            </div>
            <h3 className="text-lg font-bold mb-2">Find your perfect creators</h3>
            <p className="text-sm text-muted-foreground">
              You're <span className="font-semibold">instantly connected</span> with creators whose{" "}
              <span className="font-semibold">content aligns with your product.</span>
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 text-lg px-8 py-6 rounded-full px-8">
            Sign up now
          </Button>
        </div>
      </div>
    </section>
  )
}
