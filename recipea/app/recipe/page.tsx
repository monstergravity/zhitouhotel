import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Heart, Bookmark, Share2, Printer } from "lucide-react"

export default function RecipePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <Link href="#" className="hover:text-gray-700">
            Recipe
          </Link>
          <span className="mx-2">›</span>
          <Link href="#" className="hover:text-gray-700">
            Meat Dishes
          </Link>
          <span className="mx-2">›</span>
          <span className="text-gray-700">Seb's Childhood Swedish Meatballs</span>
        </div>

        {/* Recipe Hero Image */}
        <div className="mb-8">
          <Image
            src="/swedish-meatballs-large.png"
            alt="Seb's Childhood Swedish Meatballs"
            width={1200}
            height={800}
            className="w-full h-auto rounded-lg"
          />
        </div>

        {/* Recipe Title and Rating */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Seb's Childhood Swedish Meatballs</h1>
          <div className="flex items-center mb-4">
            <div className="flex">
              {[1, 2, 3, 4].map((star) => (
                <svg key={star} className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
              <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  fillOpacity="0.5"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  fill="currentColor"
                  clipPath="inset(0 50% 0 0)"
                />
              </svg>
            </div>
            <span className="ml-2 text-sm text-gray-600">Based on 47 ratings</span>
          </div>
        </div>

        {/* Recipe Actions */}
        <div className="flex items-center space-x-6 mb-12">
          <button className="flex items-center justify-center">
            <Heart className="h-6 w-6 mr-2" />
          </button>
          <button className="flex items-center justify-center">
            <Bookmark className="h-6 w-6 mr-2" />
          </button>
          <button className="flex items-center justify-center">
            <Share2 className="h-6 w-6 mr-2" />
          </button>
          <button className="flex items-center justify-center">
            <Printer className="h-6 w-6 mr-2" />
          </button>
        </div>

        {/* Recipe Content - Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Left Column - Ingredients */}
          <div className="md:col-span-1">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-xl font-bold mb-4">Ingredients</h2>
              <div className="mb-4">
                <p className="text-sm text-gray-500 mb-2">Servings</p>
                <div className="flex items-center">
                  <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center">
                    -
                  </button>
                  <span className="mx-4 font-medium">4</span>
                  <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center">
                    +
                  </button>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-4">
                <h3 className="font-medium mb-2">For the meatballs</h3>
                <ul className="space-y-2">
                  <li className="flex justify-between">
                    <span>Ground beef</span>
                    <span className="font-medium">500 g</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Ground pork</span>
                    <span className="font-medium">250 g</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Onion</span>
                    <span className="font-medium">1</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Garlic cloves</span>
                    <span className="font-medium">2</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Breadcrumbs</span>
                    <span className="font-medium">50 g</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Milk</span>
                    <span className="font-medium">100 ml</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Egg</span>
                    <span className="font-medium">1</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Allspice (ground)</span>
                    <span className="font-medium">½ tsp</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Nutmeg (ground)</span>
                    <span className="font-medium">¼ tsp</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Salt</span>
                    <span className="font-medium">1 tsp</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Black pepper</span>
                    <span className="font-medium">½ tsp</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Butter</span>
                    <span className="font-medium">2 tbsp</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Vegetable oil</span>
                    <span className="font-medium">1 tbsp</span>
                  </li>
                </ul>
              </div>
              <div className="border-t border-gray-200 pt-4 mt-4">
                <h3 className="font-medium mb-2">For the sauce</h3>
                <ul className="space-y-2">
                  <li className="flex justify-between">
                    <span>Butter</span>
                    <span className="font-medium">2 tbsp</span>
                  </li>
                  <li className="flex justify-between">
                    <span>All-purpose flour</span>
                    <span className="font-medium">2 tbsp</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Beef broth</span>
                    <span className="font-medium">500 ml</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Heavy cream</span>
                    <span className="font-medium">100 ml</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Soy sauce</span>
                    <span className="font-medium">1 tbsp</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Dijon mustard</span>
                    <span className="font-medium">1 tsp</span>
                  </li>
                </ul>
              </div>
              <div className="border-t border-gray-200 pt-4 mt-4">
                <h3 className="font-medium mb-2">For serving</h3>
                <ul className="space-y-2">
                  <li className="flex justify-between">
                    <span>Mashed potatoes</span>
                    <span className="font-medium">to taste</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Lingonberry jam</span>
                    <span className="font-medium">to taste</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Fresh parsley</span>
                    <span className="font-medium">for garnish</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6">
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                  Add all to shopping list
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column - Instructions */}
          <div className="md:col-span-2">
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4">Preparation</h2>
              <div className="space-y-6">
                <div className="flex">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-medium">
                      1
                    </div>
                  </div>
                  <div>
                    <p>
                      Finely dice the onion and mince the garlic. In a small bowl, soak the breadcrumbs in milk for
                      about 5 minutes.
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-medium">
                      2
                    </div>
                  </div>
                  <div>
                    <p>
                      In a large bowl, combine the ground beef, ground pork, soaked breadcrumbs, egg, diced onion,
                      minced garlic, allspice, nutmeg, salt, and pepper. Mix well but don't overwork the meat.
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-medium">
                      3
                    </div>
                  </div>
                  <div>
                    <p>With wet hands, form the mixture into small, golf ball-sized meatballs.</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-medium">
                      4
                    </div>
                  </div>
                  <div>
                    <p>
                      Heat butter and oil in a large skillet over medium-high heat. Add the meatballs in batches and
                      brown on all sides, about 5-7 minutes. Transfer to a plate and set aside.
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-medium">
                      5
                    </div>
                  </div>
                  <div>
                    <p>
                      For the sauce, melt butter in the same skillet. Add flour and whisk for about 1-2 minutes until
                      golden brown.
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-medium">
                      6
                    </div>
                  </div>
                  <div>
                    <p>
                      Gradually whisk in beef broth, making sure there are no lumps. Bring to a simmer and cook until
                      slightly thickened, about 3-4 minutes.
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-medium">
                      7
                    </div>
                  </div>
                  <div>
                    <p>Stir in heavy cream, soy sauce, and Dijon mustard. Season with salt and pepper to taste.</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-medium">
                      8
                    </div>
                  </div>
                  <div>
                    <p>
                      Return the meatballs to the skillet and simmer gently for about 10 minutes, or until cooked
                      through.
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-medium">
                      9
                    </div>
                  </div>
                  <div>
                    <p>
                      Serve the meatballs and sauce over mashed potatoes with lingonberry jam on the side. Garnish with
                      fresh parsley.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* More Recipes Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">More delicious ideas for you</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Recipe Card 1 */}
            <div className="rounded-lg overflow-hidden border border-gray-100">
              <div className="relative">
                <Image
                  src="/meatballs-tomato.png"
                  alt="Meatballs in tomato sauce"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-white text-xs font-medium px-2 py-1 rounded-full">25 min</span>
                  <span className="bg-white text-xs font-medium px-2 py-1 rounded-full">Main</span>
                </div>
                <button className="absolute bottom-4 right-4 bg-white p-1.5 rounded-full">
                  <Heart className="h-4 w-4" />
                </button>
                <span className="absolute bottom-4 right-12 bg-white px-2 py-0.5 rounded-full text-xs">124</span>
              </div>
              <div className="p-4">
                <h3 className="font-medium mb-2">Italian meatballs in tomato sauce</h3>
                <div className="flex items-center gap-2">
                  <Image
                    src="/placeholder.svg?height=30&width=30"
                    alt="Chef Avatar"
                    width={30}
                    height={30}
                    className="rounded-full"
                  />
                  <span className="text-sm text-gray-600">Marco Hartz</span>
                </div>
              </div>
            </div>

            {/* Recipe Card 2 */}
            <div className="rounded-lg overflow-hidden border border-gray-100">
              <div className="relative">
                <Image
                  src="/beef-stew.png"
                  alt="Classic beef stew"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-white text-xs font-medium px-2 py-1 rounded-full">45 min</span>
                  <span className="bg-white text-xs font-medium px-2 py-1 rounded-full">Main</span>
                </div>
                <button className="absolute bottom-4 right-4 bg-white p-1.5 rounded-full">
                  <Heart className="h-4 w-4" />
                </button>
                <span className="absolute bottom-4 right-12 bg-white px-2 py-0.5 rounded-full text-xs">87</span>
              </div>
              <div className="p-4">
                <h3 className="font-medium mb-2">Classic beef stew with root vegetables</h3>
                <div className="flex items-center gap-2">
                  <Image
                    src="/placeholder.svg?height=30&width=30"
                    alt="Chef Avatar"
                    width={30}
                    height={30}
                    className="rounded-full"
                  />
                  <span className="text-sm text-gray-600">Sebastian Graus</span>
                </div>
              </div>
            </div>

            {/* Recipe Card 3 */}
            <div className="rounded-lg overflow-hidden border border-gray-100">
              <div className="relative">
                <Image
                  src="/mashed-potatoes.png"
                  alt="Creamy mashed potatoes"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-white text-xs font-medium px-2 py-1 rounded-full">20 min</span>
                  <span className="bg-white text-xs font-medium px-2 py-1 rounded-full">Side</span>
                </div>
                <button className="absolute bottom-4 right-4 bg-white p-1.5 rounded-full">
                  <Heart className="h-4 w-4" />
                </button>
                <span className="absolute bottom-4 right-12 bg-white px-2 py-0.5 rounded-full text-xs">156</span>
              </div>
              <div className="p-4">
                <h3 className="font-medium mb-2">Creamy mashed potatoes with herbs</h3>
                <div className="flex items-center gap-2">
                  <Image
                    src="/placeholder.svg?height=30&width=30"
                    alt="Chef Avatar"
                    width={30}
                    height={30}
                    className="rounded-full"
                  />
                  <span className="text-sm text-gray-600">Lisa Meyer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

