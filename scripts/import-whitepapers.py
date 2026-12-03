"""Import the five approved DOCX guides, retaining body order, media and links.

Run with the bundled Python runtime. Originals are read-only. The import report
checks text round trips per body block and byte hashes for every referenced image.
"""
from __future__ import annotations

import argparse
import collections
import hashlib
import html
from io import BytesIO
from html.parser import HTMLParser
import json
from pathlib import Path
import posixpath
import re
import xml.etree.ElementTree as ET
import zipfile
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
NS = {
    "w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
    "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    "a": "http://schemas.openxmlformats.org/drawingml/2006/main",
    "wp": "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
}
W = "{" + NS["w"] + "}"
R = "{" + NS["r"] + "}"


class TextExtractor(HTMLParser):
    def __init__(self, value):
        super().__init__()
        self.parts = []
        self.feed(value)

    def handle_data(self, value):
        self.parts.append(value)


def normalize(value):
    return re.sub(r"\s+", "", value.replace("**", ""))


def text(node):
    return "".join(n.text or "" for n in node.iter(W + "t"))


def plain_html(value):
    # Link written-out official URLs too, without altering their visible text.
    parts = []
    position = 0
    for match in re.finditer(r"https?://[^\s<>\u3000]+", value):
        url = match.group().rstrip('。，；、）】》"')
        parts.append(html.escape(value[position:match.start()]))
        parts.append(f'<a href="{html.escape(url, quote=True)}" target="_blank" rel="noreferrer">{html.escape(url)}</a>')
        position = match.start() + len(url)
    parts.append(html.escape(value[position:]))
    return "".join(parts)


def outline_sections(children, heading_level, meta):
    """Partition current Word exports using real outline levels, not printed TOCs."""
    sections, pending = [], []
    active = None
    part = ""
    in_toc = False
    included = []
    for node in children:
        if node.tag not in {W + "p", W + "tbl"}:
            continue
        label = text(node).strip() if node.tag == W + "p" else ""
        level = heading_level(node) if node.tag == W + "p" else 0
        if label in {"总目录", "全书总目录"} and level:
            in_toc = True
            active = None
            continue
        chapter = re.match(r"^第\s*(\d+)\s*章[\s：:｜　]*(.+)$", label) if level else None
        appendix = re.match(r"^附录\s*([A-Z])[\s：:｜　]*(.+)$", label) if level else None
        case = re.match(r"^案例\s*(\d+)[\s：:]+(.+)$", label) if level == 2 and meta["structure"] == "workbuddy-cases" else None
        scene = re.match(r"^场景\s*(\d+\.\d+)[\s：:]+(.+)$", label) if level == 3 and meta["structure"] == "scenes" else None
        is_part = bool(level and (re.match(r"^第[一二三四五六七八九十]+(?:篇|部分)", label) or (meta["structure"] == "scenes" and re.match(r"^[一二三四五六七八九十]+、", label)) or re.match(r"^附录[：:]", label)))
        if in_toc:
            if chapter or is_part:
                in_toc = False
            else:
                continue
        if not sections and not pending and not (level or scene):
            continue
        if is_part:
            part = label
            pending = [node]
            active = None
            included.append(node)
            continue
        if chapter or appendix or case or scene:
            if chapter:
                number = int(chapter[1])
                slug = meta["chapterSlugs"][number - 1]
                kind, title = "chapter", chapter[2]
                if meta["structure"] == "workbuddy-cases":
                    part = "入门与能力配置" if number <= 3 else "30个实战案例" if number == 4 else "团队落地与避坑"
            elif appendix:
                number = appendix[1]
                slug = meta.get("appendixSlugs", {}).get(number, f"appendix-{number.lower()}")
                kind, title = "appendix", appendix[2]
            elif case:
                number = int(case[1])
                slug, kind, title = f"case-{number:02d}", "case", case[2]
            else:
                number = scene[1]
                slug, kind, title = f"scene-{number.replace('.', '-')}", "scene", scene[2]
            active = {"slug": slug, "title": title.strip(), "label": label, "kind": kind, "number": number, "part": part, "headingLevel": level, "nodes": pending + [node]}
            pending = []
            sections.append(active)
        elif active is not None:
            active["nodes"].append(node)
        elif not sections and level and not pending:
            active = {"slug": "introduction", "title": label, "label": label, "kind": "introduction", "number": 0, "part": "开始阅读", "headingLevel": level, "nodes": [node]}
            sections.append(active)
        else:
            pending.append(node)
        included.append(node)
    if pending:
        raise ValueError(f"Unassigned body blocks: {meta['slug']}")
    if not sections or len({s["slug"] for s in sections}) != len(sections):
        raise ValueError(f"Missing or duplicate sections: {meta['slug']}")
    return sections, included


