import Image from "next/image"
import { MessageCircle, Filter, Store, Zap, Shield, Heart, FileText, Users, Star, Headphones } from "lucide-react"

export function WhySection() {
  const features = [
    { icon: MessageCircle, title: "Creator Chats", color: "text-primary" },
    { icon: Filter, title: "Creator filters", color: "text-primary" },
    { icon: Store, title: "Creator Marketplace", color: "text-primary" },
    { icon: FileText, title: "Creator portfolios", color: "text-primary" },
    { icon: Zap, title: "Fast & Easy", color: "text-primary" },
    { icon: Headphones, title: "Live support", color: "text-primary" },
    { icon: Shield, title: "Secure", color: "text-primary" },
    { icon: Star, title: "Quality Assurance", color: "text-primary" },
    { icon: Heart, title: "Content is yours", color: "text-primary" },
    { icon: Users, title: "Certified creators", color: "text-primary" },
    { icon: FileText, title: "Any type of content", color: "text-primary" },
    { icon: Zap, title: "Autopilot campaigns", color: "text-primary" },
    { icon: Users, title: "Creator levels", color: "text-primary" },
  ]

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container max-w-screen-2xl px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              <span className="gradient-text">Why else?</span>
            </h2>

            <p className="text-2xl text-muted-foreground mb-8">
              Many opportunities for convenient work with creators and 100% results
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <feature.icon className={`w-4 h-4 ${feature.color}`} />
                  </div>
                  <span className="text-xl font-medium text-foreground">{feature.title}</span>
                </div>
              ))}
            </div>

            {/* Certification Badge */}
            <div className="mt-8 p-4 bg-primary/10 rounded-lg">
              <p className="text-xl text-primary font-medium">
                Work with creators who've passed our certifications for quality and expertise.
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <Image
              src="/images/why-else.webp"
              alt="Creator holding pink device with product showcase"
              width={480}
              height={480}
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
