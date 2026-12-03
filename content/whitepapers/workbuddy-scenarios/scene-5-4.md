<h2><span id="word-heading_262"></span><strong>1. 应用场景与核心痛点</strong></h2>

<ul>

<li><strong>餐饮采购进销存“外挂”刚需</strong>：连锁餐饮每日面临大量纸质送货单与格式各异的供应商电子账单，进销存系统缺乏拍照识别与自动映射能力，同一食材供应商叫“土豆”而系统叫“马铃薯”，人工逐字录入+盘点+算毛利每月耗时超 10 天；现有盘点工具卡顿，纸笔汇总易出错；月末采购成本上涨却难以直观归因（量变、价变还是新增品项）。</li>

<li><strong>电商多系统割裂导致缺货与补货低效</strong>：中小型跨境/本地电商（如中国香港宠物用品电商 Vetmacy）数据散落在 ERP（库存）、电商后台（销量）、公司邮箱（供应商 PDF 报价单）、Google Sheets 与 WhatsApp（团队沟通）中，每天人工拉表核对缺货清单并综合销量走势、周转天数、最小起订量（MOQ）制定补货单需耗时 4~5 小时。</li>

<li><strong>知识店铺/私域电商多维运营繁琐</strong>：小鹅通商家月末跨渠道对账、排查未付款订单、盯训练营学员打卡进度并逐一催学、编排新课大纲以及批量上传几十上百张大促宣发海报，来回切换后台耗时极高。</li>

</ul>

<h2><span id="word-heading_263"></span><strong>2. 前期准备</strong></h2>

<ul>

<li><strong>系统连接与授权</strong>：</li>

<li>电商跨系统场景：准备好邮箱、ERP API、Google Sheets、电商后台数据源及 WhatsApp 通知通道配置；</li>

<li>知识/私域店铺场景：在 WorkBuddy「连接器」中找到并授权绑定 <strong>小鹅通 MCP</strong>（登录账号 → 选择店铺 → 确认授权）；</li>

<li>餐饮采购场景：整理历史供应商送货单样本、系统标准 SKU 名称对照表、历史月度采购数据表。</li>

<li><strong>业务规则整理</strong>：梳理各品牌最小起订量（MOQ）、不计入起订金额的产品清单、安全库存预警阈值、以及小鹅通本地素材文件夹路径。</li>

</ul>

<h2><span id="word-heading_264"></span><strong>3. 大概流程</strong></h2>

<ul>

<li><strong>餐饮供应链三件套外挂</strong>：用 WorkBuddy 零代码开发「OCR 货单识别 + 自学习 SKU 映射 + 电子账单统一转换系统」（入库核对 10 天压至 5 天）→ 搭建「多人协作手机库存盘点小程序」（水吧/后厨各自录入自动累加）→ 调用 WorkBuddy「专家模式」按标准方法论生成「采购价格波动归因看板」。</li>

<li><strong>电商全自动缺货监控与补货中枢</strong>：配置定时任务每日自动读取邮箱、ERP 与电商后台数据，1~3 分钟生成缺货清单推送 WhatsApp 群并写入表格 → 综合销量增速、周转天数与报价自动算建议补货量，生成订单草稿供团队审阅，确认后通过 API 自动写入 ERP 下单 → 依靠长期记忆系统沉淀 MOQ 规则并自动拦截数据源异常波动。</li>

<li><strong>小鹅通“AI 店长”对话式经营</strong>：授权接入小鹅通 MCP 后，在对话框一句话完成多渠道对账与未付款催付名单拉取、查询课程销量/完课率并直接上架、自动筛选未打卡学员发送定向提醒、自动编排课程大纲，以及指定本地文件夹一键批量上传活动素材库。</li>

</ul>

<h2><span id="word-heading_265"></span><strong>4. 核心提示词指令</strong></h2>

<ul>

<li><strong>指令 1：小鹅通多渠道对账与未付款订单排查</strong></li>

<li>帮我查一下上个月各个渠道卖了多少，按金额排个序；并把过去一周有多少订单提交了但没付款？把名单列出来！</li>

<li><strong>指令 2：小鹅通销量/完课率查询与一句话上架</strong></li>

<li>《短视频实战训练营》最近 7 天卖了多少份？有多少人已经看完第一节？完成率是多少？<br>把《短视频实战训练营》的内容立即上架。</li>

<li><strong>指令 3：小鹅通未打卡学员定向催学提醒</strong></li>

<li>查一下《短视频实战训练营》里超过 3 天没打卡的用户名单，并给这些用户发一条消息，提醒今天有新内容，语气亲切一点。</li>

<li><strong>指令 4：小鹅通自动建课与批量上传大促素材</strong></li>

<li>帮我在小鹅通后台创建一门《小红书引流21天训练营》的系列内容。<br>把XX文件夹里的海报上传到小鹅通后台的素材库，并且命名为“618活动主视觉”。</li>

<li><strong>指令 5：小鹅通连接器测试指令</strong></li>

<li>查询本店全部内容销量数据。</li>

</ul>

