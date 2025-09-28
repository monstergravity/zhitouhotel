import { Button } from "@/components/ui/button"
import Image from "next/image"

export function CreatorGetPaid() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container max-w-screen-2xl px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div className="space-y-8">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-4xl md:text-5xl font-bold">Get paid</h2>
              <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm">03</span>
            </div>
            <p className="text-lg text-muted-foreground mb-8">
              By adhering to strict timelines and minimizing revisions, you can efficiently{" "}
              <span className="bg-primary text-white px-2 py-1 rounded">monertize your talent</span> as a creator.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full">
              Get started - it's free ♥
            </Button>
          </div>

          {/* Right Side - Payment Illustration */}
          <div className="relative">
            <Image
              src="/images/creator-how-it-work-3.webp"
              alt="Get paid illustration"
              width={600}
              height={400}
              className="w-full rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
