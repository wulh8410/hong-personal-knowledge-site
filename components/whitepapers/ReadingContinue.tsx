"use client"

import Link from "next/link"
import { useSyncExternalStore } from "react"

export const READING_EVENT = "hong-whitepaper-reading-change"
export const readingKey = (book: string) => `hong-whitepapers-v1:${book}`

export type ReadingPosition = { page: string; title: string; anchor: string; offset: number; version: string }

export function readPosition(book: string): ReadingPosition | null {
  try { return JSON.parse(localStorage.getItem(readingKey(book)) || "null") } catch { return null }
}

export function ReadingContinue({ book, version, pages }: { book: string; version: string; pages: string[] }) {
  const raw = useSyncExternalStore(
    (notify) => { window.addEventListener(READING_EVENT, notify); window.addEventListener("storage", notify); return () => { window.removeEventListener(READING_EVENT, notify); window.removeEventListener("storage", notify) } },
    () => { try { return localStorage.getItem(readingKey(book)) } catch { return null } },
    () => null
  )
  let position: ReadingPosition | null = null
  try { position = raw ? JSON.parse(raw) : null } catch { /* Invalid or unavailable browser storage is optional. */ }
  if (!position || position.version !== version || !pages.includes(position.page)) return null
  const suffix = position.anchor ? `#${encodeURIComponent(position.anchor)}` : ""
  return <Link href={`/whitepapers/${book}/${position.page}?resume=1${suffix}`} className="wp-continue">继续阅读：{position.title} <span>↗</span></Link>
}
