// Recipe data types
export interface RecipeIngredient {
  name: string
  amount: string
}

export interface RecipeIngredientSection {
  title: string
  items: RecipeIngredient[]
}

export interface Recipe {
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
  rating: number
  ratingCount: number
  servings: number
  ingredientSections: RecipeIngredientSection[]
  instructions: string[]
}

// Sample recipe data
const recipes: Recipe[] = [
  {
    id: "sebs-swedish-meatballs",
    title: "Seb's Childhood Swedish Meatballs",
    image: "/meatball final.jpg.webp",
    cookingTime: "45 min",
    category: "Main",
    authorName: "Sebastian Graus",
    authorImage: "/placeholder.svg?height=30&width=30",
    likes: 347,
    featured: true,
    rating: 4.5,
    ratingCount: 47,
    servings: 4,
    ingredientSections: [
      {
        title: "For the meatballs",
        items: [
          { name: "Ground beef", amount: "500 g" },
          { name: "Ground pork", amount: "250 g" },
          { name: "Onion", amount: "1" },
          { name: "Garlic cloves", amount: "2" },
          { name: "Breadcrumbs", amount: "50 g" },
          { name: "Milk", amount: "100 ml" },
          { name: "Egg", amount: "1" },
          { name: "Allspice (ground)", amount: "½ tsp" },
          { name: "Nutmeg (ground)", amount: "¼ tsp" },
          { name: "Salt", amount: "1 tsp" },
          { name: "Black pepper", amount: "½ tsp" },
          { name: "Butter", amount: "2 tbsp" },
          { name: "Vegetable oil", amount: "1 tbsp" },
        ],
      },
      {
        title: "For the sauce",
        items: [
          { name: "Butter", amount: "2 tbsp" },
          { name: "All-purpose flour", amount: "2 tbsp" },
          { name: "Beef broth", amount: "500 ml" },
          { name: "Heavy cream", amount: "100 ml" },
          { name: "Soy sauce", amount: "1 tbsp" },
          { name: "Dijon mustard", amount: "1 tsp" },
        ],
      },
      {
        title: "For serving",
        items: [
          { name: "Mashed potatoes", amount: "to taste" },
          { name: "Lingonberry jam", amount: "to taste" },
          { name: "Fresh parsley", amount: "for garnish" },
        ],
      },
    ],
    instructions: [
      "Finely dice the onion and mince the garlic. In a small bowl, soak the breadcrumbs in milk for about 5 minutes.",
      "In a large bowl, combine the ground beef, ground pork, soaked breadcrumbs, egg, diced onion, minced garlic, allspice, nutmeg, salt, and pepper. Mix well but don't overwork the meat.",
      "With wet hands, form the mixture into small, golf ball-sized meatballs.",
      "Heat butter and oil in a large skillet over medium-high heat. Add the meatballs in batches and brown on all sides, about 5-7 minutes. Transfer to a plate and set aside.",
      "For the sauce, melt butter in the same skillet. Add flour and whisk for about 1-2 minutes until golden brown.",
      "Gradually whisk in beef broth, making sure there are no lumps. Bring to a simmer and cook until slightly thickened, about 3-4 minutes.",
      "Stir in heavy cream, soy sauce, and Dijon mustard. Season with salt and pepper to taste.",
      "Return the meatballs to the skillet and simmer gently for about 10 minutes, or until cooked through.",
      "Serve the meatballs and sauce over mashed potatoes with lingonberry jam on the side. Garnish with fresh parsley.",
    ],
  },
  {
    id: "easy-apple-cake",
    title: "Easy and fluffy apple cake",
    image: "/easy-and-fluffy-apple-cake.jpg.webp",
    cookingTime: "25 min",
    category: "Dessert",
    authorName: "Marco Hartz",
    authorImage: "/placeholder.svg?height=30&width=30",
    likes: 124,
    rating: 4.8,
    ratingCount: 32,
    servings: 8,
    ingredientSections: [
      {
        title: "For the cake",
        items: [
          { name: "All-purpose flour", amount: "200 g" },
          { name: "Baking powder", amount: "2 tsp" },
          { name: "Ground cinnamon", amount: "1 tsp" },
          { name: "Salt", amount: "¼ tsp" },
          { name: "Unsalted butter", amount: "100 g" },
          { name: "Granulated sugar", amount: "150 g" },
          { name: "Eggs", amount: "2" },
          { name: "Vanilla extract", amount: "1 tsp" },
          { name: "Milk", amount: "60 ml" },
          { name: "Apples", amount: "3" },
        ],
      },
      {
        title: "For topping",
        items: [
          { name: "Brown sugar", amount: "50 g" },
          { name: "Ground cinnamon", amount: "1 tsp" },
          { name: "Powdered sugar", amount: "for dusting" },
        ],
      },
    ],
    instructions: [
      "Preheat oven to 350°F (175°C). Grease and flour a 9-inch round cake pan.",
      "In a medium bowl, whisk together flour, baking powder, cinnamon, and salt.",
      "In a large bowl, cream together butter and sugar until light and fluffy. Beat in eggs one at a time, then stir in vanilla.",
      "Gradually stir flour mixture into butter mixture alternately with milk. Mix just until incorporated.",
      "Peel, core, and thinly slice the apples. Fold half of the apple slices into the batter.",
      "Pour batter into the prepared pan. Arrange the remaining apple slices on top in a circular pattern.",
      "Mix brown sugar and cinnamon together and sprinkle over the top of the cake.",
      "Bake for 35-40 minutes, or until a toothpick inserted into the center comes out clean.",
      "Let cool in pan for 10 minutes, then remove to a wire rack to cool completely. Dust with powdered sugar before serving.",
    ],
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
    rating: 4.6,
    ratingCount: 28,
    servings: 4,
    ingredientSections: [
      {
        title: "Ingredients",
        items: [
          { name: "White bread slices", amount: "8" },
          { name: "Apples", amount: "2" },
          { name: "Ground cinnamon", amount: "2 tsp" },
          { name: "Brown sugar", amount: "3 tbsp" },
          { name: "Butter", amount: "2 tbsp" },
          { name: "Eggs", amount: "2" },
          { name: "Milk", amount: "60 ml" },
          { name: "Vanilla extract", amount: "1 tsp" },
          { name: "Granulated sugar", amount: "¼ cup" },
          { name: "Ground cinnamon", amount: "1 tbsp" },
        ],
      },
    ],
    instructions: [
      "Cut the crusts off each slice of bread and flatten with a rolling pin.",
      "Peel, core, and finely dice the apples. In a small saucepan, melt butter over medium heat. Add apples, brown sugar, and 1 tsp cinnamon. Cook until apples are soft, about 5 minutes. Let cool.",
      "In a shallow bowl, whisk together eggs, milk, and vanilla extract.",
      "In another shallow bowl, mix together granulated sugar and remaining cinnamon.",
      "Spread about 1 tablespoon of the apple mixture on each flattened bread slice. Roll up tightly and seal the edges.",
      "Dip each roll-up in the egg mixture, making sure it's well coated.",
      "Preheat air fryer to 375°F (190°C). Place roll-ups in the air fryer basket, making sure they don't touch. Cook for 5-6 minutes until golden brown and crispy.",
      "Immediately roll the hot French toast roll-ups in the cinnamon-sugar mixture.",
      "Serve warm with maple syrup or whipped cream if desired.",
    ],
  },
  // Add more recipes as needed...
]

// Function to get a recipe by ID
export function getRecipeById(id: string, limit?: number): Recipe | Recipe[] {
  if (id === "related") {
    // Return a subset of recipes for "related recipes" section
    return recipes.slice(1, limit ? limit + 1 : undefined)
  }

  return recipes.find((recipe) => recipe.id === id) as Recipe
}

// Function to get all recipes
export function getAllRecipes(): Recipe[] {
  return recipes
}

// Function to get featured recipes
export function getFeaturedRecipes(): Recipe[] {
  return recipes.filter((recipe) => recipe.featured)
}

// Function to get trending recipes
export function getTrendingRecipes(): Recipe[] {
  return recipes.filter((recipe) => recipe.trending)
}

// Function to get recipes by category
export function getRecipesByCategory(category: string): Recipe[] {
  return recipes.filter((recipe) => recipe.category.toLowerCase() === category.toLowerCase())
}

