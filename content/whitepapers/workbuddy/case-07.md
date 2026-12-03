<p><strong>提效对比</strong>：传统人工逐个打开上百个文件与发票重命名约 30–60 分钟 → WorkBuddy 实测约 2–3 分钟<strong>适用岗位</strong>：行政 / 财务 / 通用职场<strong>核心能力</strong>：Craft 模式 + 本地文件批处理与 OCR 识别</p>

<h2><span id="word-heading_88"></span><strong>1. 痛点场景</strong></h2>

<p>电脑桌面和下载文件夹堆着上百个未命名的文档、截图和出差电子发票，找一份重要文件要翻十分钟。每次报销前，还得一张张点开 PDF 发票核对金额、日期和抬头，手动改文件名再抄进报销表，费眼又容易出错。</p>

<h2><span id="word-heading_89"></span><strong>2. 前置准备</strong></h2>

<ul>

<li><strong>工作目录</strong>：选择待整理的本地目录（如 桌面、Downloads 或出差发票文件夹）并授权；首次建议先用 10–20 个文件的测试目录验证。</li>

<li><strong>运行模式</strong>：使用 Craft 模式，允许 WorkBuddy 自动建子目录、移动文件、重命名并输出汇总表。</li>

<li><strong>依赖能力</strong>：默认自带本地文件管理与 OCR 识别能力，无需额外配置。</li>

</ul>

<h2><span id="word-heading_90"></span><strong>3. 核心指令（可直接复制）</strong></h2>

<p><strong>场景 A（发票批量重命名 + 报销表汇总）：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>扫描当前目录下的所有 PDF 和图片格式发票，完成三件事：<br>1. 新建【已整理发票】子文件夹，移入全部发票并按“开票日期_商户名称_总金额元”批量重命名；<br>2. 提取开票日期、销售方、发票类型、金额、税额与价税合计，生成《出差报销汇总表.xlsx》，底部用 SUM 公式汇总总额；<br>3. 如有模糊无法识别的发票，移入【待人工核对】文件夹并列出文件名。<br></p></th></tr></thead><tbody></tbody></table></div>

<p><strong>场景 B（杂乱目录按类型归类 + 查重）：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>按文件类型（文档、表格、PPT、图片、压缩包、安装包）整理当前目录并归入对应子文件夹。发现内容或文件名高度重复的文件时，不要直接删除，统一列出清单写入《重复文件待确认.md》供我核对。<br></p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>替换说明</strong>：可将命名规则改为你们公司财务要求的格式（如“报销人_事由_金额”）。</li>

</ul>

<h2><span id="word-heading_91"></span><strong>4. 执行过程与交付物</strong></h2>

<ul>

<li><strong>生成步骤并扫描</strong>：WorkBuddy 读取目标目录结构，自动识别文件类型与发票票面字段，按步骤执行归类与重命名。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/3bc41b3a3e3c-image30.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="745" loading="lazy" decoding="async"></p>

<p>WorkBuddy 自动生成整理步骤并批量执行本地文件任务（注：出版前建议替换为无营销水印的干净客户端截图）<br></p>

<ul>

<li><strong>归类重命名与汇总</strong>：批量完成目录归档、发票统一命名，输出带合计公式的报销 Excel 或重复文件清单。</li>

<li><strong>完成通知与验收</strong>：任务跑完后客户端推送完成提示，切回本地目录即可核验分类结果与成品表。</li>

</ul>

<p>[缺图待补：此处需补充整理完成后【已整理发票】目录内重命名后的发票列表及《出差报销汇总表.xlsx》实测截图]</p>

<h2><span id="word-heading_92"></span><strong>5. 避坑与进阶提示</strong></h2>

<ul>

<li><strong>避坑</strong>：涉及文件删除时，WorkBuddy 会先发起确认请求，同意后才会执行。切记先让它输出《重复文件待确认.md》人工核对，确认未误判重要合同或定稿后再批准。</li>

<li><strong>进阶</strong>：把“场景 B”指令放进「自动化」定时任务（见案例 09），设定每天 18:00 自动归类当天新下载文件，次日上班直接清爽干活。</li>

</ul>
