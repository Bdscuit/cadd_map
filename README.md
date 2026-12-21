# 从靶点到候选药：CADD 交互式知识地图

《人工智能通识》期末课程设计 · 静态网页 5.1 终稿。5.0 的图片与来源体系（案例 01/02 CC 原图、03/04 教学重绘、20 个自绘节点图标、校徽与页脚致谢）保持；5.1 新增独立的 [术语速查页](glossary.html)（30 个术语、搜索与分类筛选），在主页/案例页加入入口，并把校徽改为深色界面的反白显示，调整品牌栏、导航、筛选卡对齐、案例索引图注与自测折叠。案例详情页仍无全局 TOC，继续保持深色主题、霞鹜文楷 Screen / Consolas、纯静态相对路径，无后端、无第三方库。

**请注意：筛选漏斗中的 L01–L10 全部数值、SMILES、结果与内联分子骨架仍是教学示意，不是真实化合物活性、实验结果或论文数据；`funnelSkeletons` 本轮未改。四张 `case-*.svg` 仍作主页索引速览插图（5.1 已清除其中的“占位/待替换”文案）；二维码继续占位。详情页的真实图片按各图图注注明来源、署名、许可与 DOI。**

5.1 新增 `glossary.html`、`glossary-data.js`、`glossary.js`，修改 `index.html`、`style.css`、`case.js`、`cases-data.js`、`README.md` 及四张 `assets/case-*.svg` 的图注文字；四个 `case-*.html` 外壳、`main.js`、论文 PDF、旧 Word 建议和 `qr-placeholder.svg` 均未改。主页区块顺序、6 条 TOC、路线/漏斗逻辑、地图结构、八题题目与解析、案例正文保持原样。

## 文件结构

```text
Bdscuit.github.io/cadd_map/
├─ index.html                 主页：Hero、知识地图、路线决策器、筛选漏斗、案例索引、8 题自测、页脚
├─ glossary.html              独立术语速查页（搜索、分类、术语卡；无全局 TOC）
├─ glossary-data.js           window.CADD_GLOSSARY / window.CADD_GLOSSARY_NODE_META
├─ glossary.js                术语卡渲染、搜索与分类筛选、空状态
├─ case-linker-gpt.html       案例 01 详情页外壳
├─ case-nampti.html           案例 02 详情页外壳
├─ case-acly.html             案例 03 详情页外壳
├─ case-chroman.html          案例 04 详情页外壳
├─ style.css                  共享样式：主页、路线/漏斗、TOC、索引卡、详情页、术语页与自测折叠
├─ cases-data.js              唯一案例数据源：CADD_CASES / CADD_NODE_META / CADD_IMAGE_CREDITS
├─ main.js                    主页数据和逻辑：节点、自测、案例索引、路线决策器、筛选漏斗、TOC、页脚致谢
├─ case.js                    四个详情页共用的渲染、图集放大、授权图注、页脚致谢与焦点管理
├─ README.md                  本说明
├─ assets/
│  ├─ node-<id>.svg           20 个 480×360 深色节点图标（cadd … data-feedback）
│  ├─ case-linker-gpt.svg     主页索引速览插图（中性图注，无占位文案）
│  ├─ case-nampti.svg         主页索引速览插图（中性图注，无占位文案）
│  ├─ case-acly.svg           主页索引速览插图（中性图注，无占位文案）
│  ├─ case-chroman.svg        主页索引速览插图（中性图注，无占位文案）
│  ├─ case-linker-gpt-detail-1.png / detail-2.jpg / detail-3.png
│  ├─ case-nampti-detail-1.png / detail-2.png / detail-3.png
│  ├─ case-acly-detail-1.svg / detail-2.svg / detail-3.svg
│  ├─ case-chroman-detail-1.svg / detail-2.svg / detail-3.svg
│  ├─ cpu-emblem.png          中国药科大学官方蓝色校徽（本地）
│  └─ qr-blog.png             博客二维码
|  └─ avator-icon.png         头像
```

原来的 `node-placeholder.svg` 与八张 `case-*-fig1/fig2.svg` 已不再引用并移除；四张 `case-*.svg` 只保留作主页索引速览插图。5.1 不改它们的线稿与配色，只清掉 SVG 画面、`<title>/<desc>`、`indexImageAlt` 和图注中的“占位/待替换/PLACEHOLDER”文字。

无需安装依赖或构建。在目录中运行：

```powershell
python -m http.server 8000
```

打开 `http://localhost:8000/`。所有页面使用普通 `defer` 脚本和相对路径，可直接双击 `index.html`，也可放在 GitHub Pages 的项目子路径（例如 `/cadd-map/`）或用户站点根目录。上传时把 `index.html`、`glossary.html`、四个 `case-*.html`、`style.css`、`main.js`、`case.js`、`cases-data.js`、`glossary-data.js`、`glossary.js`、`assets/` 和 `README.md` 整体上传，不要只传主页。`论文/` 中存放了出版社 PDF，只是本地参考，**不要上传**；七份 Word 文档也不要上传。本次未自动提交或推送。

## 主页区块顺序

Hero 与 CADD 导览卡 → `#knowledge-map`（01）→ `#route-finder`（02）→ `#screening-funnel`（03）→ `#cases`（04）→ `#quiz`（05）→ 页脚参考文献 `id="references"`。

