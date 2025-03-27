import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center max-w-md px-4">
        <h1 className="text-6xl font-bold text-orange-500 mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-4">菜谱不见了</h2>
        <p className="text-gray-600 mb-8">
          We couldn't find the recipe you were looking for. It might have been removed or the URL might be incorrect.您想要找的菜谱不见了，我带您回主页或者看看其它的吧！
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild className="bg-orange-500 hover:bg-orange-600">
            <Link href="/">recipea</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/recipes">看看其它</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

