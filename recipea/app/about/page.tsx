import Image from "next/image"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-[#ffde59] py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Cooking is delicious.</h1>
              <p className="text-lg md:text-xl">
                We believe that cooking is a key to a happier and healthier life for people, communities and the planet.
                That's why we're on a mission to empower homecooks everywhere to cook more.
              </p>
            </div>
            <div className="order-1 md:order-2 flex justify-center">
              <Image
                src="/about-us-banner.png.webp?height=400&width=600"
                alt="Recipea cooking banner"
                width={800}
                height={600}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Our Mission Section */}
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <Image
                src="/about-us-illustration-mission.svg"
                alt="Our Mission Illustration"
                width={400}
                height={400}
                className="max-w-full h-auto"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg mb-4">
                We want to build a world full of confident home cooks. We believe that cooking is a key to a happier and
                healthier life for people, communities and the planet.
              </p>
              <p className="text-lg mb-4">
                That's why we're on a mission to empower homecooks everywhere to cook more. We do this by providing
                inspiring content, innovative tools and a supportive community that makes cooking accessible and
                enjoyable for everyone.
              </p>
              <p className="text-lg">
                Whether you're a beginner or an experienced cook, we're here to help you discover the joy of cooking,
                one recipe at a time.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* What We Believe Section */}
      <div className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl font-bold mb-6">What We Believe</h2>
              <p className="text-lg mb-4">
                We believe that cooking should be accessible to everyone. No matter your skill level, background, or
                available time – everyone can cook delicious meals at home.
              </p>
              <p className="text-lg mb-4">
                We believe in the power of community. When home cooks share their knowledge, experiences, and passion,
                we all become better in the kitchen.
              </p>
              <p className="text-lg">
                We believe that cooking at home is one of the most impactful ways to improve your health, reduce
                environmental impact, and bring joy to yourself and those around you.
              </p>
            </div>
            <div className="order-1 md:order-2 flex justify-center">
              <Image
                src="/about-us-illustration-believe.svg"
                alt="What We Believe Illustration"
                width={400}
                height={400}
                className="max-w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Our Promise Section */}
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <Image
                src="/about-us-illustration-promise.svg"
                alt="Our Promise Illustration"
                width={400}
                height={400}
                className="max-w-full h-auto"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Promise</h2>
              <p className="text-lg mb-4">
                We promise to provide recipes that work. Every recipe is thoroughly tested by our team to ensure
                reliability and delicious results.
              </p>
              <p className="text-lg mb-4">
                We promise to make cooking approachable. Our step-by-step instructions, videos, and tips are designed to
                build your confidence in the kitchen.
              </p>
              <p className="text-lg">
                We promise to be your trusted companion in the kitchen. From meal planning to shopping lists to cooking
                techniques, we're here to support your entire cooking journey.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Story</h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg mb-6">
              Recipea was founded in 2025 in Shanghai, China with a simple idea: to create a cooking platform that makes
              it easy for anyone to cook, regardless of their experience level.
            </p>
            <p className="text-lg mb-6">
              What started as a small team with big dreams has grown into a global community of passionate home cooks.
              Today, millions of people around the world use Kitchen Stories to discover recipes, learn techniques, and
              share their love of cooking.
            </p>
            <p className="text-lg mb-6">
              In 2017, we joined the AJNS New Media GmbH family, which has allowed us to expand our reach and impact
              while staying true to our core mission of empowering home cooks everywhere.
            </p>
            <p className="text-lg">
              As we continue to grow, we remain committed to innovation, quality, and community – the values that have
              guided us from the beginning.
            </p>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Meet Our Team</h2>
          <p className="text-lg text-center max-w-3xl mx-auto mb-16">
            We're a diverse team of food lovers, tech enthusiasts, and creative minds working together to make cooking
            more accessible and enjoyable for everyone.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Team members would go here */}
            <div className="text-center">
              <div className="bg-gray-200 w-48 h-48 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-bold">Verena Hubertz</h3>
              <p className="text-gray-600">Co-Founder</p>
            </div>
            <div className="text-center">
              <div className="bg-gray-200 w-48 h-48 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-bold">Mengting Gao</h3>
              <p className="text-gray-600">Co-Founder</p>
            </div>
            <div className="text-center">
              <div className="bg-gray-200 w-48 h-48 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-bold">Alexander Bauer</h3>
              <p className="text-gray-600">Managing Director</p>
            </div>
          </div>
        </div>
      </div>

      {/* Join Us Section */}
      <div className="py-16 md:py-24 bg-[#ffde59]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Join Our Mission</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Whether you're looking to improve your cooking skills, share your recipes, or join our team, there are many
            ways to be part of the Kitchen Stories community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/recipes"
              className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full font-medium"
            >
              Explore Recipes
            </Link>
            <Link href="#" className="bg-white hover:bg-gray-100 text-green-700 px-6 py-3 rounded-full font-medium">
              Download Our App
            </Link>
            <Link href="#" className="bg-white hover:bg-gray-100 text-green-700 px-6 py-3 rounded-full font-medium">
              Career Opportunities
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

