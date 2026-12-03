"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, Copy, Menu, X, ZoomIn } from "lucide-react"

import type { WhitepaperPage } from "@/lib/whitepapers"
import { READING_EVENT, readingKey, readPosition, type ReadingPosition } from "./ReadingContinue"
import { BookDates } from "./BookDetails"

type Toc = { id: string; text: string; level: number }
type Group = { title: string; pages: WhitepaperPage[] }
type Props = { book: { slug: string; title: string; version: string; date: string | null; updated?: string }; page: WhitepaperPage; groups: Group[]; toc: Toc[]; previous?: WhitepaperPage; next?: WhitepaperPage; children: ReactNode }

export function WhitepaperReader({ book, page, groups, toc, previous, next, children }: Props) {
  const [drawer, setDrawer] = useState(false)
  const [large, setLarge] = useState(false)
  const [warm, setWarm] = useState(false)
  const [focus, setFocus] = useState(false)
  const [active, setActive] = useState("")
  const [zoom, setZoom] = useState<{ src: string; alt: string; width: number; height: number } | null>(null)
  const [notice, setNotice] = useState("")
  const root = useRef<HTMLDivElement>(null)
  const article = useRef<HTMLElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDivElement>(null)
  const imageDialog = useRef<HTMLDialogElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const imageTrigger = useRef<HTMLElement | null>(null)

  useEffect(() => {
    let frame = 0
    let saveTimer = 0
    let lastSave = 0
    let lastAnchor = ""
    let restored = false
    const body = article.current
    if (!body) return
    const headings = Array.from(body.querySelectorAll<HTMLElement>("h2[id], h3[id], h4[id]"))
    const sidebar = root.current?.querySelector<HTMLElement>(".wp-sidebar")
    const selected = sidebar?.querySelector<HTMLElement>('a[aria-current="page"]')
    if (sidebar && selected) sidebar.scrollTop += selected.getBoundingClientRect().top - sidebar.getBoundingClientRect().top - sidebar.clientHeight / 3
    const save = () => {
      if (!restored) return
      const offset = Math.max(0, window.scrollY - body.offsetTop)
      const position: ReadingPosition = { page: page.slug, title: page.label, anchor: lastAnchor, offset, version: book.version }
      try { localStorage.setItem(readingKey(book.slug), JSON.stringify(position)); window.dispatchEvent(new Event(READING_EVENT)) } catch { /* Reading remains available without storage. */ }
    }
    const measure = () => {
      const total = body.offsetHeight - window.innerHeight + 140
      const percentage = total > 0 ? Math.min(100, Math.max(0, (window.scrollY - body.offsetTop + 140) / total * 100)) : 100
      if (progress.current) progress.current.style.width = `${percentage}%`
      const current = [...headings].reverse().find((heading) => heading.getBoundingClientRect().top <= 190)
      lastAnchor = current?.id || ""
      setActive(lastAnchor)
      if (Date.now() - lastSave > 800) { save(); lastSave = Date.now() }
    }
    const scroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
      window.clearTimeout(saveTimer)
      saveTimer = window.setTimeout(save, 200)
    }
    // Restore only an explicit continue action; ordinary chapter links start normally.
    const saved = readPosition(book.slug)
    if (new URLSearchParams(location.search).has("resume") && saved?.page === page.slug && saved.version === book.version) {
      requestAnimationFrame(() => {
        const target = saved.anchor ? document.getElementById(saved.anchor) : null
        if (target) target.scrollIntoView({ behavior: "instant", block: "start" })
        else window.scrollTo({ top: Math.min(body.offsetTop + saved.offset, document.documentElement.scrollHeight - innerHeight), behavior: "instant" })
        restored = true
        measure()
      })
    } else { restored = true; measure() }
    window.addEventListener("scroll", scroll, { passive: true })
    window.addEventListener("resize", scroll)
    window.addEventListener("pagehide", save)
    return () => { save(); cancelAnimationFrame(frame); window.clearTimeout(saveTimer); window.removeEventListener("scroll", scroll); window.removeEventListener("resize", scroll); window.removeEventListener("pagehide", save) }
  }, [book.slug, book.version, page.slug, page.label])

  useEffect(() => {
    if (!drawer) return
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const panel = dialog.current
    const trigger = menuButton.current
    panel?.querySelector<HTMLButtonElement>("button")?.focus()
    const trap = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawer(false)
      if (event.key !== "Tab" || !panel) return
      const controls = Array.from(panel.querySelectorAll<HTMLElement>('a[href],button:not([disabled])'))
      const first = controls[0], last = controls[controls.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }
    window.addEventListener("keydown", trap)
    return () => { document.body.style.overflow = oldOverflow; window.removeEventListener("keydown", trap); trigger?.focus() }
  }, [drawer])

  useEffect(() => {
    if (zoom) imageDialog.current?.showModal()
  }, [zoom])

  useEffect(() => {
    // Enhance server-rendered images; the originals stay readable without JS.
    const images = Array.from(article.current?.querySelectorAll<HTMLImageElement>(".wp-prose img") || [])
    const open = (image: HTMLImageElement) => { imageTrigger.current = image; setZoom({ src: image.getAttribute("src")!, alt: image.alt, width: image.naturalWidth || image.width, height: image.naturalHeight || image.height }) }
    const cleanups = images.map((image) => {
      image.tabIndex = 0
      image.setAttribute("role", "button")
      image.setAttribute("aria-label", `放大查看：${image.alt}`)
      const click = () => open(image)
      const key = (event: KeyboardEvent) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(image) } }
      image.addEventListener("click", click); image.addEventListener("keydown", key)
      return () => { image.removeEventListener("click", click); image.removeEventListener("keydown", key) }
    })
    return () => cleanups.forEach((cleanup) => cleanup())
  }, [page.slug, book.slug])

  const copy = async () => {
    try { await navigator.clipboard.writeText(article.current?.querySelector(".wp-prose")?.textContent || ""); setNotice("本章文字已复制") }
    catch { setNotice("暂时无法自动复制，请选择正文复制") }
    window.setTimeout(() => setNotice(""), 3000)
  }
  const closeZoom = () => { imageDialog.current?.close(); setZoom(null); imageTrigger.current?.focus() }
  const chapterNav = () => <nav aria-label="本书章节">{groups.map((group) => <section key={group.title}><h2>{group.title}</h2><ol>{group.pages.map((item) => <li key={item.slug}><Link href={`/whitepapers/${book.slug}/${item.slug}`} aria-current={page.slug === item.slug ? "page" : undefined} onClick={() => setDrawer(false)}>{item.label}</Link></li>)}</ol></section>)}</nav>

  return (
    <div ref={root} className={`wp-reader ${large ? "wp-large" : ""} ${warm ? "wp-warm" : ""} ${focus ? "wp-focused" : ""}`}>
      <div className="wp-reader-toolbar"><div className="wp-reader-toolbar-inner">
        <Link className="wp-back" href={`/whitepapers/${book.slug}`}><ArrowLeft size={15} /><span>{book.title}</span></Link>
        <div className="wp-reader-controls">
          <button ref={menuButton} className="wp-mobile-directory" aria-expanded={drawer} aria-controls="whitepaper-directory" onClick={() => setDrawer(true)}><Menu size={17} /><span>目录</span></button>
          <button aria-pressed={large} onClick={() => setLarge(!large)}>字号 A{large ? "−" : "+"}</button>
          <button aria-pressed={warm} onClick={() => setWarm(!warm)}>纸色</button>
          <button className="wp-desktop-focus" aria-pressed={focus} onClick={() => setFocus(!focus)}>专注阅读</button>
        </div>
      </div><div ref={progress} className="wp-progress" /></div>
      <div className="wp-reader-grid">
        <aside className="wp-sidebar"><Link className="wp-sidebar-title" href={`/whitepapers/${book.slug}`}><BookOpen size={17} />本书目录</Link>{chapterNav()}</aside>
        <article ref={article} className="wp-reader-article" id="reading-content">
          <p className="wp-category">{page.kind === "chapter" ? `第 ${page.number} 章` : page.kind === "appendix" ? `附录 ${page.number}` : page.kind === "case" ? `实战案例 ${page.number}` : page.kind === "scene" ? `应用场景 ${page.number}` : "阅读导引"}</p>
          <h1>{page.title}</h1>
          <p className="wp-meta">宏 / 编写 · {book.version}<br /><BookDates book={book} /> · 约{Math.max(1, Math.ceil(page.characters / 450))}分钟阅读</p>
          <div className="wp-reading-note"><span>支持点击图片放大、横向滚动表格。</span><button onClick={copy}><Copy size={14} />复制本章文字</button></div>
          <div className="wp-copy-status" role="status" aria-live="polite">{notice}</div>
          {children}
          <div className="wp-chapter-source"><p>宏个人编写与整理 · {book.title} · {book.version}</p><p><BookDates book={book} />。文中的来源、示例与案例表述按原稿保留；网页整理不代表对其中的效果数据重新做过核验。平台规则与产品能力更新时，请核对对应官方入口。</p><p>阅读位置仅保存在当前浏览器，不跨设备同步。<Link href="/about#contact">有具体问题，联系宏 ↗</Link></p></div>
          <nav className="wp-page-nav" aria-label="上下章">
            {previous ? <Link href={`/whitepapers/${book.slug}/${previous.slug}`}><span><ChevronLeft size={15} />上一篇</span><strong>{previous.label}</strong></Link> : <Link href={`/whitepapers/${book.slug}`}><span>← 返回本书</span><strong>导读与完整目录</strong></Link>}
            {next ? <Link href={`/whitepapers/${book.slug}/${next.slug}`}><span>下一篇<ChevronRight size={15} /></span><strong>{next.label}</strong></Link> : <Link href="/whitepapers"><span>继续探索 ↗</span><strong>看看其他实战指南</strong></Link>}
          </nav>
        </article>
        <aside className="wp-page-toc"><p>本页内容</p><nav aria-label="本页小节">{toc.map((item) => <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined} className={item.level > 2 ? "wp-subheading" : ""}>{item.text}</a>)}</nav><a href="#reading-content">↑ 返回章首</a></aside>
      </div>
      {drawer && <div className="wp-drawer" onClick={(event) => { if (event.target === event.currentTarget) setDrawer(false) }}><div id="whitepaper-directory" ref={dialog} className="wp-drawer-panel" role="dialog" aria-modal="true" aria-label={`${book.title}章节目录`}><button className="wp-drawer-close" onClick={() => setDrawer(false)}><span>章节目录</span><X size={20} /></button>{chapterNav()}</div></div>}
      <dialog ref={imageDialog} className="wp-image-dialog" aria-label="原图预览" onCancel={() => setZoom(null)} onClose={() => { setZoom(null); imageTrigger.current?.focus() }} onClick={(event) => { if (event.target === event.currentTarget) closeZoom() }}>
        <button className="wp-image-close" onClick={closeZoom} aria-label="关闭原图"><X size={24} /></button>
        {zoom && <div className="wp-image-content"><p><ZoomIn size={16} />{zoom.alt}</p><a href={zoom.src} target="_blank" rel="noreferrer">在新窗口查看原始尺寸 ↗</a><Image src={zoom.src} alt={zoom.alt} width={zoom.width} height={zoom.height} unoptimized /></div>}
      </dialog>
    </div>
  )
}
