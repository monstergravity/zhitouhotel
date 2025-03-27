import { RecipeCard } from "@/components/recipe-card"

interface Recipe {
  id: string
  title: string
  image: string
  cookingTime: string
  category: string
  authorName: string
  authorImage?: string
  likes: number
  featured?: boolean
  trending?: boolean
}

interface RecipeGridProps {
  title: string
  recipes: Recipe[]
  columns?: 2 | 3 | 4
  showViewAll?: boolean
  className?: string
}

export function RecipeGrid({ title, recipes, columns = 4, showViewAll = false, className }: RecipeGridProps) {
  const gridCols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-2 lg:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
  }

  return (
    <div className={className}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">{title}</h2>
        {showViewAll && (
          <a href="#" className="text-orange-500 hover:underline text-sm">
            更多
          </a>
        )}
      </div>
      <div className={`grid grid-cols-1 ${gridCols[columns]} gap-6`}>
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} {...recipe} />
        ))}
      </div>
    </div>
  )
}

