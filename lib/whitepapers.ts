import fs from "node:fs"
import path from "node:path"

import catalog from "@/content/whitepapers/index.json"
import { renderMarkdown } from "./markdown"
import { absoluteUrl } from "./utils"

export type WhitepaperPage = {
  slug: string
  title: string
  label: string
  kind: "chapter" | "appendix" | "introduction" | "case" | "scene"
  number: number | string
  part: string
  characters: number
  imageCount: number
}

export type Whitepaper = {
  slug: string
  title: string
  subtitle: string
  audience: string
  pitch: string
  color: string
  version: string
  date: string | null
  published: string
  updated?: string
  outcomes: string[]
  sourceFile: string
  pages: WhitepaperPage[]
}

export const whitepapers = catalog as Whitepaper[]

export const bookCoverTitles: Record<string, string[]> = {
  "wechat-store": ["微信小店", "开店与经营"],
  "wechat-ads": ["微信电商投手", "组合投放实战"],
  "ai-tools": ["AI工具", "上手与应用"],
  workbuddy: ["WorkBuddy", "办公实战"],
  "workbuddy-scenarios": ["WorkBuddy", "场景速查手册"],
  geo: ["企业GEO", "实战指南"]
}

export const bookCategories: Record<string, string> = {
  "wechat-store": "微信经营 / 基础篇",
  "wechat-ads": "微信经营 / 投放篇",
  "ai-tools": "AI应用 / 入门篇",
  workbuddy: "AI应用 / 办公篇",
  "workbuddy-scenarios": "AI应用 / 场景速查",
  geo: "GEO / 企业实践"
}

export const readingPaths: Record<string, string> = {
  "wechat-store": "首次开店先读第1—2章，再按第3—8章配置实际要用的后台功能；第9章梳理冷启动与日常安排，第10章查经营红线。",
  "wechat-ads": "先读第1—2章分清工具、核算成本；第3—6章按投放通道查操作；第7—10章看阶段策略、组合与案例；第11—13章用于风控、素材和异常排查。",
  "ai-tools": "先读第1—2章，学会选工具、提要求和检查成果；再按写作、资料、图像、视频、办公、编程或自动化任务选读。",
  workbuddy: "第一次使用先读第1—3章，完成安装与能力配置；再从第4章的30个案例中选一个工作任务动手，第5章用于团队落地与避坑。",
  "workbuddy-scenarios": "按日常办公、知识管理、内容创作、零代码与自动化、职能岗位、金融投研、教育教学、生活与企业应用八类查找。每个场景可独立阅读，先核对准备条件，再看流程与注意事项。",
  geo: "先读第1章理解GEO，第2章选定一个业务试点；第12章提供执行安排。开展过程中再回到内容、发布、监测和咨询承接章节。"
}

export function getWhitepaper(slug: string) {
  return whitepapers.find((book) => book.slug === slug)
}

export function getWhitepaperGroups(book: Whitepaper) {
  const ranges: Record<string, [number, string][]> = {
    "wechat-store": [[3, "开店准备"], [8, "商品与基础交易"], [11, "营销与增长工具"], [13, "体验、合规与数据"]],
    "wechat-ads": [[2, "判断与准备"], [5, "三种投放工具"], [8, "三种成交路径"], [12, "素材、数据与执行"]],
    "ai-tools": [[2, "选择与提要求"], [9, "按任务选工具"], [11, "案例与练习"]],
    workbuddy: [[9, "第一篇 · 使用手册"], [17, "第二篇 · 实战应用与案例"], [22, "第三篇 · 进阶方法"], [24, "第四篇 · 岗位与行业路线"]],
    geo: [[2, "理解与试点"], [5, "资料、问题与基线"], [8, "内容与发布"], [12, "监测、咨询与执行"]]
  }
  const groups: { title: string; pages: WhitepaperPage[] }[] = []
  for (const page of book.pages) {
    const title = page.kind === "introduction" ? "开始阅读" : page.kind === "appendix" ? "附录与常用资料" : page.part || ranges[book.slug]?.find(([max]) => Number(page.number) <= max)?.[1] || "正文目录"
    let group = groups.find((item) => item.title === title)
    if (!group) { group = { title, pages: [] }; groups.push(group) }
    group.pages.push(page)
  }
  return groups
}

export async function renderWhitepaperPage(book: Whitepaper, page: WhitepaperPage) {
  const markdown = fs.readFileSync(path.join(process.cwd(), "content", "whitepapers", book.slug, `${page.slug}.md`), "utf8")
  const html = await renderMarkdown(markdown)
  // Read IDs from the rendered HTML, including rehype-slug's duplicate suffixes.
  const toc = Array.from(html.matchAll(/<h([234])\s+id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g), (match) => ({
    id: match[2], level: Number(match[1]), text: match[3].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  }))
  return { html, toc }
}

export function whitepaperJsonLd(book: Whitepaper) {
  return {
    "@context": "https://schema.org", "@type": "Book", "@id": absoluteUrl(`/whitepapers/${book.slug}#book`),
    name: book.title, alternateName: book.sourceFile.replace(/\.docx$/, ""), description: book.subtitle,
    url: absoluteUrl(`/whitepapers/${book.slug}`), inLanguage: "zh-CN", bookFormat: "https://schema.org/EBook",
    version: book.version, datePublished: book.published, ...(book.updated ? { dateModified: book.updated } : {}), isAccessibleForFree: true,
    author: { "@type": "Person", "@id": absoluteUrl("/#person"), name: "宏", url: absoluteUrl("/about") },
    hasPart: book.pages.map((page) => ({ "@type": "Chapter", name: page.label, url: absoluteUrl(`/whitepapers/${book.slug}/${page.slug}`) }))
  }
}
