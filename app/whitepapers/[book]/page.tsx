import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight } from "lucide-react"

import { Container } from "@/components/layout/Container"
import { JsonLd } from "@/components/seo/JsonLd"
import { BookCover } from "@/components/whitepapers/BookRow"
import { ReadingContinue } from "@/components/whitepapers/ReadingContinue"
import { BookDates, BookExtent } from "@/components/whitepapers/BookDetails"
import { bookCategories, getWhitepaper, getWhitepaperGroups, readingPaths, whitepapers, whitepaperJsonLd } from "@/lib/whitepapers"
import { breadcrumbJsonLd } from "@/lib/seo"
import { absoluteUrl } from "@/lib/utils"

type Props = { params: Promise<{ book: string }> }
export function generateStaticParams() { return whitepapers.map((book) => ({ book: book.slug })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const book = getWhitepaper((await params).book)
  return book ? { title: book.title, description: `${book.subtitle}。${book.audience}可免费在线逐章阅读。`, alternates: { canonical: absoluteUrl(`/whitepapers/${book.slug}`) } } : {}
}

export default async function BookOverviewPage({ params }: Props) {
  const book = getWhitepaper((await params).book)
  if (!book) notFound()
  const firstChapter = book.pages.find((page) => page.kind === "chapter" || page.kind === "scene")!
  const introduction = book.pages.find((page) => page.kind === "introduction")
  const groups = getWhitepaperGroups(book)
  return <>
    <JsonLd data={whitepaperJsonLd(book)} />
    <JsonLd data={breadcrumbJsonLd([{ name: "首页", url: "/" }, { name: "白皮书", url: "/whitepapers" }, { name: book.title, url: `/whitepapers/${book.slug}` }])} />
    <section className="wp-overview"><Container>
      <nav className="wp-breadcrumb" aria-label="面包屑"><Link href="/whitepapers">白皮书书架</Link><span>/</span><span>{book.title}</span></nav>
      <div className="wp-book-hero"><BookCover book={book} /><div><p className="wp-category" style={{ color: book.color }}>{bookCategories[book.slug]}</p><h1>{book.title}</h1><p className="wp-pitch">{book.pitch}</p><p className="wp-book-subtitle">{book.subtitle}</p><p className="wp-audience">适合谁读 / {book.audience}</p><p className="wp-meta">宏 / 编写 · <BookExtent book={book} /> · {book.version}<br /><BookDates book={book} /> · 首次上线 <time dateTime={book.published}>{book.published}</time></p><div className="wp-actions"><Link className="wp-button" href={`/whitepapers/${book.slug}/${firstChapter.slug}`}>{firstChapter.kind === "scene" ? "从第一个场景开始" : "从第一章开始"} <ArrowUpRight size={16} /></Link><Link className="wp-link" href={introduction ? `/whitepapers/${book.slug}/${introduction.slug}` : "#chapters"}>{introduction ? "先读阅读说明 ↗" : "按目录选读 ↓"}</Link></div><ReadingContinue book={book.slug} version={book.version} pages={book.pages.map((page) => page.slug)} /></div></div>
      <section className="wp-book-path"><h2>这本怎么读</h2><p>{readingPaths[book.slug]}</p></section>
      <section className="wp-book-path"><h2>你可以从中学到</h2><ul>{book.outcomes.map((item) => <li key={item}>{item}</li>)}</ul></section>
      <section id="chapters" className="wp-book-contents"><div className="wp-toc-title"><h2>章节目录</h2><p>按原稿目录编排 · 全文免费阅读</p></div><div className="wp-overview-groups">{groups.map((group) => <section key={group.title}><h3>{group.title}</h3><ol>{group.pages.map((page) => <li key={page.slug}><Link href={`/whitepapers/${book.slug}/${page.slug}`}><span>{page.label}</span><ArrowUpRight size={15} /></Link></li>)}</ol></section>)}</div></section>
      <section className="wp-book-source"><h2>编写与资料说明</h2><p>宏个人编写与整理，原稿为《{book.sourceFile.replace(/\.docx$/, "")}》。本书为独立使用与实践指南，非平台官方出版物。案例、教学示例、作者建议及资料来源按原稿保留；具体来源见对应章节和资料说明。</p><p>本次网页整理：{book.updated || book.published}，{book.version}。<BookDates book={book} />；转换为网页不代表重新核验了所有平台规则、产品能力或案例效果数据。</p><div className="wp-actions"><Link className="wp-link" href="/knowledge">去知识库核查资料 ↗</Link><Link className="wp-link" href="/about#contact">交流具体问题 ↗</Link></div></section>
    </Container></section>
  </>
}