def import_book(source, meta):
    slug = meta["slug"]
    folder = ROOT / "content" / "whitepapers" / slug
    image_folder = ROOT / "public" / "images" / "whitepapers" / slug
    folder.mkdir(parents=True, exist_ok=True)
    image_folder.mkdir(parents=True, exist_ok=True)
    report = {"book": slug, "sourceFile": source.name, "textMismatches": [], "images": {}, "tables": 0, "bodyBlocks": 0, "externalLinks": 0}
    with zipfile.ZipFile(source) as archive:
        root = ET.fromstring(archive.read("word/document.xml"))
        styles_root = ET.fromstring(archive.read("word/styles.xml"))
        styles = {s.get(W + "styleId"): s.find("w:name", NS).get(W + "val") for s in styles_root.findall("w:style", NS) if s.find("w:name", NS) is not None}
        rels = {r.get("Id"): r.attrib for r in ET.fromstring(archive.read("word/_rels/document.xml.rels"))}
        numbering = {}
        numbering_starts = {}
        if "word/numbering.xml" in archive.namelist():
            nr = ET.fromstring(archive.read("word/numbering.xml"))
            abstract = {n.get(W + "abstractNumId"): n for n in nr.findall("w:abstractNum", NS)}
            for num in nr.findall("w:num", NS):
                aid = num.find("w:abstractNumId", NS).get(W + "val")
                for level in abstract[aid].findall("w:lvl", NS):
                    numbering[(num.get(W + "numId"), level.get(W + "ilvl"))] = level.find("w:numFmt", NS).get(W + "val")
                    start_node = level.find("w:start", NS)
                    numbering_starts[(num.get(W + "numId"), level.get(W + "ilvl"))] = int(start_node.get(W + "val")) if start_node is not None else 1

        def heading_level(p):
            outline = p.find("w:pPr/w:outlineLvl", NS)
            if outline is not None:
                return int(outline.get(W + "val")) + 1
            st = p.find("w:pPr/w:pStyle", NS)
            name = styles.get(st.get(W + "val"), "") if st is not None else ""
            match = re.match(r"heading\s*(\d+)", name, re.I)
            return int(match[1]) if match else 0

        children = list(root.find("w:body", NS))
        # Drop the cover and Word's printed TOC; the first genuine heading begins the text.
        start = next(i for i, n in enumerate(children) if n.tag == W + "p" and (heading_level(n) > 0 if meta.get("structure") else heading_level(n) == 1))
        sections = []
        active = None
        pending_part = []
        current_part = ""
        for node in (children[start:] if not meta.get("structure") else []):
            if node.tag not in {W + "p", W + "tbl"}:
                continue
            label = text(node).strip() if node.tag == W + "p" else ""
            level = heading_level(node) if node.tag == W + "p" else 0
            chapter = re.match(r"^第(\d+)章[\s｜　]*(.*)$", label) if level else None
            appendix = re.match(r"^附录\s*([A-Z])\s*[｜　]*(.*)$", label) if level == 1 else None
            if chapter or appendix:
                if chapter:
                    number = int(chapter[1])
                    page_slug = f"chapter-{number:02d}"
                    title = chapter[2].strip()
                    kind = "chapter"
                else:
                    number = appendix[1]
                    page_slug = f"appendix-{number.lower()}"
                    title = appendix[2].strip()
                    kind = "appendix"
                active = {"slug": page_slug, "title": title, "label": label, "kind": kind, "number": number, "part": current_part, "headingLevel": level, "nodes": pending_part + [node]}
                pending_part = []
                sections.append(active)
            elif level == 1 and re.match(r"^第[一二三四五六七八九十]+篇", label):
                current_part = label
                pending_part = [node]
                active = None
            elif active is None and not sections and level == 1:
                active = {"slug": "introduction", "title": label, "label": label, "kind": "introduction", "number": 0, "part": "开始阅读", "headingLevel": 1, "nodes": [node]}
                sections.append(active)
            elif active is not None:
                active["nodes"].append(node)
            else:
                pending_part.append(node)
        if pending_part:
            raise ValueError(f"Unassigned body blocks: {slug}")

        included_nodes = children[start:]
        if meta.get("structure"):
            sections, included_nodes = outline_sections(children, heading_level, meta)

        anchors = {}
        for section in sections:
            for node in section["nodes"]:
                for bookmark in node.iter(W + "bookmarkStart"):
                    name = bookmark.get(W + "name")
                    if name:
                        anchors[name] = section["slug"]

        used_image_refs = 0

        def inline(node, current_slug, alt=""):
            nonlocal used_image_refs
            if node.tag == W + "t":
                return plain_html((node.text or "").replace("**", ""))
            if node.tag == W + "tab":
                return " "
            if node.tag in {W + "br", W + "cr"}:
                return "<br>" if node.get(W + "type") != "page" else ""
            if node.tag == W + "bookmarkStart":
                name = node.get(W + "name", "")
                return f'<span id="word-{html.escape(name, quote=True)}"></span>' if name else ""
            if node.tag in {W + "del", W + "instrText", W + "pPr", W + "rPr"}:
                return ""
            if node.tag == W + "drawing":
                images = []
                for blip in node.findall(".//a:blip", NS):
                    rid = blip.get(R + "embed")
                    if rid not in rels:
                        raise ValueError(f"Unresolved image: {slug}/{rid}")
                    target = posixpath.normpath(posixpath.join("word", rels[rid]["Target"]))
                    raw = archive.read(target)
                    name = (hashlib.sha256(raw).hexdigest()[:12] + "-" if meta.get("structure") else "") + Path(target).name
                    with Image.open(BytesIO(raw)) as original_image:
                        width, height = original_image.size
                    (image_folder / name).write_bytes(raw)
                    report["images"][name] = hashlib.sha256(raw).hexdigest()
                    used_image_refs += 1
                    props = node.find(".//wp:docPr", NS)
                    description = alt or (props.get("descr", "") if props is not None else "") or f'{meta["title"]}操作示意图'
                    images.append(f'<img src="/images/whitepapers/{slug}/{name}" alt="{html.escape(description, quote=True)}" width="{width}" height="{height}" loading="lazy" decoding="async">')
                return "".join(images)
            if node.tag == W + "hyperlink":
                # Rendering text inside links must not nest automatically linked URLs.
                label = html.escape(text(node).replace("**", ""))
                rid = node.get(R + "id")
                anchor = node.get(W + "anchor")
                if rid and rid in rels:
                    url = rels[rid]["Target"]
                    if re.match(r"^(https?://|mailto:)", url):
                        report["externalLinks"] += 1
                        return f'<a href="{html.escape(url, quote=True)}" target="_blank" rel="noreferrer">{label}</a>'
                if anchor in anchors:
                    url = f'/whitepapers/{slug}/{anchors[anchor]}#word-{anchor}'
                    return f'<a href="{html.escape(url, quote=True)}">{label}</a>'
                return label
            result = "".join(inline(c, current_slug, alt) for c in node)
            if node.tag == W + "r":
                if node.find("w:rPr/w:b", NS) is not None:
                    result = f"<strong>{result}</strong>"
                va = node.find("w:rPr/w:vertAlign", NS)
                if va is not None and va.get(W + "val") == "superscript":
                    result = f"<sup>{result}</sup>"
            return result

        def paragraph(node, section, alt=""):
            content = inline(node, section["slug"], alt)
            if not text(node).strip() and not node.findall(".//w:drawing", NS):
                return content if 'id="word-' in content else ""
            level = heading_level(node)
            if level:
                # Chapters have a page-level H1. Normalize inner levels across all books.
                inner_level = min(4, max(2, level - section["headingLevel"] + 1))
                return f"<h{inner_level}>{content}</h{inner_level}>"
            return f"<p>{content}</p>"

        def table(node, section):
            rows = []
            for row_index, row in enumerate(node.findall("w:tr", NS)):
                cells = []
                tag = "th" if row_index == 0 else "td"
                for cell in row.findall("w:tc", NS):
                    value = "".join(paragraph(p, section) for p in cell.findall("w:p", NS))
                    cells.append(f'<{tag}{" scope=\"col\"" if tag == "th" else ""}>{value}</{tag}>')
                rows.append("<tr>" + "".join(cells) + "</tr>")
            return '<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead>' + rows[0] + "</thead><tbody>" + "".join(rows[1:]) + "</tbody></table></div>"

        list_counters = collections.Counter()
        for section in sections:
            blocks = []
            list_open = None
            list_tag = ""
            image_before = used_image_refs
            for index, node in enumerate(section["nodes"]):
                # Skip exactly the page title, while retaining part introductions.
                if node.tag == W + "p" and text(node).strip() == section["label"]:
                    continue
                numpr = node.find("w:pPr/w:numPr", NS) if node.tag == W + "p" else None
                if numpr is None and list_open:
                    blocks.append(f"</{list_tag}>")
                    list_open = None
                if node.tag == W + "tbl":
                    rendered = table(node, section)
                    report["tables"] += 1
                else:
                    following = section["nodes"][index + 1] if index + 1 < len(section["nodes"]) else None
                    caption = text(following).strip() if following is not None and following.tag == W + "p" and re.match(r"^图\s*\d", text(following).strip()) else ""
                    if numpr is not None:
                        num_id = numpr.find("w:numId", NS).get(W + "val")
                        ilvl_node = numpr.find("w:ilvl", NS)
                        ilvl = ilvl_node.get(W + "val") if ilvl_node is not None else "0"
                        fmt = numbering.get((num_id, ilvl), "bullet")
                        if fmt not in {"bullet", "decimal", "lowerLetter", "upperLetter", "lowerRoman", "upperRoman"} or ilvl != "0":
                            raise ValueError("Unexpected list format or nesting")
                        identity = ("bullet", ilvl) if fmt == "bullet" else (num_id, ilvl)
                        if list_open != identity:
                            if list_open:
                                blocks.append(f"</{list_tag}>")
                            list_tag = "ul" if fmt == "bullet" else "ol"
                            start_attr = f' start="{list_counters[(num_id, ilvl)] + numbering_starts.get((num_id, ilvl), 1)}"' if list_tag == "ol" else ""
                            type_attr = f' type="{dict(lowerLetter="a", upperLetter="A", lowerRoman="i", upperRoman="I")[fmt]}"' if fmt not in {"bullet", "decimal"} else ""
                            blocks.append(f"<{list_tag}{start_attr}{type_attr}>")
                            list_open = identity
                        list_counters[(num_id, ilvl)] += 1
                        rendered = f'<li>{inline(node, section["slug"], caption)}</li>'
                    else:
                        rendered = paragraph(node, section, caption)
                before = normalize(text(node))
                after = normalize("".join(TextExtractor(rendered).parts))
                if before != after:
                    report["textMismatches"].append({"page": section["slug"], "source": before[:160], "output": after[:160]})
                blocks.append(rendered)
                report["bodyBlocks"] += 1
            if list_open:
                blocks.append(f"</{list_tag}>")
            content = "\n\n".join(b for b in blocks if b)
            (folder / f'{section["slug"]}.md').write_text(content + "\n", encoding="utf-8")
            section["characters"] = len("".join(TextExtractor(content).parts))
            section["imageCount"] = used_image_refs - image_before
            del section["nodes"]
            del section["headingLevel"]

        report["imageReferences"] = used_image_refs
        report["sourceBodyImageReferences"] = sum(len(n.findall(".//a:blip", NS)) for n in included_nodes)
        report["sourceBodyTables"] = sum(n.tag == W + "tbl" for n in included_nodes)
        if report["textMismatches"] or report["sourceBodyImageReferences"] != used_image_refs or report["sourceBodyTables"] != report["tables"]:
            raise ValueError(json.dumps(report, ensure_ascii=False))
    result = {k: v for k, v in meta.items() if k not in {"chapters", "source", "structure", "chapterSlugs", "appendixSlugs"}}
    result.update({"sourceFile": source.name, "published": meta.get("published", "2026-10-13"), "pages": sections})
    return result, report


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", type=Path, required=True)
    parser.add_argument("--book", help="Import one approved book first")
    parser.add_argument("--manifest", type=Path, help="Merge only the books in this update manifest")
    args = parser.parse_args()
    approved = json.loads((args.manifest or ROOT / "design-references" / "whitepaper-library" / "book-data.json").read_text(encoding="utf-8"))
    target = ROOT / "content" / "whitepapers"
    target.mkdir(parents=True, exist_ok=True)
    books, reports = [], []
    for meta in approved:
        if args.book and meta["slug"] != args.book:
            continue
        filename = meta.get("sourceFile") or meta["source"].replace("\\", "/").rsplit("/", 1)[-1]
        if args.manifest:
            existing = json.loads((target / "index.json").read_text(encoding="utf-8"))
            old_book = next((b for b in existing if b["slug"] == meta["slug"]), None)
            meta["published"] = old_book["published"] if old_book else meta["updated"]
        book, report = import_book(args.source / filename, meta)
        books.append(book)
        reports.append(report)
        print(meta["slug"], len(book["pages"]), "pages;", report["imageReferences"], "images;", report["tables"], "tables; text matches")
    if not args.book:
        if args.manifest:
            existing = json.loads((target / "index.json").read_text(encoding="utf-8"))
            updates = {b["slug"]: b for b in books}
            books = [updates.pop(b["slug"], b) for b in existing]
            for book in updates.values():
                index = next(i for i, b in enumerate(books) if b["slug"] == "workbuddy") + 1
                books.insert(index, book)
            old_reports = json.loads((ROOT / "docs/whitepapers/import-report.json").read_text(encoding="utf-8"))
            revised = {r["book"]: r for r in reports}
            reports = [revised[b["slug"]] if b["slug"] in revised else next(r for r in old_reports if r["book"] == b["slug"]) for b in books]
        (target / "index.json").write_text(json.dumps(books, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        report_dir = ROOT / "docs" / "whitepapers"
        report_dir.mkdir(parents=True, exist_ok=True)
        (report_dir / "import-report.json").write_text(json.dumps(reports, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
