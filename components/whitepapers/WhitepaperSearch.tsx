"use client"

import Link from "next/link"
import { useState } from "react"
import { Search } from "lucide-react"

export function WhitepaperSearch({ entries }: { entries: { title: string; book: string; href: string }[] }) {
  const [query, setQuery] = useState("")
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean)
  const results = words.length ? entries.filter((entry) => words.every((word) => `${entry.title} ${entry.book}`.toLocaleLowerCase().includes(word))) : []
  return (
    <div className="wp-search">
      <label htmlFor="whitepaper-search"><Search size={18} /><span className="sr-only">搜索书名或章节</span></label>
      <input id="whitepaper-search" value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="搜索书名或章节，如：售后、PPT、预算" autoComplete="off" />
      {words.length > 0 && <div className="wp-search-results"><p role="status">找到 {results.length} 个结果</p><ul>{results.slice(0, 20).map((entry) => <li key={entry.href}><Link href={entry.href}><strong>{entry.title}</strong><span>{entry.book}</span></Link></li>)}</ul>{results.length > 20 && <p>显示前20条，可增加关键词缩小范围。</p>}</div>}
    </div>
  )
}
