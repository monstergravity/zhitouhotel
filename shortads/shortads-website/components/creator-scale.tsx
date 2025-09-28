import { Button } from "@/components/ui/button"
import Image from "next/image"

export function CreatorScale() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container max-w-screen-2xl px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Creative Visual */}
          <div className="relative">
            <Image
              src="/images/creator-banner-1.webp"
              alt="Scale your content creation career"
              width={600}
              height={400}
              className="w-full rounded-2xl"
            />
          </div>

          {/* Right Side - Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">Scale up your creativity career with ShortAds</h2>
            <p className="text-lg text-muted-foreground">
              Pitch your creative content and watch yourself become the{" "}
              <span className="bg-primary text-white px-2 py-1 rounded">ambassador</span> of popular brands.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full">
              Get started - it's free ♥
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
