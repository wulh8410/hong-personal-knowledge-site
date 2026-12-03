<h2><span id="word-heading_24"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>适用人群与场景</strong>：所有面对混乱桌面与下载目录的职场人、经常出差报销的财务/业务人员、需要整理大量合同/票据/截图/设计素材的运营与行政；也涵盖长文本/外文资料批量识别归档。</li>

<li><strong>核心痛点</strong>：</li>

<li><strong>桌面失控、找文件极耗时</strong>：桌面与下载目录堆积上百个“发票.pdf”“微信图片_2026xxxx.jpg”“新建文件夹”，找一张目标图或票据动辄翻十来分钟。</li>

<li><strong>手工整理发票与重命名枯燥易错</strong>：差旅归来面对几十上百张 PDF/JPG 发票，逐个打开核对抬头、税号、开票日期、金额并改名登记台账，耗时数十分钟且极易重复报销。</li>

<li><strong>高风险误删顾虑</strong>：自行批量清理或用脚本操作最怕误删、覆盖或移动原始重要凭证，导致后续无法回退。</li>

</ul>

<h2><span id="word-heading_25"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>WorkBuddy 权限设置</strong>：建议保持<strong>默认权限模式</strong>（涉及修改/删除本地文件前会弹出确认，保障安全）；将目标目录（如桌面、Downloads 或待整理文件夹）设为当前工作区，或直接拖入对话框。</li>

<li><strong>支持的文件类型</strong>：常见文档（PDF、Word、Excel、PPT）、图片（JPG、PNG）、纯文本及音视频/字幕文件。</li>

<li><strong>安全前置准备</strong>：对于极重要的合同、财务原件目录，建议先复制一份备份，或先拿 5~10 个样本文件小批量试跑规则；避开系统保护目录及含敏感密钥凭证的目录。</li>

</ul>

<h2><span id="word-heading_26"></span><strong>3. 大概流程</strong></h2>

<p>授权目标文件夹/工作区 → 智能扫描并识别文件内容与属性 → 输出候选清单或重命名预览对照表（人工审核） → 确认执行批量重命名/分类归档/生成发票台账 → 输出执行结果与异常跳过清单</p>

<h2><span id="word-heading_27"></span><strong>4. 核心提示词指令</strong></h2>

<p><strong>① 桌面/下载目录发票智能识别与只读台账整理（零风险不改原件）：</strong></p>

<p>请帮我整理电脑里的发票，但不要删除、移动或覆盖原文件。<br>扫描范围只包括桌面、Downloads 和微信文件接收目录，时间范围为最近 30 天。<br>候选条件：文件名包含“发票”“电子发票”“invoice”，或内容识别为发票的 PDF、JPG、PNG。<br>第一步先返回候选清单和数量。<br>第二步识别抬头、税号、金额、开票日期、发票号码、销售方、文件路径。<br>第三步生成 invoice-ledger.xlsx，并列出“重复发票”和“无法识别字段”的人工确认清单。</p>

<p><strong>② 一句话批量整理桌面发票并按规则重命名：</strong></p>

<p>请帮我桌面上发票整理成一个文件夹并且重命名为发票客户名字＋开具时间＋总金额</p>

<p><strong>③ 通用文件夹按内容/属性批量重命名（先预览后执行）：</strong></p>

<p>请读取这个文件夹里的文件内容或属性，按「日期 + 主题 + 类型」的规则批量重命名，先展示重命名预览，确认后再执行。</p>

<p><strong>④ 跨目录语义搜图/找文件：</strong></p>

<p>帮我在本地空间中找一张内容是机器人滑滑板的图片，图片命名可能叫机器人。帮我找到这张照片，告诉我位置。</p>

<h2><span id="word-heading_28"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>Step 1：指定扫描范围与操作边界</strong></li>

<li>在 WorkBuddy 中选定待整理目录（如桌面或下载文件夹），在指令中明确<strong>扫描目录、时间范围、目标文件格式</strong>，以及是否允许移动/改名/删除（报销核对场景强烈建议先“只读建台账，不移动原件”）。</li>

<li><strong>Step 2：识别内容并输出预览对照表</strong></li>

<li>WorkBuddy 会自动读取 PDF 文字、图片 OCR 信息或文件创建时间等属性，生成一张“原文件名 → 新文件名”的重命名对照表，或返回候选发票清单及数量。</li>

<li><strong>Step 3：人工审核并确认执行</strong></li>

<li><strong>人工检查点</strong>：仔细核对预览表中的命名规则是否准确、是否存在同名冲突或识别遗漏；确认无误后明确回复「确认执行」。</li>

<li><strong>Step 4：验收交付物与异常清单</strong></li>

<li>WorkBuddy 执行重命名/归档后，会推送完成通知，并汇报成功数量、跳过的文件（如被占用或加密文件）；发票场景会产出 invoice-ledger.xlsx 台账及“重复发票/无法识别字段”清单。</li>

<li><strong>避坑提示</strong>：</li>

<li>批量重命名属于高风险本地写操作，务必遵循<strong>“先预览、小批量试跑、保留新旧文件名映射表”</strong>三原则；</li>

<li>涉及删除文件时，WorkBuddy 会主动请求授权，切勿盲目点同意；合同、财务和人事敏感文件应遵循组织合规规则，不要仅凭文件名猜测分类。</li>

</ul>

<h2><span id="word-heading_29"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/70b7eee8c0e2-image9.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1504" height="1219" loading="lazy" decoding="async"></p>

<p><br>图片来源：实践一：文件内容识别与处理.md</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/1ae21fbed7ef-image10.png" alt="WorkBuddy应用场景速查手册操作示意图" width="1337" height="812" loading="lazy" decoding="async"></p>

<p><br>图片来源：实践一：文件内容识别与处理.md</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/d5dfd9f8bd2b-image11.jpeg" alt="WorkBuddy应用场景速查手册操作示意图" width="519" height="389" loading="lazy" decoding="async"></p>

<p><br>图片来源：教程 _ P人救星！用WorkBuddy帮你整理文件.md</p>
