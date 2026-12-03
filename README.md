# 宏的微信生态实战笔记

个人品牌 + 微信生态知识库 + GEO 内容资产站。

## 技术栈

- Next.js App Router
- TypeScript
- Tailwind CSS
- Markdown 内容管理
- 静态生成优先

## 本地开发

```bash
npm install
npm run dev
```

## 内容管理

文章放在 `content/articles`，知识库配置集中在 `lib/constants.ts`，案例内容放在 `content/cases`。

白皮书目录与元信息位于 `content/whitepapers/index.json`，完整正文按书籍与章节放在 `content/whitepapers/{book}`，原始图片放在 `public/images/whitepapers/{book}`。页面为 `/whitepapers`、`/whitepapers/{book}` 与 `/whitepapers/{book}/{chapter}`；资料核对日期与网页发布日期分开保存。

重新导入已确认的五份源稿：使用带 Pillow 的 Python 运行 `scripts/import-whitepapers.py --source <DOCX目录>`。先用 `--book workbuddy` 验证一册，再全量导入；脚本检查逐块文字往返、正文表格数量、图片引用数量，并记录原始图片 SHA-256 到 `docs/whitepapers/import-report.json`。更新源稿前，先核对对外名称、版本与章节变化；不要用文件导入日期覆盖资料核对日期。

2026-12新版优先使用增量清单：`python scripts/import-whitepapers.py --source D:/Downloads --manifest content/whitepapers/source-updates.json`，只更新清单中的书籍，并保留其他目录和首次上线日期。新稿未给出核对日期时保持为空，网页整理日期写入`updated`。改版前的章节地址在`content/whitepapers/legacy-redirects.json`中维护永久跳转，新增章节不要复用旧主题不同的链接。
