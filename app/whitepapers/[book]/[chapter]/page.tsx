import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { JsonLd } from "@/components/seo/JsonLd"
import { WhitepaperReader } from "@/components/whitepapers/WhitepaperReader"
import { getWhitepaper, getWhitepaperGroups, renderWhitepaperPage, whitepapers } from "@/lib/whitepapers"
import { breadcrumbJsonLd } from "@/lib/seo"
import { absoluteUrl } from "@/lib/utils"

type Props = { params: Promise<{ book: string; chapter: string }> }
export function generateStaticParams() { return whitepapers.flatMap((book) => book.pages.map((page) => ({ book: book.slug, chapter: page.slug }))) }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { book: slug, chapter } = await params
  const book = getWhitepaper(slug), page = book?.pages.find((item) => item.slug === chapter)
  if (!book || !page) return {}
  return { title: `${page.label}｜${book.title}`, description: `${book.title}：${page.label}。含完整正文、原图与资料引用，免费在线阅读。`, alternates: { canonical: absoluteUrl(`/whitepapers/${slug}/${chapter}`) } }
}

export default async function WhitepaperChapterPage({ params }: Props) {
  const { book: slug, chapter } = await params
  const book = getWhitepaper(slug), page = book?.pages.find((item) => item.slug === chapter)
  if (!book || !page) notFound()
  const index = book.pages.indexOf(page)
  const { html, toc } = await renderWhitepaperPage(book, page)
  const url = `/whitepapers/${slug}/${chapter}`
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Chapter", name: page.label, url: absoluteUrl(url), inLanguage: "zh-CN", isAccessibleForFree: true, isPartOf: { "@type": "Book", "@id": absoluteUrl(`/whitepapers/${slug}#book`), name: book.title }, author: { "@type": "Person", "@id": absoluteUrl("/#person"), name: "宏", url: absoluteUrl("/about") } }} />
    <JsonLd data={breadcrumbJsonLd([{ name: "首页", url: "/" }, { name: "白皮书", url: "/whitepapers" }, { name: book.title, url: `/whitepapers/${slug}` }, { name: page.label, url }])} />
    <WhitepaperReader book={{ slug, title: book.title, version: book.version, date: book.date, updated: book.updated }} page={page} groups={getWhitepaperGroups(book)} toc={toc} previous={book.pages[index - 1]} next={book.pages[index + 1]}>
      <div className="content-body wp-prose" dangerouslySetInnerHTML={{ __html: html }} />
    </WhitepaperReader>
  </>
}