所有节点联动只使用 `nodes` 中真实存在的 id，绝不使用 `virtual-screening`、`sbdd`、`lbdd`、`aidd`、`feedback-loop`、`rl-optimization` 等不存在的旧 id。`?focus=` 回跳、标签/节点筛选、浮层“查看下方案例”和 8 题自测不因新模块改变。

## 页眉、品牌与导航（5.1）

- 页眉 `.brand-cluster` 的顺序是**中国药科大学校徽链接最左** → 品牌图形标 → 名称 → 小标签。页眉与页脚名称统一为 `Bdscuit.github.io/cadd_map`；页眉小标签为 `CADD交互式知识地图`。原文 `~/cadd-map` 与 `KNOWLEDGE ATLAS` 已无残留。
- 页眉导航 `aria-label="全站导航"`，顺序为 `术语表` → `中国药科大学官网 ↗` → `个人博客 ↗`；不再单列“孟目的学院”外链。主页页脚“找到这里”同样加入 `术语表`，外部项只保留 `中国药科大学官网`、`个人博客`；学校/学院归属文字仍保留在 Hero 与页脚学分处。详情页“相关链接”同步去掉学院外链，`case-footer-nav` 增加 `术语表`；节点浮层底部增加轻量 `查看术语表 →`。
- 由于域名变长，`.brand-cluster` 设为不收缩；`≤900px` 隐藏小标签，`≤390px` 名称降到约 14px，`≤760px` 仍沿用原规则隐藏页眉导航。320–1440px 不挤压名称、不互相覆盖、不产生横向溢出。
- 校徽的 `assets/cpu-emblem.png` 原件沿用 5.0 官方文件，文件本身不改；5.1 移除原来的浅色底/方框，在 `.cpu-emblem` 上用 `filter: brightness(0) invert(1)` 做深色界面的反白显示。页眉 28px、Hero 22px、主页页脚/详情页脚 32px 与 `alt` 保持。Hero 归属文字 `.hero-affiliation` 改用正文 `LXGW WenKai Screen` 字体（不再是等宽字体）。

## 路线决策器 `#route-finder`

Kicker 为 `02 / ROUTE FINDER`，标题为“我该先看哪条 CADD 路线？”。左边是 5 组胶囊按钮（Q1–Q4 必答、Q5 可选且可再次点击取消），右边是结果卡。**这是学习导览，不是项目决策系统**；实际路线取决于数据质量、资源和实验条件。

`main.js` 的 `selectRouteId()` 按下列先后顺序首次命中即停止。Q1 的“完全没有”“不确定”都按未确认结构处理；未答项视为未知，仍可按已选信息得到初步起点并提示还差的必答题数。

| 优先级 | 命中条件 | 标题 | 路线节点（按顺序） |
| --- | --- | --- | --- |
| 1 | Q1 有实验/预测结构，且 Q4 为“找结合 pose 与优化”或 Q5 为“3D 精度” | SBDD：先结构，再对接与 MD | target-structure → molecular-docking → md-validation → lead-optimization |
| 2 | 未确认结构且 Q3 有序列 | AIDD 结构预测 → SBDD | structure-prediction → target-structure → molecular-docking → md-validation |
| 3 | 未确认结构且 Q2 有较多/少量活性配体或 SAR | LBDD：从已知活性推未知候选 | pharmacophore-modeling → qsar-ml → similarity-scaffold |
| 4 | Q4 为“生成全新分子或连接子” | AIDD 生成 + 性质预测 + SBDD/MD 复核 | molecule-generation → admet-prediction → molecular-docking → md-validation |
| 5 | Q4 为“预测 ADMET 与成药性” | ADMET 预测 + 干湿闭环 | admet-prediction → synthesize-express → assays → data-feedback |
| 6 | 以上均未匹配/未选 | 先看总览与虚拟筛选流程 | cadd → compound-library → coarse-screening → fine-screening |

- 结果标题、节点、理由取自 `routeDefinitions`；节点标题直接取 `nodes[id].title`，按顺序显示。理由保留文档原句，另有一句由当前命中条件生成的语境提示。结果卡底部给出“学习导览，不是项目决策系统；实际路线取决于数据质量、资源和实验条件。”
- **在地图中高亮这条路线**：给路线内真实的 `.node-trigger`（包括 `cadd` 这个导览卡按钮）加临时 `is-route-highlight`，滚到 `#knowledge-map`，约 4.5 秒自动移除；点其他区域、改选答案或再次高亮也会移除。它不改变节点选中态、案例筛选或 `?focus=` 状态。
- **打开第一个节点**：按路线首个 id 找到 `.node-trigger`，居中滚动并用 `showPopover(id, trigger, { pinned: true, focusPopover: false })` 固定打开、把焦点移到触发按钮；横向流程里的节点也使用 `inline: 'center'`。此导览动作不额外改当前案例筛选。默认路线的首节点 `cadd` 对应 Hero 的导览卡。
- 路线标题、节点和理由严格遵守 4.0 建议；不要自行把旧 id 或新虚构 id 写进路线。

## 虚拟筛选漏斗 `#screening-funnel`

Kicker 为 `03 / SCREENING FUNNEL`，标题为“虚拟筛选漏斗：10 个示意分子怎么走到 3 个命中”。顶部显著说明条和控件旁均写明：**教学示意数据，仅演示“库 → 粗筛 → 精筛 → 命中”的计数变化；不是实验结果、真实化合物活性或论文数据。LogP/QED/SAS/PAINS 是教学示意值，不是 RDKit 实测或论文数据。**

