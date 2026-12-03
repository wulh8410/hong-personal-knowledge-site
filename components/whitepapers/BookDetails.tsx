import type { Whitepaper } from "@/lib/whitepapers"

export function BookExtent({ book }: { book: Whitepaper }) {
  const chapters = book.pages.filter((page) => page.kind === "chapter").length
  const cases = book.pages.filter((page) => page.kind === "case").length
  const scenes = book.pages.filter((page) => page.kind === "scene").length
  const appendices = book.pages.filter((page) => page.kind === "appendix").length
  return <>{[chapters ? `${chapters}章` : "", cases ? `${cases}个案例` : "", scenes ? `${scenes}个场景` : "", appendices ? `${appendices}份附录` : ""].filter(Boolean).join(" · ")}</>
}

export function BookDates({ book }: { book: Pick<Whitepaper, "date" | "updated"> }) {
  return <>{book.date ? <>资料核对 <time className="whitespace-nowrap" dateTime={book.date}>{book.date}</time></> : <>源稿未标注资料核对日期</>}{book.updated && <> · 网页更新 <time className="whitespace-nowrap" dateTime={book.updated}>{book.updated}</time></>}</>
}
