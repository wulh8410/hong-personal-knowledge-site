import Link from "next/link"
import type { CSSProperties } from "react"
import { ArrowUpRight } from "lucide-react"

import { bookCategories, bookCoverTitles, whitepapers, type Whitepaper } from "@/lib/whitepapers"
import { BookDates, BookExtent } from "./BookDetails"

export function BookCover({ book }: { book: Whitepaper }) {
  const index = whitepapers.findIndex((item) => item.slug === book.slug)
  return (
    <div className="wp-cover" style={{ "--book-tone": book.color } as CSSProperties} aria-hidden="true">
      <span className="wp-cover-series">宏的实战指南</span>
      <span className="wp-cover-number">0{index + 1}</span>
      <span className={`wp-cover-title ${book.slug.startsWith("workbuddy") ? "wp-cover-workbuddy" : ""}`}>
        {bookCoverTitles[book.slug].map((line) => <span key={line}>{line}</span>)}
      </span>
      <span className="wp-cover-footer"><span>宏 / 编写</span><span>{book.version}</span></span>
    </div>
  )
}

export function BookRow({ book, compact = false }: { book: Whitepaper; compact?: boolean }) {
  const Heading = compact ? "h3" : "h2"
  return (
    <article id={`book-${book.slug}`} className={`wp-book-row ${compact ? "wp-book-row-compact" : ""}`} style={{ "--book-tone": book.color } as CSSProperties}>
      <BookCover book={book} />
      <div className="min-w-0">
        <p className="wp-category">{bookCategories[book.slug]}</p>
        <Heading className="wp-book-title"><Link href={`/whitepapers/${book.slug}`}>{book.title}</Link></Heading>
        <p className="wp-book-subtitle">{book.subtitle}</p>
        {!compact && <>
          <p className="wp-audience">适合谁读 / {book.audience}</p>
          <ul className="wp-benefits">{book.outcomes.map((item) => <li key={item}>{item}</li>)}</ul>
          <p className="wp-meta"><BookExtent book={book} /> · {book.version}<br /><BookDates book={book} /></p>
        </>}
        <div className="wp-actions">
          <Link className={compact ? "wp-link" : "wp-button"} href={`/whitepapers/${book.slug}`}>进入阅读 <ArrowUpRight size={16} /></Link>
          {!compact && <Link className="wp-link" href={`/whitepapers/${book.slug}#chapters`}>查看目录 ↓</Link>}
        </div>
      </div>
    </article>
  )
}