### 条件与默认值

- `LogP ≤` 滑杆：1.0–6.0，步长 0.1，默认 4.0。
- `QED ≥` 滑杆：0.20–0.90，步长 0.01，默认 0.50。
- `SAS ≤` 滑杆：1.0–8.0，步长 0.1，默认 4.0。
- 复选框“排除 PAINS 警示结构”，默认勾选。
- 按钮“运行筛选”“重置默认”；调整滑杆/复选时实时计算，`运行筛选`强制重算，“重置默认”恢复以上值、默认结果并收起所有原因。`main.js` 的 `funnelDefaults` 是默认值来源。

### 判定规则

在 `main.js` 中：

- **粗筛通过** = `LogP <= LogP阈值` 且 `QED >= QED阈值`；否则状态为“粗筛淘汰”，原因列出所有未通过的项。
- **精筛通过** = 粗筛通过，且 `SAS <= SAS阈值`，并且（未勾选排除 PAINS 或 `PAINS=无`）；否则状态为“精筛淘汰”。
- **命中** = 精筛通过。阶段计数条依次为库（固定 10）→ 粗筛通过数 → 精筛通过数 → 命中数。默认严格得到 **10 → 6 → 3 → 3**。

`funnelMolecules` 的十个对象与 4.0 建议表逐项一致（名称与 SMILES 原文见 `main.js`）：

| 编号 | 名称 | LogP | QED | SAS | PAINS | 默认状态与原因 |
| --- | --- | --- | --- | --- | --- | --- |
| L01 | 4'-羟基苯甲酰苯胺（芳酰胺） | 2.1 | 0.72 | 2.8 | 无 | 命中 |
| L02 | 长链烷基酚 | 4.8 | 0.65 | 3.1 | 无 | 粗筛淘汰：LogP 4.8 > 4.0 |
| L03 | EDTA 样多羧酸 | 3.2 | 0.41 | 2.5 | 无 | 粗筛淘汰：QED 0.41 < 0.5 |
| L04 | 查尔酮 | 2.8 | 0.68 | 3.6 | 有 | 精筛淘汰：PAINS |
| L05 | 复杂大环内酯/多环糖苷样骨架 | 3.5 | 0.58 | 4.6 | 无 | 精筛淘汰：SAS 4.6 > 4.0 |
| L06 | 双吡啶酰胺 | 1.9 | 0.81 | 2.2 | 无 | 命中 |
| L07 | 三苯基膦类 | 4.2 | 0.70 | 3.0 | 无 | 粗筛淘汰：LogP 4.2 > 4.0 |
| L08 | 二芳基醚乙酰胺 | 2.6 | 0.55 | 3.9 | 无 | 命中 |
| L09 | 对苯醌 | 3.0 | 0.62 | 3.3 | 有 | 精筛淘汰：PAINS |
| L10 | 多聚磷酸样 | 1.5 | 0.35 | 2.0 | 无 | 粗筛淘汰：QED 0.35 < 0.5 |

L05 没有完整 SMILES，用大环/多环示意 SVG；其余九张的骨架是依据表格 SMILES 的环/链关系手画的简化示意（内联 SVG，无第三方化学库，不声称立体化学或精确结构）。SMILES 只在展开区作为文本显示。

### 交互与无障碍

- 每个分子是一张 `<details>` 卡：编号、简化骨架、名称、四个属性小标签、状态。默认收起；点击淘汰卡展开原因（如 `LogP 4.8 > 4.0`），点击命中卡也可看判定依据；同时失败多项时原因用 `；` 连接。条件变化时按当前条件重算状态/原因并保留展开项；重置时全部收起。
- 状态用颜色与文字双重区分：命中（青绿）、粗筛淘汰（灰橙）、精筛淘汰（橙红）。
- 计数条同时是 `role="status"`、`aria-live="polite"`、`aria-atomic="true"`；输入改动会实时更新文字与卡片，`运行筛选`也可显式重算并播报。滑杆为原生 range，复选框、按钮、details/summary 均可键盘操作。
- 底部“打开虚拟筛选流程节点”定位并固定打开现有 `compound-library` 节点浮层（不额外改案例筛选）；“下一步：实验确认”是到 `#cases` 的真实相对链接。该动作在窄屏的横向流程里会居中目标节点。
- 10 张卡固定为 **2 排 × 5 列**（上排 L01–L05，下排 L06–L10），`#funnel-grid` 是带 `role="region"`、`tabindex="0"` 的横向滚动区域：列宽 `clamp(156px, 12.4vw, 178px)`，带原生横向滑动条、`scroll-snap` 和“横向滑动或拖动下方滑动条”的可见提示；窄屏一屏只露出部分列，横向拖动或键盘方向键查看其余卡片。条件重算保留当前横向位置，重置回到最左端。所有动画/滚动尊重 `prefers-reduced-motion`。任何示意值都不能被改写成 RDKit 实测、真实活性或论文数据。
- 5.1 把 `.funnel-layout` 在桌面双列改为 `align-items: stretch`；`.funnel-controls` 用纵向 flex，底部 `.funnel-input-note` 以 `margin-top:auto` 贴底，因此左侧“筛选条件”卡与右侧 `.funnel-output`（含底部按钮）的下边缘对齐。≤959px 仍是单列自然高度，不强行拉伸。

