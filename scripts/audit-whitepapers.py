"""Check every published guide page against the imported body, assets and links."""
from concurrent.futures import ThreadPoolExecutor
import argparse
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]


class Page(HTMLParser):
    def __init__(self, source, scoped=False):
        super().__init__()
        self.depth = 0
        self.scoped = scoped
        self.parts, self.images, self.links, self.ids = [], [], [], []
        self.tables = 0
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if self.scoped and tag == "div" and "wp-prose" in attrs.get("class", "").split():
            self.depth = 1
        elif self.depth and tag not in {"img", "br", "hr", "input", "meta", "link", "source", "wbr"}:
            self.depth += 1
        if not self.scoped or self.depth:
            if "id" in attrs:
                self.ids.append(attrs["id"])
            if tag == "a":
                self.links.append(attrs.get("href", ""))
            if tag == "img":
                self.images.append(attrs["src"])
            if tag == "table":
                self.tables += 1

    def handle_endtag(self, tag):
        if self.depth:
            self.depth -= 1

    def handle_data(self, data):
        if not self.scoped or self.depth:
            self.parts.append(data)


def normalized(parts):
    return re.sub(r"\s+", "", "".join(parts).replace("**", ""))


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--base", default="http://127.0.0.1:3004")
    parser.add_argument("--report", type=Path, default=ROOT / "docs/whitepapers/content-verification.json")
    args = parser.parse_args()
    catalog = json.loads((ROOT / "content/whitepapers/index.json").read_text(encoding="utf-8"))
    tasks = [(book, page) for book in catalog for page in book["pages"]]

    def check(task):
        book, page = task
        route = f'/whitepapers/{book["slug"]}/{page["slug"]}'
        with urlopen(args.base.rstrip("/") + route, timeout=45) as response:
            assert response.status == 200, route
            output = Page(response.read().decode("utf-8"), scoped=True)
        source = Page((ROOT / "content/whitepapers" / book["slug"] / f'{page["slug"]}.md').read_text(encoding="utf-8"))
        assert normalized(source.parts) == normalized(output.parts), f"Text changed during rendering: {route}"
        assert source.images == output.images, f"Image order: {route}"
        assert source.tables == output.tables, f"Table count: {route}"
        assert source.links == output.links or all(link in output.links for link in source.links), f"Lost source links: {route}"
        assert len(output.ids) == len(set(output.ids)), f"Duplicate heading/bookmark IDs: {route}"
        return {"route": route, "characters": len(normalized(source.parts)), "images": len(output.images), "tables": output.tables, "ids": output.ids, "links": output.links}

    with ThreadPoolExecutor(max_workers=6) as pool:
        results = list(pool.map(check, tasks))
    targets = {result["route"]: result for result in results}
    checked_anchors = 0
    for result in results:
        for link in result["links"]:
            parsed = urlsplit(link)
            if parsed.scheme or parsed.netloc:
                continue
            target_path = parsed.path or result["route"]
            if target_path.startswith("/whitepapers/") and parsed.fragment:
                assert target_path in targets, f"Unknown linked chapter: {link}"
                assert unquote(parsed.fragment) in targets[target_path]["ids"], f"Broken section anchor: {result['route']} => {link}"
                checked_anchors += 1
    imports = json.loads((ROOT / "docs/whitepapers/import-report.json").read_text(encoding="utf-8"))
    asset_count = 0
    for book in imports:
        for filename, expected in book["images"].items():
            asset = ROOT / "public/images/whitepapers" / book["book"] / filename
            assert hashlib.sha256(asset.read_bytes()).hexdigest() == expected, str(asset)
            with urlopen(args.base.rstrip("/") + f'/images/whitepapers/{book["book"]}/{filename}', timeout=45) as response:
                assert hashlib.sha256(response.read()).hexdigest() == expected, f"Served image changed: {filename}"
            asset_count += 1
    redirects = json.loads((ROOT / "content/whitepapers/legacy-redirects.json").read_text(encoding="utf-8"))
    def check_redirect(item):
        with urlopen(args.base.rstrip("/") + item["source"], timeout=45) as response:
            assert urlsplit(response.url).path == item["destination"], f"Legacy URL failed: {item}"
    with ThreadPoolExecutor(max_workers=6) as pool:
        list(pool.map(check_redirect, redirects))
    report = {"status": "passed", "base": args.base, "pages": len(results), "mainChapters": sum(page["kind"] == "chapter" for _, page in tasks), "cases": sum(page["kind"] == "case" for _, page in tasks), "scenes": sum(page["kind"] == "scene" for _, page in tasks), "legacyRedirects": len(redirects), "bodyTextCharacters": sum(result["characters"] for result in results), "imageReferences": sum(result["images"] for result in results), "originalAssetsVerified": asset_count, "tables": sum(result["tables"] for result in results), "checkedSectionAnchors": checked_anchors, "checks": ["every chapter served HTTP 200", "all rendered body text matches import", "image and table order/counts", "original image hashes over HTTP", "source hyperlinks retained", "unique and resolvable section IDs", "all legacy URLs resolve to their mapped replacement"]}
    args.report.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False))


if __name__ == "__main__":
    main()
