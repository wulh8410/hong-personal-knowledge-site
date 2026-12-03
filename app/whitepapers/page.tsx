import type { Metadata } from "next"
import Link from "next/link"

import { Container } from "@/components/layout/Container"
import { JsonLd } from "@/components/seo/JsonLd"
import { BookRow } from "@/components/whitepapers/BookRow"
import { WhitepaperSearch } from "@/components/whitepapers/WhitepaperSearch"
import { collectionPageJsonLd, breadcrumbJsonLd } from "@/lib/seo"
import { absoluteUrl } from "@/lib/utils"
import { bookCoverTitles, whitepapers } from "@/lib/whitepapers"

export const metadata: Metadata = {
  title: "宏的实战指南｜微信小店、AI与GEO白皮书",
  description: "免费在线阅读宏编写的实战指南：微信小店经营、微信电商投放、AI工具、WorkBuddy办公与应用场景速查、企业GEO。完整目录、逐章阅读、原图和可复制表格。",
  alternates: { canonical: absoluteUrl("/whitepapers") }
}

export default function WhitepapersPage() {
  const entries = whitepapers.flatMap((book) => [
    { title: book.title, book: book.subtitle, href: `/whitepapers/${book.slug}` },
    ...book.pages.map((page) => ({ title: page.label, book: book.title, href: `/whitepapers/${book.slug}/${page.slug}` }))
  ])
  return <>
    <JsonLd data={collectionPageJsonLd({ name: "宏的实战指南", description: String(metadata.description), path: "/whitepapers", items: whitepapers.map((book) => ({ name: book.title, path: `/whitepapers/${book.slug}` })) })} />
    <JsonLd data={breadcrumbJsonLd([{ name: "首页", url: "/" }, { name: "白皮书", url: "/whitepapers" }])} />
    <section className="wp-library">
      <Container>
        <div className="wp-library-hero"><div><p className="wp-eyebrow">宏的实战指南 / 白皮书</p><h1>带着问题来，<br />找到下一步。</h1><p className="wp-library-description">开一家小店、投第一笔预算、让AI完成一件工作，或让客户在AI搜索里了解你。{whitepapers.length}份指南，按实际任务展开。</p></div><div className="wp-library-note"><strong>先选主题，再逐章读。</strong><p>每本都有独立目录，可以顺着学习，也可以直接查找眼前的问题。</p><p>个人编写与整理 · 免费在线阅读</p></div></div>
        <WhitepaperSearch entries={entries} />
        <nav className="wp-jump" aria-label="白皮书主题">{whitepapers.map((book) => <a key={book.slug} href={`#book-${book.slug}`}>{bookCoverTitles[book.slug].join(" · ")}</a>)}</nav>
        <div>{whitepapers.map((book) => <BookRow key={book.slug} book={book} />)}</div>
        <div className="wp-library-bottom"><p>指南讲清完整路径；文章讨论具体问题；知识库帮助核查资料；小课堂配合练习。</p><div><Link href="/knowledge">查找官方资料 ↗</Link><Link href="/courses">进入小课堂 ↗</Link></div></div>
      </Container>
    </section>
  </>
}