## 悬浮目录 TOC

只在主页有目录；四个详情页无 `site-toc`、`toc-drawer` 或目录按钮。目录清单在 `main.js` 的唯一 `tocSections` 中维护，桌面 `#site-toc` 与移动抽屉 `#toc-drawer-nav` 都从同一清单渲染：

1. 01 知识地图 `#knowledge-map`
2. 02 路线决策 `#route-finder`
3. 03 筛选漏斗 `#screening-funnel`
4. 04 案例索引 `#cases`
5. 05 自测 `#quiz`
6. 06 参考文献 `#references`

- 六个目标均为 `scroll-margin-top: 84px`；页面 `html` 不再额外设置 `scroll-padding-top`，避免把偏移叠成 108px。站点 `scroll-behavior: smooth`，reduced-motion 下自动变为即时滚动。点击目录使用真实锚点。
- 宽度：`≥1400px` 为右侧固定卡片，宽 160px（150–176px 内）、圆角 14px、细边框、深色半透明，标题 `CONTENTS / 目录`、编号 + 文字；`960–1399px` 为 46px 窄胶囊轨道，只显示圆点/编号，hover 或 focus 后展开文字，离开/失焦后收起；`<960px` 隐藏侧栏，右下角显示固定在安全区内的“目录”按钮，点击打开原生 `<dialog>` 底部抽屉（可关闭、Esc、点遮罩，链接后自动关闭；移动端焦点在抽屉内）。
- 主页因目录占位而对称收窄 `.container`：`≥1400px` 用 `min(1180px, 100% - 384px)`，`960–1399px` 用 `min(1180px, 100% - 128px)`，`<960px` 恢复原宽度；桌面正文与目录至少留 4px 间距，不遮正文。移动端页脚额外留出底部空间，不给固定“返回顶部”按钮占位（站点当前没有该按钮，也没新增）。
- `IntersectionObserver` 观察六个目标以调度 scrollspy，并用 rAF 合并滚动/尺寸变化；到页底时强制将 `references` 设为当前。只有当前条目的 `aria-current="location"`，Hero 不属于目录，顶部没有当前项。
- 层级：`.site-header` 为 `position: relative; z-index:30`；`.site-toc` 与移动目录按钮为 `z-index:25`；节点浮层仍是 `z-index:1000`。原生 `<dialog>` 位于顶层。
- 桌面固定打开节点浮层时，`body.has-pinned-popover` 让 `.site-toc` 降低透明度并 `pointer-events:none`，关闭后恢复。移动端有节点浮层打开时 `.toc-mobile-toggle` 不可见/不可点；打开目录抽屉会先关闭已有浮层，modal 抽屉打开时背景节点不可交互，避免两个浮层叠加。
- 目录条目有可见文字（紧凑态通过 `aria-label` 补足名称）与 `focus-visible` 样式；不把目录放到详情页。

## 术语速查 `glossary.html`

- 独立页面复用 `style.css` 和同一套字体/深色令牌；DOM 没有 `#site-toc`、`#toc-mobile-toggle`、`#toc-drawer`，`body` 不加 `has-toc`。顶部有 `← 返回主页`、`← 返回知识地图`，主标题“术语速查 / GLOSSARY”；主页顶部导航/页脚、四张详情页页脚和节点浮层底部都能进入本页。
- `glossary-data.js` 暴露 `window.CADD_GLOSSARY`（30 项数组）和 `window.CADD_GLOSSARY_NODE_META`（20 个现有节点的标题/语义色）。每项字段：`id`、`term`、`zh`、`en`、`aliases`、`category`、`definition`、`boundary`、`nodes`、`cases`。`nodes` 只填 `main.js` 现有 id，`cases` 只填 `cases-data.js` 的四个案例 id；没有直接案例的条目 `cases: []`，卡片显示“暂未关联直接案例”，不造链接。
- 30 项按指定清单全部收录：方法类别 9（CADD、SBDD、LBDD、AIDD、分子对接、药效团、QSAR/ML-QSAR、Transformer、强化学习（RL））；计算与模拟 8（MD、RMSD、RMSF、Rg、MM-GBSA、FEP、PLIF、ER（AlphaBind））；配体与成药性 7（LogP、QED、SAS、PAINS、ADMET、SAR、HLMs）；流程与案例 4（虚拟筛选、PCC、PPI、Linker/Payload）；数据格式 2（SMILES、PDB ID）。分类是检索用的主类，不改变每条的定义或边界。
- 每条用短句写定义，并用“边界 / 常见误解”写清楚：MM-GBSA 不是 FEP/绝对 ΔG；ER（AlphaBind）是相对排序分数，不是绝对 Kd；PAINS 只是警示结构、不是活性结论；RMSD/RMSF/Rg 不是同一种量；FEP 不是常规初筛；对接打分不是实验 ΔG；QED/SAS/LogP 不是有效性或安全性；ADMET 预测不是实验安全性；HLMs 的体外 t½ 不是人体半衰期；PCC 没有通用分数线；PDB ID 只指实验结构条目等。未加入虚构数据、文献或数值。
- `glossary.js` 从数据生成卡片与分类按钮：搜索框 `type="search"` 在 `input` 时即时筛选，匹配 `term/zh/en/aliases`，做 NFKC、大小写、空格、连字符、斜杠、括号等归一化（`MM-GBSA` 与 `mmgbsa` 等价）；≤2 个拉丁字符的短查询按完整别名/token 匹配（`ER` 不会命中 `computer` 等词内片段）。分类用 `aria-pressed` 单选，搜索与分类为 AND。顶部“显示 N / 30 个术语”是 `role="status" aria-live="polite"`；无结果显示 `#glossary-empty`，有“清空搜索与筛选”按钮，Esc 清空搜索，Enter 不刷新页面。全部控件为原生 input/button/summary，可 Tab、Enter、Space 操作。
- 每张卡为 `<article>`：术语 + 中文名（若术语本身是中文则不重复显示）、英文全称、定义、边界框、节点 chips、相关案例。节点链是 `./index.html?focus=<id>#knowledge-map`，用 `data-tone` 与小圆点承接节点语义色；案例链是 `./case-*.html`。桌面两列、≤760px 单列；`hidden` 属性负责过滤。搜索/分类/清空/空状态均不落 URL、不刷新页面。

