import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-muted/30 py-16">
      <div className="container max-w-screen-2xl px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Product Column */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-foreground">Product</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/inspiration-hub" className="text-muted-foreground hover:text-foreground transition-colors">
                  Inspiration Hub
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-foreground">Resources</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-foreground transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/help" className="text-muted-foreground hover:text-foreground transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="/tiktok-viral-products"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  TikTok Viral Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-foreground">Legal</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-border text-center">
          <p className="text-muted-foreground">© 2025 ShortAds. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
