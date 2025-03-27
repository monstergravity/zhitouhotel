"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [phoneVerification, setPhoneVerification] = useState(false)
  const [countdown, setCountdown] = useState(0)

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  const sendVerificationCode = () => {
    // In a real app, this would send a verification code to the phone number
    setCountdown(60)
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  return (
    <div className="flex min-h-screen">
      {/* Left side - Background Image */}
      <div className="hidden md:block md:w-1/2 relative">
        <Image src="/caesar-salad-background.png.webp" alt="Delicious Caesar Salad" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-center items-center text-white p-12">
          <h1 className="text-4xl font-bold mb-4">Discover delicious recipes</h1>
          <p className="text-xl mb-8">Join our community of passionate home cooks</p>
          <div className="space-y-4 max-w-md">
            <div className="flex items-center">
              <div className="bg-green-500 rounded-full p-2 mr-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-lg">Access thousands of tested recipes</p>
            </div>
            <div className="flex items-center">
              <div className="bg-green-500 rounded-full p-2 mr-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-lg">Save your favorite recipes</p>
            </div>
            <div className="flex items-center">
              <div className="bg-green-500 rounded-full p-2 mr-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-lg">Create personalized meal plans</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Auth Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.svg"
                alt="recipea logo"
                width={150}
                height={50}
                className="h-12 w-auto"
              />
            </Link>
            <h2 className="text-3xl font-bold mt-6 mb-2">{isLogin ? "欢迎来到 recipea!" : "加入 recipea！"}</h2>
            <p className="text-gray-600">
              {isLogin ? "登陆recipea开启你的美食之旅!" : "创建个recipea账号收录所有美食!"}
            </p>
          </div>

          <Tabs defaultValue="phone" className="w-full">
            <TabsList className="grid grid-cols-3 mb-8">
              <TabsTrigger value="phone" className="text-sm">
                手机
              </TabsTrigger>
              <TabsTrigger value="wechat" className="text-sm">
                微信
              </TabsTrigger>
              <TabsTrigger value="alipay" className="text-sm">
                支付宝
              </TabsTrigger>
            </TabsList>

            <TabsContent value="phone" className="space-y-4">
              {!phoneVerification ? (
                <>
                  <div className="space-y-2">
                    
                    <div className="flex">
                      <Input id="phone" type="tel" placeholder="请输入手机号码" className="rounded-l-none" />
                    </div>
                  </div>
                  <Button onClick={() => setPhoneVerification(true)} className="w-full bg-green-700 hover:bg-green-800">
                    继续
                  </Button>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <div className="flex">
                      <Input id="verification-code" type="text" placeholder="请输入手机验证码" />
                      <Button
                        type="button"
                        variant="outline"
                        className="ml-2 whitespace-nowrap"
                        onClick={sendVerificationCode}
                        disabled={countdown > 0}
                      >
                        {countdown > 0 ? `Resend (${countdown}s)` : "发送验证码"}
                      </Button>
                    </div>
                  </div>
                  <Button className="w-full bg-green-700 hover:bg-green-800">{isLogin ? "登陆" : "注册"}</Button>
                </>
              )}
            </TabsContent>

            <TabsContent value="wechat">
              <div className="text-center py-8">
                <div className="bg-[#07C160] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.328.328 0 0 0 .186-.059l2.114-1.225a.866.866 0 0 1 .276-.087.775.775 0 0 1 .276.046c.961.28 1.988.433 3.067.433 5.03 0 9.089-3.371 9.089-7.529 0-4.15-4.058-7.343-9.089-7.343zm-.533 9.572c-.663 0-1.2-.538-1.2-1.2a1.2 1.2 0 1 1 1.2 1.2zm4.799 0c-.663 0-1.2-.538-1.2-1.2a1.2 1.2 0 1 1 1.2 1.2z" />
                    <path d="M24 14.786c0-3.463-3.424-6.276-7.648-6.276-4.224 0-7.648 2.813-7.648 6.276 0 3.463 3.424 6.276 7.648 6.276.76 0 1.497-.112 2.184-.313a.555.555 0 0 1 .198-.033.613.613 0 0 1 .198.065l1.516.88a.241.241 0 0 0 .132.04c.117 0 .211-.097.211-.214 0-.052-.02-.104-.033-.155l-.279-1.062a.431.431 0 0 1 .152-.477C22.928 18.543 24 16.788 24 14.786zm-10.145.642c-.56 0-1.015-.454-1.015-1.015 0-.56.454-1.015 1.015-1.015.56 0 1.015.454 1.015 1.015 0 .56-.454 1.015-1.015 1.015zm5.023 0c-.56 0-1.015-.454-1.015-1.015 0-.56.454-1.015 1.015-1.015.56 0 1.015.454 1.015 1.015 0 .56-.454 1.015-1.015 1.015z" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium mb-4">WeChat Login</h3>
                <div className="border-2 border-gray-200 rounded-lg p-4 w-48 h-48 mx-auto mb-4 flex items-center justify-center">
                  <p className="text-gray-500">QR Code will appear here</p>
                </div>
                <p className="text-gray-600">Scan with WeChat to log in</p>
              </div>
            </TabsContent>

            <TabsContent value="alipay">
              <div className="text-center py-8">
                <div className="bg-[#1677FF] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M21.422 15.358c-4.375.753-7.498 1.824-10.258 3.309-1.877-2.158-3.112-4.547-3.112-4.547s-1.32.85-2.5.85c-1.281 0-2.621-.852-2.621-2.389 0-1.592 1.781-3.182 3.658-3.182 1.877 0 3.658.85 4.868.85 1.32 0 3.658-.85 5.535-.85 1.877 0 3.658.85 3.658 2.389 0 1.537-.851 2.443-2.121 2.443-1.32 0-2.121-.85-2.121-.85s.851 1.537 2.121 3.182c.851-1.592 1.32-3.182 1.32-3.182h2.121s-.851 1.537-2.121 3.182c-.851 1.592-1.877 3.182-3.658 4.719 2.121-.85 4.868-1.592 7.656-1.592v2.389c-3.658 0-7.656 1.592-10.258 3.182-2.621-1.592-6.386-3.182-10.258-3.182v-2.389c2.621 0 5.535.85 7.656 1.592-1.32-1.537-2.121-3.182-2.621-4.719-4.868 3.182-10.258 4.719-10.258 4.719v-2.389c1.32-.85 2.621-1.592 3.658-2.389-1.32-.85-2.121-2.389-2.121-3.977 0-3.182 3.112-5.572 6.868-5.572 3.112 0 6.386 1.537 8.507 1.537 2.121 0 4.242-1.537 6.386-1.537 2.121 0 3.658 1.537 3.658 3.182 0 1.592-1.32 3.182-3.112 3.182z" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium mb-4">Alipay Login</h3>
                <div className="border-2 border-gray-200 rounded-lg p-4 w-48 h-48 mx-auto mb-4 flex items-center justify-center">
                  <p className="text-gray-500">QR Code will appear here</p>
                </div>
                <p className="text-gray-600">Scan with Alipay to log in</p>
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button onClick={() => setIsLogin(!isLogin)} className="text-green-700 hover:underline font-medium">
                {isLogin ? "Sign up" : "Log in"}
              </button>
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
            <p>
              By continuing, you agree to Kitchen Stories'
              <Link href="/terms" className="text-green-700 hover:underline ml-1">
                Terms of Service
              </Link>
              {" and "}
              <Link href="/privacy" className="text-green-700 hover:underline">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