## 案例区、详情页与共享数据

- `#cases` 仍是 4 张轻量索引：`slot/state`、16:9 缩略图、标题、标签、`summaryProblem`、三个 `keyData`、`indexFigureNote` 与一个整卡覆盖的 `<a class="case-more" href="./<id>.html">`；完整 `methodChain`、`limitation`、`citation`、关联节点 chips 不在主页卡片中。
- 标签计数仍为 全部4 / AIDD2 / SBDD3 / Docking3 / MD3 / 干湿闭环3；节点筛选、浮层“查看下方案例”、空状态与 `?focus=` 的逻辑保持原样。
- 四张详情页沿用 3.1 结构与交互：返回栏、标题/标签/卡在哪、三张完整图片组成的可放大画廊（`gallery[0]` 是主图）、方法时间线、结果 + keyData、别忽略、仅 ACLY/Chroman 的两组设计问答、完整引文 + DOI 链接、真实节点 chips、带校徽的简短页脚；均无全局 TOC。
- `cases-data.js` 仍是唯一案例与致谢数据源；`window.CADD_NODE_META` 供详情页 chips 展示标题与语义色，需与 `main.js` 的 `nodes` 同步。四个详情页文件基名必须等于 `case.id`。`window.CADD_IMAGE_CREDITS` 是主页与详情页共用的致谢清单。
- **索引预览与详情图分离**：四张 `case-*.svg` 只由 `indexImage` / `indexImageAlt` 引用于主页；`main.js` 的 `caseCardMarkup()` 优先读这两个字段，旧 `image/imageAlt` 仅作兼容回退。详情页 `case.js` 的 `getFigures()` 只读 `gallery`，不再把顶层主图和索引预览拼接进来。只有 `gallery` 完全缺失时才回退旧 `image`（没有时用 `indexImage`）并强制标“配图占位”。
- 5.1 的第四部分去掉了所有占位/待替换文字：四张索引 SVG 的 `<title>/<desc>`、`CASE xx / … PLACEHOLDER`、副标题与底部胶囊改为“案例索引速览”；`cases-data.js` 的 `indexImageAlt`、`indexFigureNote` 与 `.case-footnote` 同步为中性速览说明。`#cases` 区域没有 `占位|待替换|PLACEHOLDER`，`indexImage` 路径与线稿、配色都没有换。二维码的占位图/占位说明是 5.0 明确要求保留的例外，不属此次清理；`case.js` 真正缺图时的内部 fallback 文案也保留。
- `gallery` 每项的完整结构：

  ```json
  {
    "image": "./assets/case-example-detail-1.svg",
    "imageAlt": "图的内容描述",
    "figureNote": "图注与来源",
    "credit": "署名",
    "license": "许可或重绘说明",
    "licenseUrl": "https://creativecommons.org/licenses/by-nc-nd/4.0/",
    "sourceUrl": "https://doi.org/...",
    "redrawn": true,
    "placeholder": false,
    "width": 1200,
    "height": 675
  }
  ```

  `licenseUrl` 可选（重绘图没有外部许可链接），`width` / `height` 写入真实像素尺寸，避免灯箱和懒加载错位。`figureNote` 写图注与 `Source:`，`credit`、`license`、`sourceUrl` 由图注下方的小字和可点击外链呈现（`target="_blank" rel="noopener noreferrer"`）；灯箱里使用同一份图注、署名、许可与 DOI。`redrawn:true` 显示“重绘示意”，`placeholder:true` 才显示“配图占位”，CC 原图不显示这两种徽标。
- 图集与灯箱图片均为 `object-fit: contain`，取消悬停放大，不裁切、不拉伸、不改色；CC 原图在浅/白底圆角容器中展示，重绘保持深色画布。每页仍是 3 张、16:9 图框、首张主图；方法、结果、设计问答与 citation 等文案未改写。原有 `node-placeholder.svg` 和八张 `case-*-fig*.svg` 已清理。

### 路线/漏斗对节点与筛选的影响

- 路线和漏斗的“打开节点”只滚动并固定打开浮层，不额外动当前案例筛选或选中态；标签点击、地图节点正常点击、浮层 CTA 与四份详情的 `?focus=` 才负责筛选。所有按钮容器和命中节点都来自现有 `nodes` 的真实 id。
- `?focus=` 仍先按 URL `focus` 找到现有节点，再选中、应用节点筛选、定位并固定浮层；无效/已合并 id 静默忽略。其滚动定位会抵消页面锚点的平滑滚动，字体加载后再校正一次，避免底部流程节点被 `#knowledge-map` 拉出视口。

