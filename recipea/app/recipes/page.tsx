import { RecipeCard } from "@/components/recipe-card"

export default function RecipesPage() {
  // Sample recipe data
  const recipes = [
    {
      id: "sebs-swedish-meatballs",
      title: "Seb's Childhood Swedish Meatballs",
      image: "/swedish-meatballs-large.png",
      cookingTime: "45 min",
      category: "Main",
      authorName: "Sebastian Graus",
      authorImage: "/placeholder.svg?height=30&width=30",
      likes: 347,
      featured: true,
    },
    {
      id: "easy-apple-cake",
      title: "Easy and fluffy apple cake",
      image: "/apple-cake.png",
      cookingTime: "25 min",
      category: "Dessert",
      authorName: "Marco Hartzzzzz",
      authorImage: "/placeholder.svg?height=30&width=30",
      likes: 124,
    },
    {
      id: "french-toast-roll-ups",
      title: "Air fryer French toast roll-ups with apple and cinnamon",
      image: "/french-toast.png",
      cookingTime: "20 min",
      category: "Breakfast",
      authorName: "Marco Hartz",
      authorImage: "/placeholder.svg?height=30&width=30",
      likes: 87,
    },
    {
      id: "crispy-camembert",
      title: "Air fryer crispy 5-ingredient Camembert",
      image: "/camembert.png",
      cookingTime: "10 min",
      category: "Appetizer",
      authorName: "Marco Hartz",
      authorImage: "/placeholder.svg?height=30&width=30",
      likes: 35,
      trending: true,
    },
    {
      id: "cauliflower-salad",
      title: "Roasted cauliflower salad with chili and chickpeas",
      image: "/cauliflower-salad.png",
      cookingTime: "30 min",
      category: "Vegetarian",
      authorName: "Marco Hartz",
      authorImage: "/placeholder.svg?height=30&width=30",
      likes: 334,
    },
    {
      id: "meatballs-tomato",
      title: "Italian meatballs in tomato sauce",
      image: "/meatballs-tomato.png",
      cookingTime: "25 min",
      category: "Main",
      authorName: "Marco Hartz",
      authorImage: "/placeholder.svg?height=30&width=30",
      likes: 124,
    },
    {
      id: "beef-stew",
      title: "Classic beef stew with root vegetables",
      image: "/beef-stew.png",
      cookingTime: "45 min",
      category: "Main",
      authorName: "Sebastian Graus",
      authorImage: "/placeholder.svg?height=30&width=30",
      likes: 87,
    },
    {
      id: "mashed-potatoes",
      title: "Creamy mashed potatoes with herbs",
      image: "/mashed-potatoes.png",
      cookingTime: "20 min",
      category: "Side",
      authorName: "Lisa Meyer",
      authorImage: "/placeholder.svg?height=30&width=30",
      likes: 156,
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header would go here */}

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">All Recipes</h1>

        {/* Featured Recipe */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Featured Recipe</h2>
          <RecipeCard {...recipes[0]} />
        </div>

        {/* Trending Recipes */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Trending Now</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes
              .filter((recipe) => recipe.trending)
              .map((recipe) => (
                <RecipeCard key={recipe.id} {...recipe} />
              ))}
          </div>
        </div>

        {/* All Recipes */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Browse All Recipes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recipes
              .filter((recipe) => !recipe.featured)
              .map((recipe) => (
                <RecipeCard key={recipe.id} {...recipe} />
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}

