import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SiteFooter() {
  return (
    <footer className="bg-[#fdf6f0] pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Connect Column */}
          <div>
            <h3 className="font-bold text-lg mb-4">Connect</h3>
            <p className="mb-4">Follow us 关注我们</p>
            <div className="flex space-x-4 mb-6">
              <Link href="#" className="text-gray-700 hover:text-orange-500">
                <Facebook size={20} />
              </Link>
              <Link href="#" className="text-gray-700 hover:text-orange-500">
                <Instagram size={20} />
              </Link>
              <Link href="#" className="text-gray-700 hover:text-orange-500">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-gray-700 hover:text-orange-500"
                >
                  <path
                    d="M21 8v8a5 5 0 01-5 5H8a5 5 0 01-5-5V8a5 5 0 015-5h8a5 5 0 015 5z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10 12l5.5-3-5.5-3v6z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link href="#" className="text-gray-700 hover:text-orange-500">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-gray-700 hover:text-orange-500"
                >
                  <path
                    d="M12 2a10 10 0 100 20 10 10 0 000-20z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 16.5a4.5 4.5 0 100-9 4.5 4.5 0 000 9z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link href="#" className="text-gray-700 hover:text-orange-500">
                <Linkedin size={20} />
              </Link>
            </div>

            <div className="mb-6">
              <p className="mb-2">Subscribe to our newsletter¹</p>
              <p className="mb-2">订阅recipea菜谱推送¹</p>
              <div className="flex flex-col space-y-3">
                <input
                  type="email"
                  placeholder="Email Address 邮件地址"
                  className="px-4 py-2 border border-gray-300 rounded-md"
                />
                <Button className="bg-green-700 hover:bg-green-800 text-white w-24">Submit 订阅</Button>
              </div>
            </div>

            <div>
              <p className="font-medium mb-3">下载 app!</p>
              <div className="flex flex-col space-y-2">
                <Link href="#">
                  <Image
                    src="/app-store-badge_117px_en.svg"
                    alt="Download on the App Store"
                    width={140}
                    height={42}
                    className="h-auto"
                  />
                </Link>
                <Link href="#">
                  <Image
                    src="/google-play-badge_117px_en.svg"
                    alt="Get it on Google Play"
                    width={140}
                    height={42}
                    className="h-auto"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Join Column */}
          <div>
            <h3 className="font-bold text-lg mb-4">加入我们</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-gray-700 hover:text-orange-500">
                  Jobs - we are hiring! 招聘
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-700 hover:text-orange-500">
                  关于 recipea
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-700 hover:text-orange-500">
                  Team 团队
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-700 hover:text-orange-500">
                  Collaborations 合作伙伴
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-700 hover:text-orange-500">
                  Our shop 购物
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-700 hover:text-orange-500">
                  Press area 媒体中心
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-700 hover:text-orange-500">
                  Our app 下载app
                </Link>
              </li>
              <li>
                <div className="flex items-center">
                  <Link href="#" className="text-gray-700 hover:text-orange-500">
                    Plus 会员 
                  </Link>
                  <span className="ml-2 bg-yellow-500 text-xs px-1.5 py-0.5 rounded text-white font-medium">New</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Find Column */}
          <div>
            <h3 className="font-bold text-lg mb-4">Find</h3>
            <ul className="space-y-3 mb-6">
              <li>
                <Link href="#" className="text-gray-700 hover:text-orange-500">
                  Imprint 版权说明
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-700 hover:text-orange-500">
                  Terms of use 使用条款
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-700 hover:text-orange-500">
                  Privacy 隐私政策
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-700 hover:text-orange-500">
                  Contact 联系我们
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-700 hover:text-orange-500">
                  分享反馈
                </Link>
              </li>
            </ul>

            <div>
              <p className="mb-2">Change language 切换语言</p>
              <div className="flex space-x-2">
                <Link href="#" className="text-gray-700 hover:text-orange-500">
                  中文简体
                </Link>
                <Link href="#" className="font-medium text-gray-900">
                  English
                </Link>
              </div>
            </div>
          </div>

          {/* For Brands Column */}
          <div>
            <h3 className="font-bold text-lg mb-4">For Brands 品牌合作</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-gray-700 hover:text-orange-500">
                  Ad Solutions 广告
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-700 hover:text-orange-500">
                  Business Blog 商业博客
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-700 hover:text-orange-500">
                  Making Contact 联系我们
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 text-center">
          <p className="mb-4">
            用心、用情、用爱 <span className="text-yellow-500">❤</span> 共建recipea.net
          </p>
          <p className="text-sm text-gray-600 mb-2">
            Shagnhai China | 中国上海市 | Email: hello@recipea.net
          </p>
          <p className="text-sm text-gray-600 mb-2">Represented by Bryan</p>
          <p className="text-sm text-gray-600 mb-6">Recipea is the first gloabl free AI recipe agent, we try to make cooking an enjoyable experience.</p>
          <p className="text-xs text-gray-500">
            ¹By clicking "submit", you're consenting to our email newsletter with AI cooking content and information on
            products. You may withdraw your consent at any time. 
          </p>
          <p className="text-xs text-gray-500">
            ¹点击订阅即表示您同意接收AI烹饪内容和产品信息，您可以随时撤回。
          </p>
        </div>
      </div>
    </footer>
  )
}