## 自测折叠 `#quiz`

- 5.1 在 `.quiz-panel` 的进度条下用原生 `<details id="quiz-fold" class="quiz-fold">` 包住 `#quiz-list`，默认不带 `open`。初始只显示“展开八道小题”摘要与“单选 · 选择后立即显示解析”提示；`#quiz-list` 仍由 `renderQuiz()` 渲染八题，内容并未删减，只是折叠（CSS 另有 `.quiz-fold:not([open]) > .quiz-list { display:none }`）。展开后摘要切换为“收起八道小题”。
- 进度、得分、重置按钮与 `#quiz-announcement` 都留在 details 外，始终可见/可播报；八题内容、答案锁定、解析与评分逻辑不变。收起不会清空答案，再展开状态仍在；`resetQuiz()` 只重渲染题目数组，不改变 details 的开合状态。TOC 仍有原来的 6 项、没有新增条目，`#quiz` 的锚点与顺序不变。
- 折叠态是语义化的原生 summary，带清晰 `focus-visible`、点击热区与 +/− 状态；浏览器 Tab 顺序不会穿过已折叠内容，展开后选项恢复原来的键盘可达性。

## 图片来源、许可与 AI 使用记录

### 案例 01 / 02：从提供的 PDF 引用完整 CC 原图

从项目随附的本地 PDF 中提取论文自带的整幅内嵌图片对象，不截整页、不裁子图、不拼贴、不叠加标注、不缩放、不重编码。图片只经浏览器 CSS 等比显示，灯箱放大的也仍是同一文件。

| 案例 | 原图位置 | 输出文件 | 尺寸 / 编码 |
| --- | --- | --- | --- |
| 01 Linker-GPT | PDF 第 6 页 Fig. 2（workflow A–C） | `assets/case-linker-gpt-detail-1.png` | 1710×885 PNG |
| 01 Linker-GPT | PDF 第 11 页 Fig. 8（UMAP chemical space） | `assets/case-linker-gpt-detail-2.jpg` | 1578×574 JPEG |
| 01 Linker-GPT | PDF 第 12 页 Fig. 9（generated linkers A/B） | `assets/case-linker-gpt-detail-3.png` | 1694×887 PNG |
| 02 NAMPTi | PDF 第 2 页 Figure 1（A–E 全幅） | `assets/case-nampti-detail-1.png` | 1750×2498 PNG |
| 02 NAMPTi | PDF 第 4 页 Figure 2（docking pose A/B） | `assets/case-nampti-detail-2.png` | 950×1336 PNG |
| 02 NAMPTi | PDF 第 5 页 Figure 3（MM-GBSA violin） | `assets/case-nampti-detail-3.png` | 490×573 PNG |

