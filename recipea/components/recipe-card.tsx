"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart } from "lucide-react"
import { cn } from "@/lib/utils"

interface RecipeCardProps {
  id: string
  title: string
  image: string
  cookingTime: string
  category: string
  authorName: string
  authorImage?: string
  likes: number
  className?: string
  featured?: boolean
  trending?: boolean
}

export function RecipeCard({
  id,
  title,
  image,
  cookingTime,
  category,
  authorName,
  authorImage,
  likes,
  className,
  featured = false,
  trending = false,
}: RecipeCardProps) {
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(likes)

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setLiked(!liked)
    setLikeCount(liked ? likeCount - 1 : likeCount + 1)
  }

  return (
    <Link href={`/recipe/${id}`}>
      <div
        className={cn(
          "rounded-lg overflow-hidden border border-gray-100 h-full transition-all duration-200 hover:shadow-md",
          featured ? "md:flex" : "",
          className,
        )}
      >
        <div className={cn("relative", featured ? "md:w-1/2" : "")}>
          <Image
            src={image || "/placeholder.svg?height=400&width=600"}
            alt={title}
            width={600}
            height={400}
            className={cn("w-full object-cover", featured ? "h-full" : "h-64")}
          />
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className="bg-white text-xs font-medium px-2 py-1 rounded-full">{cookingTime}</span>
            <span className="bg-white text-xs font-medium px-2 py-1 rounded-full">{category}</span>
          </div>

          {trending && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-orange-500 text-white text-xs rounded-full p-3 relative">
                <div className="absolute inset-0 bg-orange-500 rounded-full animate-ping opacity-75"></div>
                <span className="relative z-10 whitespace-nowrap">季节限定菜单</span>
              </div>
            </div>
          )}

          <button
            className={cn(
              "absolute bottom-4 right-4 p-1.5 rounded-full transition-colors",
              liked ? "bg-orange-500 text-white" : "bg-white text-gray-700",
            )}
            onClick={handleLike}
          >
            <Heart className="h-4 w-4" fill={liked ? "currentColor" : "none"} />
          </button>
          <span className="absolute bottom-4 right-12 bg-white px-2 py-0.5 rounded-full text-xs">{likeCount}</span>
        </div>

        <div className={cn("p-4", featured ? "md:w-1/2 md:flex md:flex-col md:justify-center" : "")}>
          <h3 className={cn("font-medium mb-2 line-clamp-2", featured ? "text-xl" : "")}>{title}</h3>
          <div className="flex items-center gap-2">
            <Image
              src={authorImage || "/placeholder.svg?height=30&width=30"}
              alt={authorName}
              width={30}
              height={30}
              className="rounded-full"
            />
            <span className="text-sm text-gray-600">{authorName}</span>
          </div>

          {featured && (
            <p className="mt-4 text-gray-600 hidden md:block">
              A delicious recipe that's perfect for any occasion. Try it today and impress your family and friends!
            </p>
          )}
        </div>
      </div>
    </Link>
  )
}