<h2><span id="word-heading_266"></span><strong>5. 具体操作流程</strong></h2>

<ul>

<li><strong>给传统餐饮进销存系统装“外挂”</strong>：</li>

<li>保留原有进销存系统仅做数据存储，用 WorkBuddy 补齐数据进出效率：先开发纸质送货单 OCR 转换与 SKU 名称自动映射层（建立供应商别名与系统标准名映射库），再针对电子账单开发格式统一解析工具，实现月末核对总数一键生成进货单；</li>

<li>用 WorkBuddy 搭建轻量化多人盘点小程序，各部门手机端同步录入、自动累加消耗，省去人工纸笔收集与二次录入；</li>

<li>月末将采购数据投入 WorkBuddy「专家模式」，自动从数量变动、单价变动、新增品项、平台均价等维度输出价格波动归因报告，同步建立个人“点子库”持续孵化优化小工具。</li>

<li><strong>打通邮箱、ERP 与 WhatsApp 的自动补货闭环</strong>：</li>

<li>第一步搭建<strong>定时库存监控任务</strong>：设定每日固定时间自动拉取多端数据，产出含条码、品名、缺货天数的清单，自动推至团队 WhatsApp 群并落表存档（从每天 30~45 分钟压至 1~3 分钟）；</li>

<li>第二步搭建<strong>智能补货决策流</strong>：读取邮箱 PDF 报价单与 ERP 库存，结合销量加速趋势自动测算建议补货量并匹配供应商 MOQ，推送草稿至邮箱/WhatsApp 供人工审阅，审批确认后经 API 写入 ERP 生成采购单（日均耗时从 4~5 小时压至 2 小时内）；</li>

<li>持续与 WorkBuddy 交互沉淀业务记忆（如案例中 4 个月完成 177 次记忆迭代），使其不仅记住季度变化的起订规则，还能在旧数据重复计算导致销量异常飙升时主动预警拦下错误补货。</li>

<li><strong>4 步接入小鹅通 MCP 实现对话式店铺经营</strong>：</li>

<li>打开 WorkBuddy「连接器」找到【小鹅通】→ 点击自动跳转浏览器登录 → 选择目标店铺并同意协议完成授权 → 发送测试指令验证销量数据拉取正常；</li>

<li>日常直接对话执行对账、商品上架、定时催学提醒、课程目录搭建与素材批量入库。</li>

<li><strong>关键检查点与避坑提示</strong>：</li>

<li><strong>SKU 名称对齐决定识别可用性</strong>：餐饮与零售业同名异称现象普遍，务必在 OCR/解析流程中加入可自学习的 SKU 映射表，否则导入 ERP 会频繁报错。</li>

<li><strong>高风险下单动作保留“人在回路”审批</strong>：补货单写入 ERP 或向学员群发消息前，应先输出草稿/名单经人工确认再执行，同时善用 AI 的历史趋势异常检测作为决策“守门员”。</li>

</ul>

<h2><span id="word-heading_267"></span><strong>6. 实现效果图</strong></h2>

<p><img src="/images/whitepapers/workbuddy-scenarios/cdcaaee71570-image84.png" alt="图 5.4-1：餐饮采购经理通过 WorkBuddy 专家模式生成的采购价格波动归因看板，清晰拆解量、价、品项影响（来源：当AI遇上餐饮，采购经理用WorkBuddy给库存系统装外挂.md）" width="1080" height="536" loading="lazy" decoding="async"></p>

<p><br>图 5.4-1：餐饮采购经理通过 WorkBuddy 专家模式生成的采购价格波动归因看板，清晰拆解量、价、品项影响（来源：当AI遇上餐饮，采购经理用WorkBuddy给库存系统装外挂.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/2c9c36745082-image85.jpeg" alt="图 5.4-2：WorkBuddy 打通邮箱 PDF、Google Sheets、ERP 与 WhatsApp，实现建议补货量测算与审批下单自动化（来源：打通邮箱、ERP 和 WhatsApp，电商公司 CEO 用 WorkBuddy 实现补货自动化.md）" width="1080" height="926" loading="lazy" decoding="async"></p>

<p><br>图 5.4-2：WorkBuddy 打通邮箱 PDF、Google Sheets、ERP 与 WhatsApp，实现建议补货量测算与审批下单自动化（来源：打通邮箱、ERP 和 WhatsApp，电商公司 CEO 用 WorkBuddy 实现补货自动化.md）</p>

<p><img src="/images/whitepapers/workbuddy-scenarios/65aca6c82b55-image86.png" alt="图 5.4-3：WorkBuddy 接入小鹅通 MCP，对话一键查询各渠道销售额排行与未付款催付名单（来源：WorkBuddy接入小鹅通MCP！5个用法让店铺经营更轻松.md）" width="1080" height="1040" loading="lazy" decoding="async"></p>

<p><br>图 5.4-3：WorkBuddy 接入小鹅通 MCP，对话一键查询各渠道销售额排行与未付款催付名单（来源：WorkBuddy接入小鹅通MCP！5个用法让店铺经营更轻松.md）</p>
