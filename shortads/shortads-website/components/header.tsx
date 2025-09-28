"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

interface HeaderProps {
  isCreatorPage?: boolean
}

export function Header({ isCreatorPage = false }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <Image src="/images/logo.png" alt="ShortAds" width={32} height={32} className="h-8 w-8 rounded-full" />
          <span className="text-xl font-bold text-foreground">ShortAds</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Inspiration Hub
          </Link>
          <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Pricing
          </Link>
          <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Blog
          </Link>
          <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            About Us
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-4">
          {isCreatorPage ? (
            <Link
              href="/"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              A Brand?
            </Link>
          ) : (
            <Link
              href="/creator"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Become a creator
            </Link>
          )}
          <Button variant="outline" size="sm">
            Sign up
          </Button>
          <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Login
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container px-4 py-4 space-y-4">
            <Link href="#" className="block text-sm font-medium text-muted-foreground hover:text-foreground">
              Inspiration Hub
            </Link>
            <Link href="#" className="block text-sm font-medium text-muted-foreground hover:text-foreground">
              Pricing
            </Link>
            <Link href="#" className="block text-sm font-medium text-muted-foreground hover:text-foreground">
              Blog
            </Link>
            <Link href="#" className="block text-sm font-medium text-muted-foreground hover:text-foreground">
              About Us
            </Link>
            {isCreatorPage ? (
              <Link href="/" className="block text-sm font-medium text-muted-foreground hover:text-foreground">
                A Brand?
              </Link>
            ) : (
              <Link href="/creator" className="block text-sm font-medium text-muted-foreground hover:text-foreground">
                Become a creator
              </Link>
            )}
            <div className="flex space-x-2 pt-2">
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                Sign up
              </Button>
              <Button size="sm" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                Login
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
