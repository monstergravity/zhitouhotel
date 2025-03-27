import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Heart, Bookmark, Share2, Printer } from "lucide-react"
import { getRecipeById } from "@/lib/recipes"
import { notFound } from "next/navigation"

interface RecipePageProps {
  params: {
    id: string
  }
}

export default function RecipePage({ params }: RecipePageProps) {
  const recipe = getRecipeById(params.id)

  if (!recipe) {
    notFound()
  }

  // Related recipes - would typically be based on category or tags
  const relatedRecipes = getRecipeById("related", 3)

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <Link href="/recipes" className="hover:text-gray-700">
            Recipe
          </Link>
          <span className="mx-2">›</span>
          <Link href={`/recipes/category/${recipe.category.toLowerCase()}`} className="hover:text-gray-700">
            {recipe.category}
          </Link>
          <span className="mx-2">›</span>
          <span className="text-gray-700">{recipe.title}</span>
        </div>

        {/* Recipe Hero Image */}
        <div className="mb-8">
          <Image
            src={recipe.image || "/placeholder.svg"}
            alt={recipe.title}
            width={1200}
            height={800}
            className="w-full h-auto rounded-lg"
          />
        </div>

        {/* Recipe Title and Rating */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">{recipe.title}</h1>
          <div className="flex items-center mb-4">
            <div className="flex">
              {Array.from({ length: Math.floor(recipe.rating) }).map((_, i) => (
                <svg key={i} className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
              {recipe.rating % 1 > 0 && (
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
              )}
              {Array.from({ length: 5 - Math.ceil(recipe.rating) }).map((_, i) => (
                <svg
                  key={i + Math.ceil(recipe.rating)}
                  className="w-6 h-6 text-gray-300"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <span className="ml-2 text-sm text-gray-600">Based on {recipe.ratingCount} ratings</span>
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
                  <span className="mx-4 font-medium">{recipe.servings}</span>
                  <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center">
                    +
                  </button>
                </div>
              </div>

              {recipe.ingredientSections.map((section, sectionIndex) => (
                <div key={sectionIndex} className={sectionIndex > 0 ? "border-t border-gray-200 pt-4 mt-4" : ""}>
                  <h3 className="font-medium mb-2">{section.title}</h3>
                  <ul className="space-y-2">
                    {section.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex justify-between">
                        <span>{item.name}</span>
                        <span className="font-medium">{item.amount}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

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
                {recipe.instructions.map((instruction, index) => (
                  <div key={index} className="flex">
                    <div className="flex-shrink-0 mr-4">
                      <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-medium">
                        {index + 1}
                      </div>
                    </div>
                    <div>
                      <p>{instruction}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* More Recipes Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">More delicious ideas for you</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedRecipes.map((relatedRecipe) => (
              <div key={relatedRecipe.id} className="rounded-lg overflow-hidden border border-gray-100">
                <div className="relative">
                  <Image
                    src={relatedRecipe.image || "/placeholder.svg"}
                    alt={relatedRecipe.title}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-white text-xs font-medium px-2 py-1 rounded-full">
                      {relatedRecipe.cookingTime}
                    </span>
                    <span className="bg-white text-xs font-medium px-2 py-1 rounded-full">
                      {relatedRecipe.category}
                    </span>
                  </div>
                  <button className="absolute bottom-4 right-4 bg-white p-1.5 rounded-full">
                    <Heart className="h-4 w-4" />
                  </button>
                  <span className="absolute bottom-4 right-12 bg-white px-2 py-0.5 rounded-full text-xs">
                    {relatedRecipe.likes}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-medium mb-2">{relatedRecipe.title}</h3>
                  <div className="flex items-center gap-2">
                    <Image
                      src={relatedRecipe.authorImage || "/placeholder.svg?height=30&width=30"}
                      alt={relatedRecipe.authorName}
                      width={30}
                      height={30}
                      className="rounded-full"
                    />
                    <span className="text-sm text-gray-600">{relatedRecipe.authorName}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

