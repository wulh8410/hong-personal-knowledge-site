<p><strong>提效对比</strong>：十几张火车票手动录表半小时起、千行物料逐条网页查说明耗大半天 → WorkBuddy 实测几分钟出报销表并自动回填物料分类<strong>适用岗位</strong>：中小企业财务 / 采购 / 行政 / 电商运营<strong>核心能力</strong>：Craft 模式 + 多模态识图 + 浏览器查数回填 + 自定义 Skill 沉淀</p>

<h2><span id="word-heading_112"></span><strong>1. 痛点场景</strong></h2>

<p>中小团队里，财务常兼着采购和行政杂活：十几张纸质火车票要肉眼核对车次、站点和金额逐条敲进 Excel；几千行采购物料表缺类别和规格说明，只能一个个复制型号去官网搜完再贴回表格，重复枯燥极易出错。</p>

<h2><span id="word-heading_113"></span><strong>2. 前置准备</strong></h2>

<ul>

<li><strong>工作目录</strong>：将打码后的报销票据照片、待补全的采购物料表 .xlsx 放入本地目录并授权。</li>

<li><strong>运行模式</strong>：使用 Craft 模式，允许 WorkBuddy 读图、检索公开产品页面并改写本地 Excel。</li>

<li><strong>依赖能力</strong>：票据识图与表格生成默认自带多模态能力，无需付费接入第三方 OCR；高频固定规格标签打印可先跑通一次，再调用 Skills Creator 存为专属 Skill（见第 3 章 3.3 节）。</li>

</ul>

<h2><span id="word-heading_114"></span><strong>3. 核心指令（可直接复制）</strong></h2>

<p><strong>场景 A（票据拍照直接转报销 Excel）：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>识别当前目录这张拼图中的 6 张火车票报销凭证，提取车次、始发站、终到站、时间、金额，生成《差旅火车票报销表.xlsx》，底部用 SUM 公式汇总总额；看不清的数字请标红提醒核对。<br></p></th></tr></thead><tbody></tbody></table></div>

<p><strong>场景 B（物料表自动上网查规格并回填）：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>读取《采购物料表.xlsx》中“元器件列表”Sheet 的第 8–10 行，按“编码”列去立创商城（<a href="https://szlcsc.cn）逐条搜索元器件，总结类别与简短说明，分别回填到" target="_blank" rel="noreferrer">https://szlcsc.cn）逐条搜索元器件，总结类别与简短说明，分别回填到</a> B、C 列并另存为《采购物料表_已补全.xlsx》。<br></p></th></tr></thead><tbody></tbody></table></div>

<p><strong>场景 C（生成 A4 物料标签并存为 Skill）：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>读取《采购物料表.xlsx》的“元器件列表”Sheet，生成可直接打印的 A4 规格 HTML 标签页（3 列 7 行，单张 70mm×42.4mm，左侧器件信息，右侧用 QRcode.js 生成二维码）。调顺版式后，调用 Skills Creator 存为个人专属 Skill，以后发 Excel 说“生成标签”自动出 HTML。<br></p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>替换说明</strong>：场景 B 同样适用于运营补竞品官网、销售补客户简介或电商理 SKU 描述，替换网址和列名即可。</li>

</ul>

<h2><span id="word-heading_115"></span><strong>4. 执行过程与交付物</strong></h2>

<ul>

<li><strong>拍照识图出报销表</strong>：WorkBuddy 直接用多模态能力解析票据字段，几分钟内生成规整 Excel 报销明细。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/2f1aace152be-image37.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="550" loading="lazy" decoding="async"></p>

<p>上传打码后的火车票图片后，WorkBuddy 自动解析字段并生成 Excel 报销表<br></p>

<ul>

<li><strong>自动查料回填与标签沉淀</strong>：自动检索型号规格并将“开关”“光电耦合器”“存储器”等分类填回表格；标签版式调顺后打包为个人 Skill 长期复用。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/890ee9848439-image38.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="683" loading="lazy" decoding="async"></p>

<p>WorkBuddy 自动检索型号规格并将类别说明回填至 Excel 表格<br></p>

<h2><span id="word-heading_116"></span><strong>5. 避坑与进阶提示</strong></h2>

<ul>

<li><strong>避坑</strong>：上传票据前务必先给身份证号打码；授权目录时切勿放开批量删除权限，防止误删本地账表；千行物料查网页前先用 5–10 行小样本验证口径，最终金额与分类必须人工复核。</li>

<li><strong>进阶</strong>：把调顺的标签生成 Skill 分享给同部门同事导入，新人不用再手把手教，发表格说“生成标签”就能出成品。</li>

</ul>
