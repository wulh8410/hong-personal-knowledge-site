<p><strong>提效对比</strong>：传统餐饮/零售人工逐笔敲纸质送货单、统格式、盘点加月度毛利核算至少 10 天工时 → 用 WorkBuddy 搭起货单转换、SKU 自动匹配与价格归因外挂，缩短至 5 天左右<strong>适用岗位</strong>：餐饮/零售采购经理 / 仓库主管 / 供应链运营 / 门店管理者<strong>核心能力</strong>：Craft 模式 + 货单格式转换与 SKU 映射 + 「专家」模式价格归因看板</p>

<h2><span id="word-heading_226"></span><strong>1. 痛点场景</strong></h2>

<p>餐饮和零售门店每天收货，各家供应商的纸质送货单和电子对账单格式五花八门，老旧进销存系统又不支持直接导入。同一个食材供应商叫“土豆”、系统里叫“马铃薯”，全靠人工重排核对，一忙就从月初堆到月末。</p>

<h2><span id="word-heading_227"></span><strong>2. 前置准备</strong></h2>

<ul>

<li><strong>工作目录</strong>：在本地建 采购与库存外挂/ 工作空间，放进三样材料：① 进销存系统标准导入模板 .xlsx；② 历史《供应商名称-系统SKU对照表.xlsx》；③ 本月各供应商电子对账单（或清晰送货单照片）。</li>

<li><strong>运行模式</strong>：第 1 步用 Craft 模式搭建单据转换与 SKU 映射工具（或直接批量转换电子表）；第 2 步点击输入框左下角 <strong>+ →「专家」</strong>（或点击底部「召唤更多专家」）切入对应行业专家，输出带标准方法论的归因看板。</li>

<li><strong>依赖能力</strong>：默认自带本地表格处理、多模态识别与应用生成能力；原有进销存系统继续管存储，WorkBuddy 充当“数据进出外挂”。</li>

</ul>

<h2><span id="word-heading_228"></span><strong>3. 核心指令（可直接复制）</strong></h2>

<p><strong>第 1 步（Craft 模式，多格式账单统一转换 + SKU 自动对齐）：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>读取【供应商账单】文件夹内全部电子表格，对照《系统标准导入模板.xlsx》和《供应商名称-系统SKU对照表.xlsx》生成《本月标准入库总表.xlsx》：<br>1. 提取供应商、日期、品名、数量、单价、金额并映射到标准模板列顺序；<br>2. 将供应商品名（如“土豆”）自动匹配为系统标准 SKU 名（如“马铃薯”），未命中项单列《待确认SKU清单.xlsx》供确认反写；<br>3. 核对单价 × 数量是否等于行金额，差异行标红预警。<br></p></th></tr></thead><tbody></tbody></table></div>

<p><strong>第 2 步（切换至「专家」模式，月末采购价格波动归因看板）：</strong></p>

<div class="wp-table-scroll" tabindex="0" role="region" aria-label="数据表格，可横向滚动"><table><thead><tr><th scope="col"><p>Plain Text<br>对比《上月入库总表.xlsx》与《本月标准入库总表.xlsx》，生成交互式《月度采购价格波动归因看板.html》：拆解本月采购总额变动中，数量变化、单品涨跌价、新增品项各自贡献的金额，并标出涨幅超 10% 的前 5 项物料及对应供应商。<br></p></th></tr></thead><tbody></tbody></table></div>

<ul>

<li><strong>替换说明</strong>：若仍需处理纸质送货单，可先让 WorkBuddy 搭建一个本地拍照 OCR 识别与 SKU 匹配小工具再导出标准模板。</li>

</ul>

<h2><span id="word-heading_229"></span><strong>4. 执行过程与交付物</strong></h2>

<ul>

<li><strong>自动统格式与 SKU 映射</strong>：将不同供应商的凌乱账单转为系统可导入的标准模板，并靠对照表把“土豆/马铃薯”自动对上号，月末核对总数即可一次性生成全部进货单，10 天工时压到 5 天左右。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/1bc97efa87e4-image64.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="1534" loading="lazy" decoding="async"></p>

<p>基于 WorkBuddy 搭建的本地货单 OCR 与系统标准 SKU 匹配工具界面（表格数据已作虚构脱敏）<br></p>

<ul>

<li><strong>输出结构化价格归因看板</strong>：不只告诉老板“多花了多少钱”，而是按量、价、新品拆解出具体归因与涨价源头，方便下月议价。</li>

</ul>

<p><img src="/images/whitepapers/workbuddy/cdcaaee71570-image65.png" alt="WorkBuddy办公实战指南操作示意图" width="1080" height="536" loading="lazy" decoding="async"></p>

<p>「专家」模式生成的月度采购价格波动归因分析可视化看板<br></p>

<h2><span id="word-heading_230"></span><strong>5. 避坑与进阶提示</strong></h2>

<ul>

<li><strong>避坑</strong>：别一上来就用 AI 推倒重写整套进销存系统，风险高且维护重；最稳妥的打法是“老系统管存储，WorkBuddy 做外挂”，先补齐单据导入和报表分析。</li>

<li><strong>进阶</strong>：如果老系统盘点搜索卡顿，还可以用 WorkBuddy 零代码做一个多人协作的「库存盘点小程序」，让水吧、后厨各自用手机录入，系统自动累加汇总。</li>

</ul>
