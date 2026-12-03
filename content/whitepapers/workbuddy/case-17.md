<p><strong>提效对比</strong>：传统每天开十几个公众号和论坛逐条翻查、复制存笔记约 40–60 分钟 → 一次接入与定时配置 5 分钟，后续每日自动入库并花 3 分钟看摘要<strong>适用岗位</strong>：产品经理 / 运营 / 行业研究 / 知识工作者<strong>核心能力</strong>：Craft 模式 + ima-skill + Wechat Article Search Skill + 定时自动化</p>

<h2><span id="word-heading_148"></span><strong>1. 痛点场景</strong></h2>

<p>早上到工位打开十几个公众号、行业论坛一条条刷，中午吃饭还在翻手机怕漏掉竞品报告，忙活一天下来不仅没存下几篇干货，真要写方案找参考资料时，根本想不起那篇文章收藏在哪个文件夹。</p>

<h2><span id="word-heading_149"></span><strong>2. 前置准备</strong></h2>

<ul>

<li><strong>工作目录</strong>：无需特定本地素材目录，先在腾讯 ima 中建好目标知识库（如“行业情报知识库”）。</li>

<li><strong>运行模式</strong>：使用 Craft 模式，调用技能搜索公众号最新文章并直接写入 ima 知识库。</li>

<li><strong>依赖能力</strong>：</li>

<li>打开 ima.qq.com/agent-interface 获取 API Key 和 Client ID，直接复制该页面提供的部署提示词发给 WorkBuddy，再按引导发送两个凭证即可完成 ima-skill 授权；</li>

<li>在 WorkBuddy「技能」页面搜索安装 wechat-article-search；</li>

<li>对话时同时选中「ima-skill」和「Wechat Article Search」两个技能（详细配置见第 3 章 3.3 节）。</li>

</ul>

<p>[缺图待补：此处需补充新版 WorkBuddy 对话框中同时选中 ima-skill 与 Wechat Article Search 的脱敏实测截图]</p>

<h2><span id="word-heading_150"></span><strong>3. 核心指令（可直接复制）</strong></h2>

<p><strong>即时定向抓取并自动写入 ima 知识库：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>看一下【腾讯、腾讯云、微信派、ima.copilot、腾讯安全】这几个公众号最新的报道（域名必须是 <a href="https://mp.weixin.qq.com/），把其中跟“AI" target="_blank" rel="noreferrer">https://mp.weixin.qq.com/），把其中跟“AI</a> Agent”“工作流”相关的内容自动加入到我的 ima「行业情报知识库」里，并返回本次新增文章的标题清单。<br></p></th></tr></thead><tbody></tbody></table></div>

<p><strong>配合「自动化」定时整理摘要（每天 08:30）：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>整理我 ima「行业情报知识库」近 24 小时新增的全部资料，按主题归类，每篇用 2 句话提炼核心干货和适用场景，生成今日 3 分钟速读摘要发给我。<br></p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>替换说明</strong>：将方括号里的公众号名单、筛选关键词和你的 ima 知识库名称替换为你的关注领域。</li>

</ul>

<h2><span id="word-heading_151"></span><strong>4. 执行过程与交付物</strong></h2>

<ul>

<li><strong>定向检索过滤噪音</strong>：WorkBuddy 调用公众号搜索技能，按你指定的账号列表和关键词精准抓取原文链接，自动过滤无关水文。</li>

<li><strong>自动入库归档</strong>：调用 ima-skill 将命中的文章直接写入指定 ima 知识库，几秒钟内完成入库并返回新增文章标题清单。</li>

</ul>

<p>[缺图待补：此处需补充 WorkBuddy 完成检索并将文章批量写入 ima 知识库的脱敏实测截图]</p>

<ul>

<li><strong>定时推送速读摘要</strong>：在左侧「自动化」→「添加」填入定时摘要指令，每天早上自动收到整理好的“今日情报”。</li>

</ul>

<h2><span id="word-heading_152"></span><strong>5. 避坑与进阶提示</strong></h2>

<ul>

<li><strong>避坑</strong>：在指令里务必加上“域名必须是 <a href="https://mp.weixin.qq.com/" target="_blank" rel="noreferrer">https://mp.weixin.qq.com/</a>”这一条约束，防止搜索引擎混入转载站、广告页或失效跳转链接，把你的知识库弄脏。</li>

<li><strong>进阶</strong>：平时有读电子书习惯的职场人，还可在技能市场安装「微信读书 Skill」+「金山文档 Skill」，一键把书里的划线笔记同步整理成结构化读书卡片，不再让划线在 App 里吃灰。</li>

</ul>
