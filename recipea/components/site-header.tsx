import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
  return (
    <header className="border-b border-gray-100">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-bold text-xl">
            <Image
              src="/logo.svg"
              alt="recipea"
              width={80}
              height={20}
              className="h-6 w-auto"
            />
          </Link>
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/ai-recipe" className="text-sm font-medium hover:text-gray-600">
              AI菜谱
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-gray-600">
              关于我们
            </Link>
            <Link href="#" className="text-sm font-medium hover:text-gray-600">
              采购清单
            </Link>
            <Link href="#" className="text-sm font-medium hover:text-gray-600">
              合作伙伴
            </Link>
            <Link href="#" className="text-sm font-medium hover:text-gray-600">
              App
            </Link>
            <Link href="#" className="text-sm font-medium hover:text-gray-600">
              Plus 会员
            </Link>
            <Link href="#" className="text-sm font-medium hover:text-gray-600">
              购物小tips
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="输入食材找美食，逗号分隔"
              className="pl-10 pr-4 py-2 rounded-full border border-gray-200 text-sm w-64"
            />
            <svg
              className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            </div>
          <Button className="rounded-full text-sm font-medium px-6 bg-green-700 hover:bg-green-800 text-white" asChild>
          <Link href="/auth">登陆</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}

