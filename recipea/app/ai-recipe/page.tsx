"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, ChefHat, Sparkles } from "lucide-react"

export default function AIRecipePage() {
  const [query, setQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      setIsSearching(true)
      // In a real app, this would trigger an API call to get AI-generated recipes
      setTimeout(() => {
        setIsSearching(false)
        // Navigate to results or show results
      }, 1500)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center bg-white">
      {/* Header with minimal navigation */}
      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center w-full max-w-3xl mx-auto px-4 -mt-20">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center">
          <div className="flex items-center mb-2">
            <Image
              src="/logo.svg"
              alt="recipea logo"
              width={180}
              height={60}
              className="h-16 w-auto"
            />
            <div className="ml-2 bg-green-700 text-white px-3 py-1 rounded-full flex items-center">
              <Sparkles className="h-4 w-4 mr-1" />
              <span className="font-medium">AI</span>
            </div>
          </div>
          <h1 className="text-xl font-medium text-gray-800">世界上第一款免费AI私人美食小助手</h1>
        </div>

        {/* Search box */}
        <div className="w-full">
          <form onSubmit={handleSearch} className="relative">
            <div className="relative rounded-full border border-gray-300 hover:shadow-md focus-within:shadow-md transition-shadow">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <Input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="请输入食材并用逗号分隔，点击下方绿色按钮即可..."
                className="pl-12 pr-20 py-6 rounded-full border-none focus-visible:ring-0 focus-visible:ring-offset-0 text-base"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                {query && (
                  <button type="button" onClick={() => setQuery("")} className="text-gray-400 hover:text-gray-600 mr-2">
                    ✕
                  </button>
                )}
                <ChefHat className="h-5 w-5 text-gray-400" />
              </div>
            </div>
            <div className="mt-6 flex justify-center">
              <Button
                type="submit"
                className="bg-green-700 hover:bg-green-800 text-white rounded-full px-8 py-2"
                disabled={isSearching}
              >
                {isSearching ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    努力ing...
                  </>
                ) : (
                  "帮我生成菜谱"
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="ml-4 rounded-full px-8 py-2"
                onClick={() => {
                  setQuery("鸡肉, 意大利面, 土豆 ,洋葱")
                }}
              >
                不知道吃什么，点我试试
              </Button>
            </div>
          </form>
        </div>

        {/* Suggestion chips */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          <SuggestionChip text="Quick dinner ideas" />
          <SuggestionChip text="Vegetarian recipes" />
          <SuggestionChip text="What can I make with leftovers?" />
          <SuggestionChip text="Healthy breakfast" />
          <SuggestionChip text="Kid-friendly meals" />
        </div>

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          <FeatureCard
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-green-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            }
            title="聪明的建议"
            description="依据您的食材、喜好和饮食目标, 智能推荐美味、营养并且容易上手的菜谱。"
          />
          <FeatureCard
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-green-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            }
            title="一周饮食计划"
            description="让 Recipea AI 帮你规划一周的饮食清单, 并一键生成食材采购清单,高效的帮你解决吃什么的问题."
          />
          <FeatureCard
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-green-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
            title="下厨小帮手"
            description="不知道怎么做? Recipea AI一步一步和你一起, 让你秒变米其林大厨，在家也可以做出美味来."
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 text-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} Recipea AI • Powered by deepseek and ChatGPT, Bryan as well.</p>
      </footer>
    </div>
  )
}

function SuggestionChip({ text }: { text: string }) {
  return (
    <button className="bg-gray-100 hover:bg-gray-200 rounded-full px-4 py-2 text-sm text-gray-700 transition-colors">
      {text}
    </button>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex flex-col items-center text-center p-4">
      <div className="mb-4">{icon}</div>
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  )
}

