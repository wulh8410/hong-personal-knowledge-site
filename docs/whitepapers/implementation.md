# 白皮书正式实现与维护

用户于2026-10-13确认展示方案，并授权完整开发、提交与部署。

主页在「懂技术，也懂运营」之后展示五本独立入口。新增顶栏、页脚入口与 `/whitepapers`书架、五个导读目录页、97个全文阅读页。五本主章数依次为13、12、11、24、12，包含20份附录、5份阅读导引。

已提供：章节与书名搜索、分组目录、本页小节导航、上下篇、手机目录抽屉、18/20px字号、纸色、桌面专注阅读、原图预览、复制本章文字、打印样式、同浏览器小节级继续阅读。宽表只在局部横向滚动。阅读内容、来源链接、图片与章节跳转在禁用JavaScript时仍可用。

网页首次发布日期为2026-10-13，资料核对日期各自保留。原稿未经改写，原图未经重绘或压缩。站点元信息、面包屑、Book/Chapter结构化数据、站点地图和llms.txt均包含新栏目。

## 内容完整性

`scripts/import-whitepapers.py`逐块检查源XML文字与导出正文相同，保留段落/表格/图片原有顺序、超链接和列表编号。原稿的前置印刷目录替换为网站导航；真实导读、篇章导语、正文和附录全部导入。WorkBuddy的“篇/章”标题层级与其他四本不同，单独识别。

导入结果：212445个去空白正文字符、211处图片引用、210个原始图片文件、88张表格。`docs/whitepapers/import-report.json`记录图片SHA-256及源/输出计数，`content-verification.json`记录97页HTTP正文、图片字节与760处小节锚点核验。

## 验证

- `npm run lint`
- `npm run build`（219个全站静态页面生成）
- `python scripts/audit-whitepapers.py --base http://127.0.0.1:3005`
- `node scripts/verify-whitepaper-ui.mjs`（需设置PLAYWRIGHT_MODULE或安装Playwright；可用CHROME_PATH指定浏览器，可用WHITEPAPER_BASE_URL指定验收站点）

桌面1440×1000与手机390×844通过真实浏览器交互检查；结果及截图位于 `verification`。检查包含搜索、五本目录、阅读偏好、复制、图片放大与Esc关闭、目录抽屉、局部宽表滚动、小节继续阅读、无JavaScript正文与翻页。

读取位置仅保存在当前浏览器，可清除浏览器站点数据删除。书架搜索不发送关键词；隐私说明已更新。

## 发布

仓库：`wulh8410/hong-personal-knowledge-site`，分支：`main`。推送触发既有Vercel Production集成，完成后检查对应提交的GitHub Vercel状态、Production部署状态和 `https://hong1234.com/whitepapers`，并检查首页、五本导读、完整章节与图片。未经核验的旧部署状态不能作为本次上线证据。

首版不提供账号同步、评论、付费阅读、PDF下载或AI陪读。原DOCX继续留在用户源资料目录，未把本地文件下载路径暴露为公开下载按钮。
