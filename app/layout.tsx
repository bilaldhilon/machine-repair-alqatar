import type React from "react"
import type { Metadata } from "next"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Noto_Kufi_Arabic } from "next/font/google"
import "./globals.css"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "انديسيت بيكو فريجدير بوش فيلكو",
  description: "فني تصليح غسالات أوتوماتيك ونشافات بخدمة منزلية في القطر — أسعار معقولة وجودة أصلية.",
  icons: { icon: "/icon.png" },
    generator: 'v0.app'
}

const kufi = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-kufi-arabic",
  display: "swap",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <body className={`font-sans antialiased ${kufi.variable} ${GeistMono.variable} bg-background text-foreground`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
