import Image from "next/image"
import Link from "next/link"
import { RecipeGrid } from "@/components/recipe-grid"

export default function Home() {
  // Sample recipe data
  const featuredRecipe = {
    id: "sebs-swedish-meatballs",
    title: "Seb's Childhood Swedish Meatballs",
    image: "/swedish-meatballs-large.png",
    cookingTime: "45 min",
    category: "Main",
    authorName: "Sebastian Graus",
    authorImage: "/placeholder.png?height=30&width=30",
    likes: 347,
  }

  const latestRecipes = [
    {
      id: "easy-apple-cake",
      title: "Easy and fluffy apple cake",
      image: "/easy-and-fluffy-apple-cake.jpg.webp",
      cookingTime: "25 min",
      category: "Vegetarian",
      authorName: "Marco Hartz",
      authorImage: "/placeholder.png?height=30&width=30",
      likes: 0,
    },
    {
      id: "french-toast-roll-ups",
      title: "Air fryer French toast roll-ups with strawberry and berries",
      image: "/french-toast-roll-ups.jpg.webp",
      cookingTime: "20 min",
      category: "Vegetarian",
      authorName: "Marco Hartz",
      authorImage: "/placeholder.png?height=30&width=30",
      likes: 87,
    },
    {
      id: "crispy-camembert",
      title: "Air fryer crispy 5-ingredient Camembert",
      image: "/air-fryer-crispy-5-ingredient-camembert.jpg.webp",
      cookingTime: "10 min",
      category: "Vegetarian",
      authorName: "Marco Hartz",
      authorImage: "/placeholder.png?height=30&width=30",
      likes: 35,
      trending: true,
    },
    {
      id: "cauliflower-salad",
      title: "Roasted cauliflower salad with chili and chickpeas",
      image: "/roasted-cauliflower-salad-with-chili-and-chickpeas.jpg.webp",
      cookingTime: "30 min",
      category: "Vegetarian",
      authorName: "Marco Hartz",
      authorImage: "/placeholder.png?height=30&width=30",
      likes: 334,
    },
  ]

  const popularRecipes = [
    {
      id: "meatballs-tomato",
      title: "Italian meatballs in tomato sauce",
      image: "/italian-meatballs-in-tomato-sauce.png.webp",
      cookingTime: "25 min",
      category: "Main",
      authorName: "Marco Hartz",
      authorImage: "/placeholder.png?height=30&width=30",
      likes: 124,
    },
    {
      id: "cress-crepes",
      title: "Garden cress crepes",
      image: "/KresseCrepes_TitlePicture.webp",
      cookingTime: "45 min",
      category: "Main",
      authorName: "Sebastian Graus",
      authorImage: "/placeholder.png?height=30&width=30",
      likes: 87,
    },
    {
      id: "pancake-roll",
      title: "Pancake tacos with candied bacon and scrambled eggs",
      image: "/pancake-roll.webp",
      cookingTime: "20 min",
      category: "Side",
      authorName: "Lisa Meyer",
      authorImage: "/placeholder.png?height=30&width=30",
      likes: 156,
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 items-center">
        <div className="order-2 md:order-1">
          <Image
            src="/meatball final.jpg.webp"
            alt="Swedish Meatballs with mashed potatoes and lingonberry jam"
            width={600}
            height={600}
            className="rounded-lg w-full h-auto"
          />
        </div>
        <div className="order-1 md:order-2 flex flex-col items-start md:items-center">
          <div className="max-w-md">
            <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">TODAY'S RECIPE 今日推荐</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">
              Swedish Meatballs
              <div className="h-1 bg-orange-500 w-full mt-1"></div>
            </h1>
            <div className="mt-6 mb-4">
              <Link href="#" className="text-orange-500 hover:underline">
              没鼻子的小雪人
              </Link>
              <span className="text-gray-700">,  Head of AI at recipea</span>
            </div>
            <div className="flex items-center gap-1">
              <button className="flex items-center gap-1">
                <svg
                  className="w-5 h-5"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
              <span className="text-sm">13.1k 喜欢</span>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Recipes Section */}
      <RecipeGrid
        title="最新菜谱"
        recipes={latestRecipes}
        columns={4}
        showViewAll={true}
        className="container mx-auto px-4 py-12"
      />

      {/* Popular Recipes Section */}
      <RecipeGrid
        title="本周限定"
        recipes={popularRecipes}
        columns={3}
        showViewAll={true}
        className="container mx-auto px-4 py-12 bg-wh"
      />
    </div>
  )
}

