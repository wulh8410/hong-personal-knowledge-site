import type { Metadata } from "next"
import Script from "next/script"

import "./globals.css"
import "./whitepapers.css"

import { Footer } from "@/components/layout/Footer"
import { Header } from "@/components/layout/Header"
import { siteConfig } from "@/lib/constants"
import { absoluteUrl } from "@/lib/utils"

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "宏的微信生态实战笔记｜微信小店、微信推客、微信豆投放与 AI 工具知识库",
    template: `%s｜${siteConfig.name}`
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.author, url: siteConfig.authorUrl }],
  creator: siteConfig.author,
  publisher: siteConfig.author,
  keywords: siteConfig.keywords,
  alternates: {
    canonical: absoluteUrl("/")
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: absoluteUrl("/"),
    siteName: siteConfig.name,
    title: "宏的微信生态实战笔记",
    description: siteConfig.description
  }
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <Script
          src="https://geo.hong1234.com/script.js"
          data-website-id="9bae946e-9d78-4035-b11f-03cca9d14e4c"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