- 案例 01 文献：Su et al., *Sci Rep* 2025, 15:20525，DOI [10.1038/s41598-025-05555-3](https://doi.org/10.1038/s41598-025-05555-3)。PDF 第 15 页的许可声明为 **CC BY-NC-ND 4.0**；署名按建议使用 `Su A, Luo Y, Zhang C, Duan H.`，许可链接为 <https://creativecommons.org/licenses/by-nc-nd/4.0/>。
- 案例 02 文献：Ruedas et al., *ACS Bio Med Chem Au* 2026, 6:353–367，DOI [10.1021/acsbiomedchemau.6c00047](https://doi.org/10.1021/acsbiomedchemau.6c00047)。PDF 页眉的许可声明为 **CC-BY-NC-ND 4.0**；署名按建议使用 `Ruedas P, Gruss H, Hempelmann A, et al.`，许可链接同上。
- 以上原图仅限课程学习、非商业使用；版权归原作者与期刊。图注与页脚致谢保留了作者/期刊/年份/Fig./许可/DOI，软件界面也把许可和 DOI 做成新窗口外链。若版权方有异议，将移除原图并换成纯重绘示意。

### 案例 03 / 04：不引用 ACS 原图，深色 SVG 重绘

ACS 的 NDI-091143/ACLY 与色满类/PD-L1 论文没有可再分发的开放许可，因此 **没有**把其中的 PDF 图片、裁片或截图放入 `assets/`；只在本地用于核对数据，再按原文文字与数值重新绘制教学示意。`论文/` 不上传。

- 案例 03（依据 Zang et al., *J Chem Inf Model* 2022, 62:3123–3132，DOI [10.1021/acs.jcim.2c00345](https://doi.org/10.1021/acs.jcim.2c00345)）：`case-acly-detail-1.svg` 的 NDI-091143 → 大环化合物 2 的 ring-closing 构象限制示意；`-2.svg` 的 Gly380 / Arg378 / Ile344 / Thr353 氢键与 Phe347 / Phe354 π–π 堆积简化接触图；`-3.svg` 的 HLMs t½ 条形图（3.36 → 531.22 min）。
- 案例 04（依据 Wang et al., *J Chem Inf Model* 2024, 64:4877–4896，DOI [10.1021/acs.jcim.4c00455](https://doi.org/10.1021/acs.jcim.4c00455)）：`case-chroman-detail-1.svg` 的 BMS-1016 → 色满类 (R)-C27 的 ring-close 简化示意；`-2.svg` 的联芳基 / 芳香连接核 / 极性尾链与 Tyr56A、Tyr56B、Tyr123A 的对接模式简化；`-3.svg` 的 HTRF IC50（BMS-202 102.8、BMS-1016 37.2、(R)-C27 18.66 nM）与独立 SPR Kd（(R)-C27 43.7 nM）对比。两指标在图上分栏、不同刻度，不画成同一尺度。
- 六张 SVG 的 `credit` 为 `bdscuit / AI-assisted redraw`，`license` 为“课程学习重绘示意；原始论文版权归 ACS/原作者”，`redrawn:true`、`placeholder:false`，没有伪造开放许可或许可链接；`figureNote` 与图内均可读到“非原文原图”。
- 图中的骨架、口袋、接触线和简化色块不是晶体结构/对接 pose 的逐原子复刻，不应被引用为原始结构图；需要精确结构时回到论文原图。

### 20 个节点缩略图

`assets/node-<id>.svg` 共 20 张，按 `main.js` 的 `nodes[id].thumb` 一一对应，`thumbAlt` 是图标主题描述而非“占位”。统一的 480×360（4:3）深色 `#101722` 画布、圆头圆角线稿、无花哨渐变；按组使用灰蓝（总览）、蓝（SBDD）、紫（LBDD）、青（AIDD）、橙（筛选）、红（闭环）语义色。图标题材覆盖：总览的分子/屏幕；化合物库、粗筛漏斗、精筛曲线、命中→先导→PCC 阶梯；蛋白口袋、对接、RMSD 曲线、先导优化天平；药效团、QSAR 散点、骨架叠合；序列→3D、亲和力排序、SMILES→分子、ADMET 雷达；终端计算、合成/细胞、检测板/曲线、数据反馈闭环。48×36 地图缩略图和 480×360 浮层预览均检查可辨；每张 SVG 内另有 `<title>/<desc>`。

### 中国药科大学归属、致谢与二维码

- `assets/cpu-emblem.png` 是[中国药科大学校长办公室官网的“校徽蓝色.png”](https://xb.cpu.edu.cn/a1/5f/c9102a106847/page.psp)（2023-10-12 发布，300×299 RGBA）的本地副本；原文件未改、未 AI 重画、未外链、未改画成假校徽。页面在深色主题下按 5.1 要求用 CSS `filter: brightness(0) invert(1)` 反白显示，不再带浅色底。仅用作本校学生课程作品的身份归属说明，非商业使用；版权归中国药科大学所有，若校方有异议会移除/改用获授权素材。
- 主页页眉把 28px 校徽放在品牌区域**最左边**，单独链接到 <https://www.cpu.edu.cn>（新窗口、`rel="noopener noreferrer"`）；Hero 导览卡顶部显示 22px 校徽 + “中国药科大学 · 孟目的学院”；主页页脚显示 32px 校徽、学院/班级与“校训 · 精业济群”；四个详情页由 `case.js` 的 `buildFooter()` 渲染 32px 校徽与校训。图片都有本地 `src`、固定宽高和 `alt="中国药科大学校徽"`。
- 主页与四个详情页的页脚均有默认收起的 `<details class="footer-credits">`，标题为“图片来源与致谢 / Image Credits”。内容由 `window.CADD_IMAGE_CREDITS`（在 `cases-data.js`）统一生成：案例 01/02 的 CC 原图及许可；案例 03/04 的重绘声明；节点缩略图的 AI 辅助自绘；漏斗分子的教学示意；校徽版权说明；二维码占位；以及“如版权方有异议，将替换为纯重绘示意。”的兜底句。
- `qr-placeholder.svg` 与主页二维码 img 的地址/宽高/alt/图注保持原样（仍是占位）。四张索引 `case-*.svg` 的线稿与配色保留，5.1 仅改画面内文案与 `<title>/<desc>`；`indexImageAlt`、`indexFigureNote` 和 `.case-footnote` 已改为中性速览图注，不再出现“占位/待替换”。

### AI 使用记录

- AI 辅助网页结构、交互实现、测试与文字整理；本文的数字/文献/链接以随附原 PDF 为准，制作时逐项核对，未编造 DOI、许可、作者或实验数据。
- AI 辅助绘制了 20 个节点图标与案例 03/04 的六张重绘 SVG；它们是标注清楚的**教学示意**，不是论文原图、实验原始数据图或精确结构。案例 03/04 的用户可见文案均未因作图改动。
- 案例 01/02 的六张图片是原论文内嵌文件的直接提取，没有经过 AI 生成、补画、上色、裁剪或拼贴。
- 未公开真实姓名、学号、邮箱；本仓库的问答/内容不冒充同行评议或真实实验记录。发布前由作者复核文字、数值、许可与校徽使用范围。

## 内容与发布前自查

- 不编造实际记录或文献；明确标注教学示意、二维码占位、索引速览、图源/许可与重绘声明；不公开真实姓名、学号、邮箱。所有网页文案、数据、DOI 与图片路径均可离线审查。
- 在 320 / 360 / 390 / 768 / 960 / 1024 / 1400 / 1440px 检查：路线 2 列/单列、漏斗卡固定 2 排 × 5 列且只有卡片区内部横向滚动、TOC 卡片/胶囊/抽屉、目录与正文不重叠、页面本身横向不溢出、长标题/长原因换行；滑杆、复选框、横向滑动条、运行/重置、details 原因展开都可用。
- 检查 6 条路线标题、节点顺序、优先级、Q5 取消、必答题进度；高亮只落在路线节点并按时/点击移除；每条“打开第一个节点”与漏斗“打开筛选流程节点”正确定位并固定浮层。默认漏斗严格 10 → 6 → 3 → 3，样本、阈值、PAINS、QED 舍入和原因均与上表一致。
- 检查 TOC 6 条链接/锚点、当前项 aria-current、页底 references、移动抽屉/遮罩/Esc/关闭按钮/链接关闭、焦点归还，桌面浮层固定时目录提透明度与禁指针，移动端不叠层；打开四个详情页确认完全没有全局目录。
- 检查 `/cadd-map/` 子路径与 `file://` 直接打开、直接点击整卡/节点/章节链接、`?focus=` 回跳、四份详情页 / 案例数据 / 字体 CDN 断网回退。当前只交付静态文件，未实际发布 GitHub。
- 图片专项：主页四张 `indexImage` 仍是 `case-*.svg` 索引速览插图（画面不再有占位文案），详情页三张图均来自 `gallery`、首张是主图，绝不误用索引 SVG；01/02 六张原图的文件字节、格式与尺寸同 PDF 内嵌对象一致（整幅未裁、未改色），03/04 六张 SVG 带“重绘示意”徽标、非原图声明与核对过的数据；页眉与 Hero 校徽为 eager，其余图片 lazy；可见图片加载后 `complete`、`naturalWidth > 0`，隐藏的 dialog 图在灯箱打开时加载；有有效 `alt` 与 `decoding="async"`，且 `object-fit: contain`、页面无横向溢出。
- 详情图注逐图检查 `figureNote`、Credit、License、DOI：01 为 CC BY-NC-ND 4.0、02 为 CC-BY-NC-ND 4.0，均链接到 CC 页面与 DOI；03/04 无外部许可链接、带“非原文原图”；灯箱打开四页的原图/重绘图时图片、图注与链接一致，Esc/遮罩/关闭与焦点归还正常。
- 20 个节点：`nodes[*].thumb` 全部指向对应的 `node-<id>.svg`，无 `node-placeholder.svg` 残留；尺寸 480×360，48×36 缩略图与 480×360 浮层都清楚，`thumbAlt` 与每张 SVG 的 `<title>/<desc>` 为各自主题。`funnelSkeletons` 与教学示意声明未改。
- 校徽在主页页眉、Hero 导览卡、主页页脚、四个详情页页脚各出现，正常加载且源为本地 `assets/cpu-emblem.png`；页眉校徽链接到学校官网并使用安全 rel；28/22/32px 徽章在 320–1440px 不挤压品牌或导航。所有位置的校徽计算样式为透明底 + 反白 filter，官方 PNG 文件未改。主页与四张详情页均有默认收起的 `footer-credits`，展开可见全部条目、外链与兜底句。
- 保留项：`qr-placeholder.svg` 的字节、主页 img 的 src/宽高/alt/图注未改；四张索引 SVG 的线稿与配色未改，仅去占位文本；删掉旧 `node-placeholder.svg` 和八个旧图位后，所有页面及资源请求均无 404。数据 schema 中无旧顶层 `image/imageAlt/figureNote`，但 `main.js` / `case.js` 的旧字段兼容回退仍在。
- 5.1 术语页专项：`glossary.html` 有 30 张卡，分类数量 9/8/7/4/2；所有必需术语、定义、边界、`en`、`aliases` 齐全；`nodes` 全在 20 个现有节点内、`cases` 全在四个现有案例内。初始“显示 30 / 30 个术语”；`MM-GBSA`/`mmgbsa`、`PDB ID`/`pdbid`、`对接`、`强化学习`/`RL`、`AlphaBind`、`自由能微扰` 只命中对应术语，短缩写 `ER` 不会命中 `computer` 内部；每个分类数与搜索+分类交集正确。
- 术语页搜索与键盘：`input` 即时过滤、`aria-pressed` 单选、计数 `role=status` 正确；无结果显示 `#glossary-empty` 与“清空搜索与筛选”，清空后恢复 30；Enter 不刷新、Esc 清空搜索、Tab/Enter/Space 可达；每个节点 chip 是 `./index.html?focus=<id>#knowledge-map`，每个案例链是 `./case-*.html`；390/320 单列、无横向溢出、无任何 TOC 元素，子路径和 `file://` 均能打开。
- 5.1 导航/页眉专项：页眉顺序为校徽 → 品牌；名称/标签/导航/页脚及详情页“相关链接”文字符合新要求，`mhc.cpu.edu.cn` 外链已无残留，术语表入口在主页顶部、主页页脚、四张详情页页脚、节点浮层均正确；320/360/390/768/820/900/960/1440 无重叠或页面溢出；校徽计算样式为透明底且 filter 含 `invert(1)`，官方 PNG 未改；`.hero-affiliation` 的计算字体为 `LXGW WenKai Screen` 而非等宽。
- 5.1 终稿细节：在 960/1024/1100/1440，`.funnel-controls` 与 `.funnel-output` 底部差为 0（±1px），改阈值或重置后仍对齐；`#quiz-fold` 初始关闭，只露出摘要和始终可见的进度/重置；展开后 8 题 24 个选项可作答、收起不丢答案、重置不自动关合；`#cases` 的可见文本、alt 与四张索引 SVG 内文本都不含 `占位|待替换|PLACEHOLDER`，QR 的占位说明仍在。
