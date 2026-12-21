/* ==========================================================================
   CADD 交互式知识地图 · main.js
   纯原生 JavaScript，无框架、无构建步骤、无后端请求。

   修改指南（详细步骤也可查看 README.md）：
   1. 修改 const nodes 中某个节点的文案、缩略图和释义。现有 20 个概念：
      19 个地图方法卡片 + 由首页导览卡按钮打开的 CADD 总览。
   2. 案例文字、标签、方法关联、图片、图注与设计问答统一在 cases-data.js 修改。
   3. 修改 const quiz 中的题目、选项、正确答案下标（从 0 开始）与解析。
   4. 地图结构在 mapSpec：改步骤顺序或增删步骤时，记得同时在 nodes 中补全数据。
   5. 每个节点都必须有 thumb / thumbAlt；合并节点的补充说明放在 breakdown 数组。
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
   * 一、可编辑内容：节点
   * ------------------------------------------------------------------------
   * 每个节点包含：
   *   group  : 所属方法与颜色（见 GROUPS）
   *   thumb  : 卡片缩略图和浮层预览共用的图片路径
   *   thumbAlt: 图片替代文本（请写成与该节点相关的说明）
   *   note   : 出现在地图按钮里的极小提示，可省略
   *   brief  : 一句话定位
   *   input  : 输入
   *   output : 输出
   *   tools  : 常用工具 / 模型（通识示例，不是案例数据，也不是工具排名）
   *   caveat : 容易翻车的地方
   *   breakdownTitle / breakdown : 可选，用于在一个节点里拆开讲多个概念
   *
   * 主节点只写方法类别；具体模型名只放在 tools 中。强化学习优化并入
   * 「分子 / 连接子生成」，命中、先导、PCC 合并为「命中 → 先导 → PCC」，
   * 三者差异用 breakdown 讲述。
   * 如需改动关联案例，请同时查看下方 cases 的 tags 与 relatedNodes。
   * ---------------------------------------------------------------------- */

  const nodes = {
    /* —— 六个总览概念 —— */
    cadd: {
      title: '计算机辅助药物发现',
      group: 'overview',
      thumb: './assets/node-cadd.svg',
      thumbAlt: 'CADD 总览图标：屏幕中的分子结构',
      brief: '计算辅助药物发现的总称，不是单个软件。它把结构、配体、数据和 AI 方法组织成可验证的候选与优先级。',
      input: '靶点、配体、序列、结构信息与已有的实验数据',
      output: '候选分子、优先级排序和可检验的假设；最后由实验判定',
      tools: ['对接 · MD · 药效团 / QSAR · AI 预测与生成'],
      caveat: 'CADD 是一个总称，不是某个软件或模型。计算只能给出候选和优先级，不能替代合成、活性与安全性实验。'
    },
    /* —— 虚拟筛选：四个流程步骤 —— */
    'compound-library': {
      title: '化合物库',
      group: 'screening',
      thumb: './assets/node-compound-library.svg',
      thumbAlt: '化合物库图标：多孔板与化合物集合',
      note: '起始集合',
      brief: '虚拟筛选的起点：用于搜索的化合物集合，可以来自商业库、自建库或按需组合的虚拟库。',
      input: '筛选目标与化合物库 / 分子构建规则',
      output: '待筛选的化合物集合',
      tools: ['商业化合物库 / 自建库 / 虚拟组合库（按项目选择）'],
      caveat: '库大不等于机会多。先去重，并留意杂质、泛筛选干扰（PAINS）、稳定性、可获得性与可合成性；库的组成会决定能发现什么化学空间。'
    },
    'coarse-screening': {
      title: '粗筛',
      group: 'screening',
      thumb: './assets/node-coarse-screening.svg',
      thumbAlt: '粗筛图标：分子进入漏斗并留下少量候选',
      note: '药效团 / 相似性 / 对接',
      brief: '用较快的方法（药效团 / 相似性 / 对接）对化合物库做第一轮缩小，保留值得继续精筛的候选。',
      input: '化合物库与粗筛规则（药效团、相似性或对接）',
      output: '缩小后的候选集合及其初步排序',
      tools: ['药效团搜索', '2D 相似性', '分子对接（按路线组合）'],
      caveat: '粗筛速度优先，可能漏掉新颖骨架，也可能引入假阳性。阈值和特征选择要有依据，不能把第一轮打分当作活性结论。'
    },
    'fine-screening': {
      title: '精筛',
      group: 'screening',
      thumb: './assets/node-fine-screening.svg',
      thumbAlt: '精筛图标：漏斗与复核曲线',
      note: '动态与性质复核',
      brief: '对粗筛留下的候选做更耗时的复核（MD / MM-GBSA / PLIF / ADMET），综合稳定性、相互作用与早期性质进一步排序。',
      input: '粗筛候选、对接 pose 与靶点结构',
      output: '更短的精筛名单和多维度证据',
      tools: ['MD / MM-GBSA', 'PLIF', 'ADMET 预测（按项目组合）'],
      caveat: '精筛仍然不是实验。MM-GBSA 不是 FEP，ADMET 预测只适合早期排序；要写清方法的适用范围，最终仍须实验复核。'
    },
    'hit-lead-pcc': {
      title: '命中 → 先导 → PCC',
      group: 'screening',
      thumb: './assets/node-hit-lead-pcc.svg',
      thumbAlt: '命中、先导与 PCC 图标：逐级递进的胶囊阶梯',
      note: '三个递进阶段',
      brief: '虚拟筛选后段的三个递进身份：先有值得确认的命中，再有可优化的先导，最后才可能走到 PCC。',
      input: '筛选排序、确认实验、构效关系与性质 / 安全性数据',
      output: '经确认的命中 → 有优化空间的先导 → 达到项目门槛的临床前候选物',
      tools: ['正交复筛实验', 'SAR 与多目标优化', '项目预设的 PCC 评价门槛（非通用数值）'],
      caveat: '命中只是待确认信号，先导已经过确认并进入优化，PCC 是按项目门槛评价的临床前候选。PCC 不是临床有效性的证明，也没有通用分数线。',
      breakdownTitle: '这三个词怎么分？',
      breakdown: [
        { title: '命中', text: '筛选中出现值得关注的信号后，先做确认实验；命中只是待验证的优先项，还不是先导。' },
        { title: '先导', text: '经确认有活性且有优化空间，可围绕活性、选择性、代谢、溶解度与毒性做多目标优化，活性不是唯一门槛。' },
        { title: 'PCC', text: '优化后按项目预设门槛通过体内外、药代与安全性等评价，准备进入临床前开发；门槛随靶点、适应症和项目阶段而定。' }
      ]
    },

    /* —— SBDD：四个方法步骤 —— */
    'target-structure': {
      title: '靶点结构',
      group: 'sbdd',
      thumb: './assets/node-target-structure.svg',
      thumbAlt: '靶点结构图标：蛋白质轮廓与结合口袋',
      note: '实验优先',
      brief: '为基于结构的设计取得靶点三维结构；优先用实验结构，也可以借助结构预测或同源建模。',
      input: '靶点序列、实验结构数据或结构预测结果',
      output: '可用于检查结合口袋的靶点三维结构',
      tools: ['PDB / EMDB 等结构数据库', 'AlphaFold 等结构预测（示例）', '同源建模（按项目选择）'],
      caveat: '预测结构不是晶体结构。先检查口袋、关键残基、置信度和缺失片段，再决定它是否适合用于对接或其他设计。'
    },
    'molecular-docking': {
      title: '分子对接',
      group: 'sbdd',
      thumb: './assets/node-molecular-docking.svg',
      thumbAlt: '分子对接图标：配体进入蛋白质口袋',
      note: 'pose + score',
      brief: '把配体放进靶点口袋，搜索可能的结合 pose 并打分，用来提出和排序结合假设。',
      input: '靶点三维结构 + 一组配体结构',
      output: 'pose / 结合构象、打分排序与相互作用线索',
      tools: ['AutoDock Vina', 'Glide', 'GOLD（对接程序示例）'],
      caveat: '打分不等于真实 ΔG；受体常常被当作刚性。PPI 的平坦界面容易产生假阳性，需要 PLIF、MD 或实验复核。'
    },
    'md-validation': {
      title: 'MD 验证',
      group: 'sbdd',
      thumb: './assets/node-md-validation.svg',
      thumbAlt: 'MD 验证图标：收敛的 RMSD 曲线',
      note: '动态复核',
      brief: '用分子动力学观察结合体系随时间是否稳定，复核静态对接 pose 是否站得住。',
      input: '对接得到的复合物结构',
      output: '稳定性指标与动态相互作用线索',
      tools: ['GROMACS', 'AMBER', 'OpenMM（MD 引擎示例）'],
      caveat: '可观察 Cα RMSD 平台、配体 RMSD、RMSF、Rg、氢键占比、MM-GBSA 等；但采样和力场有限，MM-GBSA 不是 FEP。'
    },
    'lead-optimization': {
      title: '先导优化',
      group: 'sbdd',
      thumb: './assets/node-lead-optimization.svg',
      thumbAlt: '先导优化图标：权衡配体性质的天平',
      note: '多目标平衡',
      brief: '围绕先导化合物同时优化活性、选择性、代谢、溶解性和毒性等多个目标。',
      input: '经确认的先导化合物、SAR 与性质数据',
      output: '更平衡的候选分子与下一轮设计假设',
      tools: ['SAR', '生物电子等排', '前药 / 骨架跃迁（优化策略）'],
      caveat: '不是只追着活性数字优化。选择性、代谢稳定性、溶解度与毒性要一起平衡，并回到实验验证。'
    },

    /* —— LBDD：三个方法步骤 —— */
    'pharmacophore-modeling': {
      title: '药效团建模',
      group: 'lbdd',
      thumb: './assets/node-pharmacophore-modeling.svg',
      thumbAlt: '药效团建模图标：分子与虚线特征球',
      note: '共同特征',
      brief: '抽象一组活性分子的共同特征与空间约束，形成用于搜索或评价候选的假设模型。',
      input: '已知活性配体集合与构象信息',
      output: '药效团特征及其空间关系',
      tools: ['药效团建模 / 搜索软件（按项目选用）'],
      caveat: '药效团是假设模型，不是结合自由能。特征选得少会泛化，选得多可能过拟合，需要用活性数据来验证。'
    },
    'qsar-ml': {
      title: 'QSAR / ML-QSAR',
      group: 'lbdd',
      thumb: './assets/node-qsar-ml.svg',
      thumbAlt: 'QSAR 图标：散点与回归线',
      note: '描述符 + 活性',
      brief: '用分子描述符与活性数据建立定量关系或机器学习模型，用于活性预测和候选排序。',
      input: '结构描述符与质量可靠的活性数据',
      output: '预测值、排序，以及在适用域内的趋势判断',
      tools: ['RDKit（描述符）', 'scikit-learn / XGBoost（模型示例）'],
      caveat: '关键是数据质量与适用域。超出训练化学空间的外推不可信；模型可能学到相关性，但相关不等于因果。'
    },
    'similarity-scaffold': {
      title: '相似性 / 骨架跃迁',
      group: 'lbdd',
      thumb: './assets/node-similarity-scaffold.svg',
      thumbAlt: '相似性图标：叠合的六元环骨架与箭头',
      note: '换骨架，留特征',
      brief: '从已知活性配体出发寻找相似分子，或更换骨架同时保留关键药效特征。',
      input: '参考活性配体与分子库 / 待改造骨架',
      output: '相似性排序或新骨架候选',
      tools: ['RDKit 指纹 + Tanimoto 相似性（示例）', '骨架跃迁（设计策略）'],
      caveat: '相似不等于活性相同。换骨架必须重新检查药效特征、选择性与可合成性，不能只看相似性分数。'
    },

    /* —— AIDD：五个方法步骤 —— */
    'structure-prediction': {
      title: '结构预测',
      group: 'aidd',
      thumb: './assets/node-structure-prediction.svg',
      thumbAlt: '结构预测图标：珠状序列与折叠结构',
      note: '序列 → 3D',
      brief: '从蛋白质序列预测三维结构，为口袋检查和后续设计提供起点。',
      input: '靶点氨基酸序列（可含同源信息）',
      output: '预测的靶点三维结构及置信度信息',
      tools: ['AlphaFold（代表模型）', '其他结构预测方法（按项目选择）'],
      caveat: '预测结构不是晶体结构。重点检查口袋、关键残基、置信度和缺失区域；功能结论仍需实验验证。'
    },
    'affinity-prediction': {
      title: '亲和力 / 性质预测',
      group: 'aidd',
      thumb: './assets/node-affinity-prediction.svg',
      thumbAlt: '亲和力预测图标：从长到短的排序条',
      note: '预测排序',
      brief: '从序列、结构或复合物信息预测结合强弱或性质排序，帮助优先选择候选。',
      input: '靶点 / 配体序列或结构信息',
      output: '预测分数或排序，不等同于实测亲和力',
      tools: ['AlphaBind（代表模型；ER 为输出分数）'],
      caveat: 'AlphaBind 的 ER 用于候选之间的相对排序，不是绝对 Kd。预测排序不能代替结合与功能实验。'
    },
    'molecule-generation': {
      title: '分子 / 连接子生成',
      group: 'aidd',
      thumb: './assets/node-molecule-generation.svg',
      thumbAlt: '分子生成图标：SMILES 输入与生成分子',
      note: '生成 + RL 优化',
      brief: '用 SMILES 或图表示生成新分子与连接子结构，为设计提供可检验的候选。',
      input: '生成任务，以及（若有）片段、靶点或连接位点等条件',
      output: '候选 SMILES / 图结构，需再筛选和评估',
      tools: ['Linker-GPT（无条件生成）', 'DRlinker', 'Link-INVENT（条件生成示例）', 'REINVENT 等 RL 框架（示例）'],
      caveat: 'Linker-GPT 是无条件生成；条件生成也要有片段或结构约束。强化学习可以参与优化，但奖励约束过窄会让多样性下降，奖励也可能被“钻空子”。生成结果只算候选，仍需性质过滤与实验复核。',
      breakdownTitle: '强化学习优化放在哪？',
      breakdown: [
        { title: '强化学习优化', text: '它不是另一个独立的生成节点，而是训练生成模型的一种策略：用奖励信号多轮调整模型，推动指定性质优化。需要检查奖励设计、多样性、化学可行性与实验证据。' }
      ]
    },
    'admet-prediction': {
      title: 'ADMET 预测',
      group: 'aidd',
      thumb: './assets/node-admet-prediction.svg',
      thumbAlt: 'ADMET 预测图标：五边形雷达图',
      note: '早期排序',
      brief: '在早期预测吸收、分布、代谢、排泄与毒性相关性质，帮助排序和淘汰明显高风险的候选。',
      input: '候选分子结构（及可选的实验或计算特征）',
      output: 'ADMET 相关性质的预测标签或风险排序',
      tools: ['ADMETlab 2.0', 'SwissADME（预测工具示例）'],
      caveat: '只适合早期排序。代谢稳定性最终常回到 HLMs 等实验，毒性需要细胞、动物乃至临床研究，预测不能当成安全性结论。'
    },

    /* —— 干湿闭环：四个步骤 —— */
    'computational-prediction': {
      title: '计算预测',
      group: 'loop',
      thumb: './assets/node-computational-prediction.svg',
      thumbAlt: '计算预测图标：终端屏幕与数据节点',
      note: '提出候选',
      brief: '用结构、配体或 AI 方法提出下一轮要做的候选分子和可检验的预测。',
      input: '靶点 / 配体信息与已有实验数据',
      output: '候选分子、优先级与明确的待验证假设',
      tools: ['对接 / MD / QSAR / AI 预测等计算工具'],
      caveat: '模型输出是待验证预测。要交代不确定性和适用域，不能把计算排序当成实验结果。'
    },
    'synthesize-express': {
      title: '合成 / 表达',
      group: 'loop',
      thumb: './assets/node-synthesize-express.svg',
      thumbAlt: '合成与表达图标：烧瓶与细胞',
      note: '让候选可测',
      brief: '把计算提出的分子做成实物：小分子走化学合成，蛋白或抗体等生物大分子通常走表达与纯化。',
      input: '候选分子结构与合成 / 表达设计',
      output: '有足够纯度与数量的测试样品',
      tools: ['化学合成路线', '蛋白 / 抗体表达与纯化（按分子类型）'],
      caveat: '可合成、可表达不等于有活性。纯度、盐型、稳定性、溶解度与批次一致性都会影响后续测试，阴性结果也可能来自样品问题。'
    },
    assays: {
      title: '实验测试',
      group: 'loop',
      thumb: './assets/node-assays.svg',
      thumbAlt: '实验检测图标：多孔板与响应曲线',
      note: '产生证据',
      brief: '用实验检验候选的活性与选择性，以及化学、代谢或制剂相关的稳定性与安全性。',
      input: '测试样品与明确的实验方案',
      output: '活性、毒性、稳定性等可追溯的实验数据',
      tools: ['酶学 / 细胞活性实验', '毒性评价', '稳定性测试（按项目设计）'],
      caveat: '体外结果不能直接外推到临床。实验条件、对照、重复和样本处理要一致，阴性结果同样需要记录与分析。'
    },
    'data-feedback': {
      title: '数据反馈',
      group: 'loop',
      thumb: './assets/node-data-feedback.svg',
      thumbAlt: '数据反馈图标：数据表与循环箭头',
      note: '回到下一轮',
      brief: '把实验结果整理、核对后反馈给模型或设计假设，修正下一轮的计算与合成选择。',
      input: '经质控的实验结果与实验条件记录',
      output: '更新后的数据、模型 / 规则与下一轮假设',
      tools: ['实验记录 / 结构化数据表', '模型再训练或规则更新'],
      caveat: '只报告阳性结果、忽略失败化合物或数据泄漏会误导下一轮。反馈的不只是数值，还有实验条件、质控和不确定性。'
    }
  };

  /* 分组只负责显示名称、浮层眉题与配色。 */
  const groups = {
    overview: { label: '总览', tone: 'overview', kicker: 'OVERVIEW / 总览' },
    sbdd: { label: 'SBDD', tone: 'sbdd', kicker: 'SBDD / 基于结构' },
    lbdd: { label: 'LBDD', tone: 'lbdd', kicker: 'LBDD / 基于配体' },
    aidd: { label: 'AIDD', tone: 'aidd', kicker: 'AIDD / 人工智能' },
    screening: { label: '虚拟筛选', tone: 'screen', kicker: 'VIRTUAL SCREENING / 流程层' },
    loop: { label: '干湿闭环', tone: 'loop', kicker: 'DRY–WET LOOP / 干湿闭环' }
  };

  /* 地图的阅读顺序。修改这里可以调整步骤次序；节点内容请在上方 nodes 中改。 */
  const mapSpec = {
    screen: {
      overline: 'FLOW LAYER / 流程层',
      title: '虚拟筛选',
      summary: '跨方法流程层，不是一种设计方法。',
      label: '虚拟筛选流程：从化合物库到命中、先导与 PCC',
      steps: ['compound-library', 'coarse-screening', 'fine-screening', 'hit-lead-pcc']
    },
    pillars: [
      {
        id: 'sbdd',
        overline: 'SBDD / 01',
        title: '基于结构',
        summary: '已知或可预测靶点三维结构，围绕结合口袋做设计。',
        label: 'SBDD 基于结构步骤',
        steps: ['target-structure', 'molecular-docking', 'md-validation', 'lead-optimization']
      },
      {
        id: 'lbdd',
        overline: 'LBDD / 02',
        title: '基于配体',
        summary: '不依赖靶点三维结构，从已知活性配体总结规律。',
        label: 'LBDD 基于配体步骤',
        steps: ['pharmacophore-modeling', 'qsar-ml', 'similarity-scaffold']
      },
      {
        id: 'aidd',
        overline: 'AIDD / 03',
        title: '人工智能',
        summary: '用模型预测结构、性质与生成候选，再用实验反馈迭代。',
        label: 'AIDD 人工智能步骤',
        steps: ['structure-prediction', 'affinity-prediction', 'molecule-generation', 'admet-prediction']
      }
    ],
    loop: {
      overline: 'FEEDBACK LOOP / 干湿闭环',
      title: '干湿闭环',
      summary: '计算提出假设，实验产生证据，数据回到下一轮。',
      label: '干湿闭环步骤',
      steps: ['computational-prediction', 'synthesize-express', 'assays', 'data-feedback']
    }
  };

  /* ------------------------------------------------------------------------
   * 二、案例数据（共享）
   * ------------------------------------------------------------------------
   * 四个案例统一放在 cases-data.js 的 window.CADD_CASES 中，主页索引与详情页
   * 共用同一份数据，避免文案或引文漂移。修改案例文字、图注、设计问答与引文时，
   * 请编辑 cases-data.js，不要在主页脚本里另存一份。
   * ---------------------------------------------------------------------- */

  const cases = Array.isArray(window.CADD_CASES) ? window.CADD_CASES : [];

  /* 案例区顶部的快速标签，顺序即显示顺序。 */
  const tagFilters = ['全部', 'AIDD', 'SBDD', 'Docking', 'MD', '干湿闭环'];
  const caseTagTones = { AIDD: 'aidd', SBDD: 'sbdd', Docking: 'sbdd', MD: 'sbdd', 干湿闭环: 'loop' };

  /* ------------------------------------------------------------------------
   * 三、可编辑内容：八道自测
   * ------------------------------------------------------------------------
   * answer 是 options 中正确选项的下标，从 0 开始（0 = 第一项）。
   * ---------------------------------------------------------------------- */

  const quiz = [
    {
      id: 'q1',
      prompt: '哪个属于 LBDD？',
      options: ['药效团 / QSAR', '分子对接', 'MD 验证'],
      answer: 0,
      explanation: 'LBDD 从已知活性配体总结规律，药效团与 QSAR 都属于这条路线；分子对接和 MD 通常依赖靶点三维结构，是 SBDD 的常见工具。'
    },
    {
      id: 'q2',
      prompt: '分子对接打分与真实结合自由能的关系？',
      options: ['打分就是实验 ΔG', '打分是近似 / 经验排序，不等于真实 ΔG', '打分能替代 FEP'],
      answer: 1,
      explanation: '分子对接打分用于构象搜索和近似排序，不等于实验测得的真实结合自由能 ΔG，也不能替代 FEP 等更严格的计算或实验验证。'
    },
    {
      id: 'q3',
      prompt: 'MD 里 RMSD 主要用来看什么？',
      options: ['当前构象相对参考构象偏离多少、是否平衡', '每个残基的局部波动', '分子整体紧凑度'],
      answer: 0,
      explanation: 'RMSD 衡量当前构象相对参考构象的偏离，常用来观察体系是否达到平衡。每个残基的局部波动通常看 RMSF，整体紧凑度通常看 Rg。'
    },
    {
      id: 'q4',
      prompt: 'Rg（回转半径）主要反映什么？',
      options: ['整体紧实度 / 折叠是否松散', '配体结合 pose', '打分函数误差'],
      answer: 0,
      explanation: 'Rg 是回转半径，主要反映结构的整体紧实度以及折叠是否变得松散；它不是配体结合 pose 或打分函数误差的指标。'
    },
    {
      id: 'q5',
      prompt: 'AlphaBind 输出的 ER 主要用于？',
      options: ['绝对 Kd', '候选相对排序', '直接替代湿实验'],
      answer: 1,
      explanation: 'AlphaBind 的 ER 用于候选之间的相对排序，不能直接当作实验测得的绝对 Kd，也不能单独代替结合、功能或其它湿实验。'
    },
    {
      id: 'q6',
      prompt: 'Linker-GPT 的主要局限？',
      options: ['无条件输入，缺少抗体 / Payload 与 3D 约束', '只能做 MD', '不能生成 SMILES'],
      answer: 0,
      explanation: 'Linker-GPT 属于无条件生成：没有把抗体、Payload 或三维几何作为输入约束，所以生成的连接子仍只是待验证候选。它能生成 SMILES，也不只是用来做 MD。'
    },
    {
      id: 'q7',
      prompt: '虚拟筛选在 CADD 里的定位？',
      options: ['与 SBDD、LBDD 并列的第三种设计方法', '跨方法的流程层，把粗筛、精筛、命中 → 先导 → PCC 串起来', '只适用于 AI'],
      answer: 1,
      explanation: '虚拟筛选不是第三种设计方法，而是一条跨方法的流程层：它把药效团、相似性、对接、MD、ADMET 等工具组织成从化合物库到候选的逐步筛选流程。'
    },
    {
      id: 'q8',
      prompt: '关于干湿闭环，哪句更严谨？',
      options: ['计算排序高就可以直接认定有效', '阴性 / 失败数据可以不用回填', '计算结果只是预测，需合成 / 测试验证并如实反馈'],
      answer: 2,
      explanation: '计算结果只是待验证的预测，必须经过合成 / 表达、活性 / 毒性与稳定性等实验测试，并把包括阴性结果在内的数据如实回填，才能进入下一轮迭代。'
    }
  ];

  /* ------------------------------------------------------------------------
   * 四、路线决策器、筛选漏斗与页面目录的数据
   * ------------------------------------------------------------------------
   * 路线里的节点 id 必须来自上方 nodes；这些仅供学习导览，不是项目决策系统。
   * 漏斗里的十个分子与属性全部是教学示意值，不是论文数据或真实活性。
   * ---------------------------------------------------------------------- */

  const routeDefinitions = {
    sbdd: {
      title: 'SBDD：先结构，再对接与 MD',
      nodes: ['target-structure', 'molecular-docking', 'md-validation', 'lead-optimization'],
      lead: '你有一个可用的靶点 3D 结构，并且想先找结合 pose 或优先 3D 精度，先从结构出发。',
      reason: '有口袋先看结合模式；对接打分只是排序，MD 复核动态稳定性。'
    },
    structure: {
      title: 'AIDD 结构预测 → SBDD',
      nodes: ['structure-prediction', 'target-structure', 'molecular-docking', 'md-validation'],
      lead: '目前没有确认的 3D 结构，但你有氨基酸序列，可以先做结构预测。',
      reason: '先拿预测结构检查口袋与置信度，再决定是否用于对接。'
    },
    lbdd: {
      title: 'LBDD：从已知活性推未知候选',
      nodes: ['pharmacophore-modeling', 'qsar-ml', 'similarity-scaffold'],
      lead: '目前没有可用的 3D 结构，但手头有已知活性配体或 SAR 数据，适合从配体出发。',
      reason: '从活性配体总结特征或模型；外推要谨慎。'
    },
    generate: {
      title: 'AIDD 生成 + 性质预测 + SBDD/MD 复核',
      nodes: ['molecule-generation', 'admet-prediction', 'molecular-docking', 'md-validation'],
      lead: '你选择先做全新分子或连接子生成，把候选、性质预测与下游复核串起来。',
      reason: '生成只是候选；无条件生成如 Linker-GPT 不读抗体/Payload，还需约束和实验。'
    },
    admet: {
      title: 'ADMET 预测 + 干湿闭环',
      nodes: ['admet-prediction', 'synthesize-express', 'assays', 'data-feedback'],
      lead: '你选择先预测 ADMET 与成药性，再把合成、实验和数据反馈接上。',
      reason: '预测只做早期排序；代谢稳定性最终常回 HLMs 等实验。'
    },
    overview: {
      title: '先看总览与虚拟筛选流程',
      nodes: ['cadd', 'compound-library', 'coarse-screening', 'fine-screening'],
      lead: '必答信息还不完整，或当前组合没有更具体的起点，先按通用入口看总览与虚拟筛选。',
      reason: '先把地图走一遍，再按手里的数据补路线。'
    }
  };

  const funnelDefaults = { logp: 4, qed: 0.5, sas: 4, excludePains: true };

  const funnelMolecules = [
    { id: 'L01', name: "4'-羟基苯甲酰苯胺（芳酰胺）", smiles: 'O=C(Nc1ccc(O)cc1)c1ccccc1', logp: 2.1, qed: 0.72, sas: 2.8, pains: false, defaultNote: '命中' },
    { id: 'L02', name: '长链烷基酚', smiles: 'CCCCCCCCCCCCc1ccc(O)cc1', logp: 4.8, qed: 0.65, sas: 3.1, pains: false, defaultNote: '粗筛淘汰：LogP 4.8 > 4.0' },
    { id: 'L03', name: 'EDTA 样多羧酸', smiles: 'O=C(O)CN(CC(=O)O)CCN(CC(=O)O)CC(=O)O', logp: 3.2, qed: 0.41, sas: 2.5, pains: false, defaultNote: '粗筛淘汰：QED 0.41 < 0.5' },
    { id: 'L04', name: '查尔酮', smiles: 'O=C(/C=C/c1ccccc1)c1ccccc1', logp: 2.8, qed: 0.68, sas: 3.6, pains: true, defaultNote: '精筛淘汰：PAINS' },
    { id: 'L05', name: '复杂大环内酯/多环糖苷样骨架', smiles: '无完整 SMILES；用大环/多环示意 SVG', logp: 3.5, qed: 0.58, sas: 4.6, pains: false, defaultNote: '精筛淘汰：SAS 4.6 > 4.0' },
    { id: 'L06', name: '双吡啶酰胺', smiles: 'O=C(Nc1ccncc1)c1ccncc1', logp: 1.9, qed: 0.81, sas: 2.2, pains: false, defaultNote: '命中' },
    { id: 'L07', name: '三苯基膦类', smiles: 'c1ccc(P(c2ccccc2)c2ccccc2)cc1', logp: 4.2, qed: 0.7, sas: 3.0, pains: false, defaultNote: '粗筛淘汰：LogP 4.2 > 4.0' },
    { id: 'L08', name: '二芳基醚乙酰胺', smiles: 'COc1ccc(OCC(=O)Nc2ccc(Cl)cc2)cc1', logp: 2.6, qed: 0.55, sas: 3.9, pains: false, defaultNote: '命中' },
    { id: 'L09', name: '对苯醌', smiles: 'O=C1C=CC(=O)C=C1', logp: 3.0, qed: 0.62, sas: 3.3, pains: true, defaultNote: '精筛淘汰：PAINS' },
    { id: 'L10', name: '多聚磷酸样', smiles: 'O=P(O)(O)OP(=O)(O)OP(=O)(O)O', logp: 1.5, qed: 0.35, sas: 2.0, pains: false, defaultNote: '粗筛淘汰：QED 0.35 < 0.5' }
  ];

  const tocSections = [
    { id: 'knowledge-map', index: '01', label: '知识地图' },
    { id: 'route-finder', index: '02', label: '路线决策' },
    { id: 'screening-funnel', index: '03', label: '筛选漏斗' },
    { id: 'cases', index: '04', label: '案例索引' },
    { id: 'quiz', index: '05', label: '自测' },
    { id: 'references', index: '06', label: '参考文献' }
  ];

  /* ------------------------------------------------------------------------
   * 五、页面渲染
   * ---------------------------------------------------------------------- */

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const mapCanvas = $('#map-canvas');
  const tagFilterBox = $('#tag-filters');
  const caseGrid = $('#case-grid');
  const caseStatus = $('#case-status');
  const caseScope = $('#case-scope');
  const caseEmpty = $('#case-empty');
  const emptyTitle = $('#empty-title');
  const emptyDesc = $('#empty-desc');
  const casesHeading = $('#cases-heading');
  const footerCreditsRoot = $('#site-credits');

  const routeForm = $('#route-form');
  const routeResult = $('#route-result');
  const routeProgress = $('#route-progress');
  const routeLive = $('#route-live');

  const funnelLogp = $('#funnel-logp');
  const funnelQed = $('#funnel-qed');
  const funnelSas = $('#funnel-sas');
  const funnelExcludePains = $('#funnel-exclude-pains');
  const funnelStages = $('#funnel-stages');
  const funnelGrid = $('#funnel-grid');
  const funnelSummary = $('#funnel-summary');
  const funnelOpenNode = $('#funnel-open-node');
  const funnelRun = $('#funnel-run');
  const funnelReset = $('#funnel-reset');

  const siteToc = $('#site-toc');
  const tocMobileToggle = $('#toc-mobile-toggle');
  const tocDrawer = $('#toc-drawer');
  const tocDrawerNav = $('#toc-drawer-nav');
  const tocDrawerClose = $('.toc-drawer-close');
  const desktopTocQuery = window.matchMedia('(min-width: 960px)');

  const quizList = $('#quiz-list');
  const quizProgress = $('#quiz-progress');
  const quizProgressBar = $('#quiz-progress-bar');
  const quizScore = $('#quiz-score');
  const quizReset = $('#quiz-reset');
  const quizAnnouncement = $('#quiz-announcement');

  const popoverEl = $('#node-popover');
  const popoverContent = $('#popover-content');
  const popoverArrow = $('#popover-arrow');
  const popoverCaseCount = $('#popover-case-count');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobilePopoverQuery = window.matchMedia('(max-width: 760px)');

  const state = {
    caseFilter: { kind: 'all' },
    selectedNodeId: null,
    answers: new Map()
  };

  const routeState = {
    answers: { q1: null, q2: null, q3: null, q4: null, q5: null },
    currentId: 'overview',
    highlightTimer: 0
  };

  let funnelFrame = 0;
  let tocFrame = 0;
  let tocActiveId = '';
  let tocDrawerRestoreFocus = false;

  /* 全站只有一个浮层，用它记录当前显示的是哪个节点、是否已固定。 */
  const popover = {
    nodeId: null,
    trigger: null,
    pinned: false,
    showTimer: 0,
    hideTimer: 0,
    suppressFocusOpen: false
  };

  const ARROW_RIGHT = '<svg viewBox="0 0 24 12" aria-hidden="true" focusable="false"><path d="M1 6h20M16 1l5 5-5 5"/></svg>';
  const ARROW_DOWN = '<svg viewBox="0 0 12 24" aria-hidden="true" focusable="false"><path d="M6 1v20M1 16l5 5 5-5"/></svg>';
  const SWIPE_ICON = '<svg viewBox="0 0 22 12" aria-hidden="true" focusable="false"><path d="M1 6h20M5 2 1 6l4 4M17 2l4 4-4 4"/></svg>';
  const CLOSE_ICON = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="m2 2 10 10M12 2 2 12"/></svg>';

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => {
    switch (character) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '"': return '&quot;';
      case "'": return '&#39;';
      default: return character;
    }
  });

  const pad2 = (number) => String(number).padStart(2, '0');

  function getTone(groupId) {
    return groups[groupId]?.tone || 'overview';
  }

  function renderMap() {
    const screen = mapSpec.screen;

    const screenBand = `
      <section class="map-band map-band--screen" data-tone="screen" aria-labelledby="screen-band-heading">
        <div class="band-head">
          <div class="band-heading">
            <p class="band-overline">${escapeHTML(screen.overline)}</p>
            <h3 class="band-title" id="screen-band-heading">${escapeHTML(screen.title)}</h3>
          </div>
          <p class="band-deck">${escapeHTML(screen.summary)}</p>
        </div>
        <p class="scroll-hint" aria-hidden="true">${SWIPE_ICON}横向滑动，查看完整流程</p>
        <div class="flow-scroll">
          ${flowTrackMarkup(screen.steps, 'screen', screen.label)}
        </div>
      </section>`;

    const pillars = mapSpec.pillars.map((pillar) => {
      return `
        <article class="pillar" data-tone="${getTone(pillar.id)}" aria-labelledby="pillar-${pillar.id}-heading">
          <header class="pillar-heading">
            <p class="pillar-overline">${escapeHTML(pillar.overline)}</p>
            <h3 class="pillar-title" id="pillar-${pillar.id}-heading">${escapeHTML(pillar.title)}</h3>
            <p class="pillar-deck">${escapeHTML(pillar.summary)}</p>
          </header>
          <ol class="pillar-track" aria-label="${escapeHTML(pillar.label)}">
            ${pillarTrackMarkup(pillar.steps)}
          </ol>
        </article>`;
    }).join('');

    const loop = mapSpec.loop;
    const loopBand = `
      <section class="map-band map-band--loop" data-tone="loop" aria-labelledby="loop-band-heading">
        <div class="band-head">
          <div class="band-heading">
            <p class="band-overline">${escapeHTML(loop.overline)}</p>
            <h3 class="band-title" id="loop-band-heading">${escapeHTML(loop.title)}</h3>
          </div>
          <p class="band-deck">${escapeHTML(loop.summary)}</p>
        </div>
        <p class="scroll-hint" aria-hidden="true">${SWIPE_ICON}横向滑动，查看完整闭环</p>
        <div class="flow-scroll">
          ${flowTrackMarkup(loop.steps, 'loop', loop.label)}
        </div>
        <p class="loop-return"><span class="loop-return-mark" aria-hidden="true">↺</span><span>数据反馈 → 回到计算预测，进入下一轮迭代</span></p>
      </section>`;

    mapCanvas.innerHTML = screenBand + `<div class="pillar-grid">${pillars}</div>` + loopBand;
  }

  function stepButtonMarkup(nodeId, index) {
    const node = nodes[nodeId];
    const accessibleName = node.note ? `${node.title}：${node.note}` : node.title;

    return `
      <button type="button" class="step-node node-trigger" data-node="${escapeHTML(nodeId)}" aria-label="${escapeHTML(accessibleName)}" aria-haspopup="dialog" aria-controls="node-popover" aria-expanded="false">
        <span class="step-thumb"><img src="${escapeHTML(node.thumb)}" width="48" height="36" loading="lazy" decoding="async" alt="${escapeHTML(node.thumbAlt)}" draggable="false"></span>
        <span class="step-copy">
          <span class="step-heading"><span class="step-number" aria-hidden="true">${pad2(index + 1)}</span><span class="step-name">${escapeHTML(node.title)}</span></span>
          ${node.note ? `<span class="step-note">${escapeHTML(node.note)}</span>` : ''}
        </span>
      </button>`;
  }

  function flowTrackMarkup(stepIds, modifier, label) {
    const items = stepIds.map((nodeId, index) => {
      const arrow = index > 0 ? `<li class="flow-arrow" aria-hidden="true">${ARROW_RIGHT}</li>` : '';
      return `${arrow}
        <li class="flow-item">
          ${stepButtonMarkup(nodeId, index)}
        </li>`;
    }).join('');

    return `<ol class="flow-track flow-track--${modifier}" aria-label="${escapeHTML(label)}">${items}</ol>`;
  }

  function pillarTrackMarkup(stepIds) {
    return stepIds.map((nodeId, index) => {
      const arrow = index > 0 ? `<li class="pillar-arrow" aria-hidden="true">${ARROW_DOWN}</li>` : '';
      return `${arrow}
        <li class="pillar-step">
          ${stepButtonMarkup(nodeId, index)}
        </li>`;
    }).join('');
  }

  function getCaseCountForTag(tag) {
    if (tag === '全部') return cases.length;
    return cases.filter((item) => item.tags.includes(tag)).length;
  }

  function renderFilters() {
    tagFilterBox.innerHTML = tagFilters.map((tag) => `
      <button class="filter-button" type="button" data-tag="${escapeHTML(tag)}" aria-pressed="false">
        ${escapeHTML(tag)}<span class="filter-count" aria-hidden="true">${getCaseCountForTag(tag)}</span>
      </button>`).join('');
  }

  function caseCardMarkup(item) {
    const tagMarkup = item.tags.map((tag) => `<span class="case-tag case-tag--${caseTagTones[tag] || 'neutral'}">${escapeHTML(tag)}</span>`).join('');
    const keyDataMarkup = item.keyData.map((value) => `<li>${escapeHTML(value)}</li>`).join('');
    const detailHref = `./${item.id}.html`;
    const indexImage = item.indexImage || item.image;
    const indexImageAlt = item.indexImageAlt || item.imageAlt;
    const indexFigureNote = item.indexFigureNote || item.figureNote || '';

    return `
      <article class="case-card" data-case-id="${escapeHTML(item.id)}" data-placeholder="${item.placeholder ? 'true' : 'false'}">
        <header class="case-topline">
          <span class="case-slot">${escapeHTML(item.slot)}</span>
          <span class="case-state">${escapeHTML(item.state)}</span>
        </header>
        <figure class="case-figure">
          <div class="case-media">
            <img src="${escapeHTML(indexImage)}" width="800" height="450" loading="lazy" decoding="async" alt="${escapeHTML(indexImageAlt)}">
          </div>
          <figcaption class="figure-note">${escapeHTML(indexFigureNote)}</figcaption>
        </figure>
        <div class="case-index-body">
          <h3 class="case-title">${escapeHTML(item.title)}</h3>
          <div class="case-meta">${tagMarkup}</div>
          <p class="case-summary">${escapeHTML(item.summaryProblem)}</p>
          <ul class="key-data" aria-label="关键数据">${keyDataMarkup}</ul>
          <a class="case-more" href="${escapeHTML(detailHref)}" aria-label="查看完整案例：${escapeHTML(item.title)}">
            <span>查看完整案例</span><span aria-hidden="true">→</span>
          </a>
        </div>
      </article>`;
  }

  function renderCases() {
    caseGrid.innerHTML = cases.map(caseCardMarkup).join('');
  }

  function imageCreditsMarkup() {
    const credits = window.CADD_IMAGE_CREDITS;
    if (!credits || !Array.isArray(credits.items)) return '';
    const itemsMarkup = credits.items.map((item) => {
      const linksMarkup = (item.links || []).map((link) => (
        `<a href="${escapeHTML(link.href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(link.label)}<span aria-hidden="true"> ↗</span></a>`
      )).join('');
      return `<li><strong>${escapeHTML(item.label)}</strong>：${escapeHTML(item.text)}${linksMarkup ? ` <span class="image-credit-links">${linksMarkup}</span>` : ''}</li>`;
    }).join('');
    return `
      <details class="footer-credits">
        <summary>图片来源与致谢 / Image Credits</summary>
        <div class="footer-credits-body">
          <ul>${itemsMarkup}</ul>
          <p class="footer-credits-note">${escapeHTML(credits.note)}</p>
        </div>
      </details>`;
  }

  function renderImageCredits() {
    if (footerCreditsRoot) footerCreditsRoot.innerHTML = imageCreditsMarkup();
  }

  function renderQuiz() {
    quizList.innerHTML = quiz.map((item, index) => `
      <fieldset class="quiz-question" data-question-id="${escapeHTML(item.id)}">
        <legend class="quiz-legend">
          <span class="quiz-number">Q${index + 1} / ${pad2(quiz.length)}</span>
          <span class="quiz-prompt">${escapeHTML(item.prompt)}</span>
        </legend>
        <div class="quiz-options">
          ${item.options.map((option, optionIndex) => `
            <button class="quiz-option" type="button" data-answer-index="${optionIndex}" aria-pressed="false">
              <span class="option-letter" aria-hidden="true">${String.fromCharCode(65 + optionIndex)}</span>
              <span class="option-text">${escapeHTML(option)}</span>
            </button>`).join('')}
        </div>
      </fieldset>`).join('');
  }

  /* ------------------------------------------------------------------------
   * 路线决策器：按文档给出的先后顺序匹配，首次命中即返回。
   * q1 的 unsure 与 none 都按“未确认 3D 结构”处理；未答项不参与匹配。
   * ---------------------------------------------------------------------- */

  function selectRouteId(answers) {
    const hasKnownStructure = answers.q1 === 'experimental' || answers.q1 === 'predicted';

    if (hasKnownStructure && (answers.q4 === 'pose' || answers.q5 === 'precision')) return 'sbdd';
    if (!hasKnownStructure && answers.q3 === 'yes') return 'structure';
    if (!hasKnownStructure && (answers.q2 === 'many' || answers.q2 === 'few')) return 'lbdd';
    if (answers.q4 === 'generate') return 'generate';
    if (answers.q4 === 'admet') return 'admet';
    return 'overview';
  }

  function getRequiredRouteCount() {
    return ['q1', 'q2', 'q3', 'q4'].filter((key) => routeState.answers[key] !== null).length;
  }

  function getCurrentRoute() {
    return routeDefinitions[routeState.currentId] || routeDefinitions.overview;
  }

  function routeStepsMarkup(route) {
    const validNodes = route.nodes.filter((nodeId) => nodes[nodeId]);
    return validNodes.map((nodeId, index) => {
      const node = nodes[nodeId];
      return `
        <li class="route-step" data-node="${escapeHTML(nodeId)}" data-tone="${getTone(node.group)}">
          <span class="route-node-chip"><span class="tone-dot" aria-hidden="true"></span>${escapeHTML(node.title)}</span>
          ${index < validNodes.length - 1 ? '<span class="route-step-arrow" aria-hidden="true">→</span>' : ''}
        </li>`;
    }).join('');
  }

  function routeResultMarkup(route) {
    const requiredCount = getRequiredRouteCount();
    const remaining = 4 - requiredCount;
    const safeFirstNode = route.nodes.find((nodeId) => nodes[nodeId]);
    const stepMarkup = routeStepsMarkup(route);

    return `
      <p class="route-result-kicker">SUGGESTED START / 推荐起点</p>
      <h3 class="route-result-title" id="route-result-title">${escapeHTML(route.title)}</h3>
      <p class="route-result-lead">${escapeHTML(route.lead)}</p>
      <p class="route-result-reason">${escapeHTML(route.reason)}</p>
      ${remaining > 0 ? `<p class="route-result-progress">还有 ${remaining} 道必答题未选，当前是初步起点。</p>` : ''}
      <ol class="route-node-path" aria-label="推荐路线节点">${stepMarkup}</ol>
      <div class="route-result-actions">
        <button class="route-action-button" type="button" data-route-action="highlight">在地图中高亮这条路线</button>
        <button class="route-action-button route-action-button--quiet" type="button" data-route-action="open-first"${safeFirstNode ? '' : ' disabled'}>打开第一个节点</button>
      </div>
      <p class="route-result-disclaimer">学习导览，不是项目决策系统；实际路线取决于数据质量、资源和实验条件。</p>`;
  }

  function syncRouteButtons() {
    $$('.route-choice', routeForm).forEach((button) => {
      const selected = routeState.answers[button.dataset.question] === button.dataset.answer;
      button.setAttribute('aria-pressed', String(selected));
    });
  }

  function announceRoute(message) {
    if (!routeLive) return;
    routeLive.textContent = '';
    window.setTimeout(() => { routeLive.textContent = message; }, 0);
  }

  function clearRouteHighlight() {
    if (routeState.highlightTimer) {
      window.clearTimeout(routeState.highlightTimer);
      routeState.highlightTimer = 0;
    }
    $$('.node-trigger.is-route-highlight').forEach((trigger) => {
      trigger.classList.remove('is-route-highlight');
    });
  }

  function renderRoute(announce = false) {
    if (!routeResult) return;
    routeState.currentId = selectRouteId(routeState.answers);
    const route = getCurrentRoute();
    routeResult.innerHTML = routeResultMarkup(route);
    routeResult.dataset.tone = getTone(nodes[route.nodes.find((nodeId) => nodes[nodeId])]?.group || 'overview');
    if (routeProgress) routeProgress.textContent = `必答题 ${getRequiredRouteCount()} / 4`;
    if (announce) announceRoute(`已更新推荐：${route.title}。`);
  }

  function highlightCurrentRoute() {
    const route = getCurrentRoute();
    const wanted = route.nodes.filter((nodeId) => nodes[nodeId]);
    clearRouteHighlight();

    $$('.node-trigger').forEach((trigger) => {
      if (wanted.includes(trigger.dataset.node)) trigger.classList.add('is-route-highlight');
    });

    const mapSection = $('#knowledge-map');
    if (mapSection) {
      mapSection.scrollIntoView({
        behavior: reducedMotion.matches ? 'auto' : 'smooth',
        block: 'start'
      });
    }

    routeState.highlightTimer = window.setTimeout(() => {
      clearRouteHighlight();
    }, 4500);
    announceRoute(`已在地图中高亮 ${wanted.length} 个节点，约 5 秒后自动取消。`);
  }

  /* 只负责定位并固定打开浮层，不改变当前案例筛选；供路线与漏斗的导览按钮共用。 */
  function openNodePreview(nodeId) {
    if (!nodes[nodeId]) return;
    const trigger = $$('.node-trigger').find((element) => element.dataset.node === nodeId);
    if (!trigger) return;

    clearRouteHighlight();
    if (popover.nodeId) hidePopover({ resetFilter: false });
    trigger.scrollIntoView({
      behavior: reducedMotion.matches ? 'auto' : 'smooth',
      block: 'center',
      inline: 'center'
    });
    showPopover(nodeId, trigger, { pinned: true, focusPopover: false });
    trigger.focus({ preventScroll: true });
  }

  function bindRouteFinder() {
    if (!routeForm || !routeResult) return;

    routeForm.addEventListener('click', (event) => {
      const button = event.target.closest('.route-choice');
      if (!button) return;
      const question = button.dataset.question;
      const answer = button.dataset.answer;
      const turningOffOptional = question === 'q5' && routeState.answers[question] === answer;
      routeState.answers[question] = turningOffOptional ? null : answer;
      clearRouteHighlight();
      syncRouteButtons();
      renderRoute(true);
    });

    routeResult.addEventListener('click', (event) => {
      const action = event.target.closest('[data-route-action]');
      if (!action) return;
      const route = getCurrentRoute();
      const firstNode = route.nodes.find((nodeId) => nodes[nodeId]);
      if (action.dataset.routeAction === 'highlight') {
        highlightCurrentRoute();
      } else if (action.dataset.routeAction === 'open-first' && firstNode) {
        openNodePreview(firstNode);
      }
    });

    syncRouteButtons();
    renderRoute(false);
  }

  /* ------------------------------------------------------------------------
   * 虚拟筛选漏斗：教学示意数据、分阶段判定与卡片渲染
   * ---------------------------------------------------------------------- */

  function funnelHexagon(cx, cy, radius) {
    const points = Array.from({ length: 6 }, (_, index) => {
      const angle = (Math.PI / 180) * (index * 60 - 30);
      return `${(cx + Math.cos(angle) * radius).toFixed(1)},${(cy + Math.sin(angle) * radius).toFixed(1)}`;
    }).join(' ');
    return `<polygon points="${points}"/>`;
  }

  /* 这些骨架图只是依据表格 SMILES 的环/链关系手画的简化示意，不是化学信息库的精确渲染结果。 */
  const funnelSkeletons = {
    L01: `<svg class="funnel-skeleton" viewBox="0 0 180 100" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${funnelHexagon(38, 55, 17)}${funnelHexagon(142, 55, 17)}<path d="M53 48 76 37h29l18 14"/><path d="M22 49 13 43"/></g><g fill="currentColor" stroke="none" font-family="Consolas, monospace" font-size="10" font-weight="700" text-anchor="middle"><text x="90" y="29">CONH</text><text x="9" y="36">OH</text></g></svg>`,
    L02: `<svg class="funnel-skeleton" viewBox="0 0 180 100" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${funnelHexagon(124, 52, 18)}<path d="M109 44 96 31 83 45 70 31 57 45 44 31 31 45 18 31 8 42"/><path d="M139 44 153 38"/></g><g fill="currentColor" stroke="none" font-family="Consolas, monospace" font-size="10" font-weight="700" text-anchor="middle"><text x="162" y="40">OH</text></g></svg>`,
    L03: `<svg class="funnel-skeleton" viewBox="0 0 180 100" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M67 52h46"/><path d="M56 46 42 32H28M56 58 42 72H28M124 46 138 32h14M124 58 138 72h14"/></g><g fill="currentColor" stroke="none" font-family="Consolas, monospace" font-size="10" font-weight="700" text-anchor="middle"><text x="60" y="56">N</text><text x="120" y="56">N</text><text x="14" y="30" text-anchor="start" font-size="8">HOOC</text><text x="14" y="86" text-anchor="start" font-size="8">HOOC</text><text x="145" y="30" text-anchor="end" font-size="8">COOH</text><text x="145" y="86" text-anchor="end" font-size="8">COOH</text></g></svg>`,
    L04: `<svg class="funnel-skeleton" viewBox="0 0 180 100" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${funnelHexagon(38, 54, 16)}${funnelHexagon(143, 54, 16)}<path d="M53 46 69 34 82 48 98 36 127 42"/><path d="M82 45 82 30"/></g><g fill="currentColor" stroke="none" font-family="Consolas, monospace" font-size="10" font-weight="700" text-anchor="middle"><text x="76" y="27">O</text></g></svg>`,
    L05: `<svg class="funnel-skeleton" viewBox="0 0 180 100" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M65 34 86 26 115 31 132 49 123 69 96 79 70 73 54 55Z" stroke-dasharray="7 5"/><path d="M65 36 95 49 123 69M132 49 95 49 70 73"/></g><g fill="currentColor" stroke="none" font-family="'Microsoft YaHei', sans-serif" font-size="9" font-weight="700" text-anchor="middle"><text x="91" y="93">大环 / 多环示意</text></g></svg>`,
    L06: `<svg class="funnel-skeleton" viewBox="0 0 180 100" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${funnelHexagon(41, 55, 17)}${funnelHexagon(139, 55, 17)}<path d="M56 48 73 35h26l23 13"/></g><g fill="currentColor" stroke="none" font-family="Consolas, monospace" font-size="10" font-weight="700" text-anchor="middle"><text x="90" y="28">CONH</text><text x="41" y="39">N</text><text x="139" y="39">N</text></g></svg>`,
    L07: `<svg class="funnel-skeleton" viewBox="0 0 180 100" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${funnelHexagon(38, 27, 14)}${funnelHexagon(38, 73, 14)}${funnelHexagon(141, 50, 15)}<path d="M77 43 51 33M77 59 51 67M103 50h23"/></g><g fill="currentColor" stroke="none" font-family="Consolas, monospace" font-size="10" font-weight="700" text-anchor="middle"><text x="90" y="54">P</text></g></svg>`,
    L08: `<svg class="funnel-skeleton" viewBox="0 0 180 100" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${funnelHexagon(36, 53, 16)}${funnelHexagon(143, 53, 16)}<path d="M51 46 68 36h19l25 13"/><path d="M20 46 11 38"/><path d="M156 46 165 38"/></g><g fill="currentColor" stroke="none" font-family="Consolas, monospace" font-size="9" font-weight="700" text-anchor="middle"><text x="9" y="35">MeO</text><text x="92" y="29">O–CH2–CONH</text><text x="170" y="35">Cl</text></g></svg>`,
    L09: `<svg class="funnel-skeleton" viewBox="0 0 180 100" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${funnelHexagon(90, 52, 22)}<path d="M73 62 106 62M73 67 106 67"/><path d="M90 30V19M90 74V85"/></g><g fill="currentColor" stroke="none" font-family="Consolas, monospace" font-size="10" font-weight="700" text-anchor="middle"><text x="90" y="17">O</text><text x="90" y="95">O</text></g></svg>`,
    L10: `<svg class="funnel-skeleton" viewBox="0 0 180 100" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M27 51h31M62 51h40M102 51h37M139 51h17"/><path d="M45 42V28M45 60V74M90 42V28M90 60V74M136 42V28M136 60V74"/></g><g fill="currentColor" stroke="none" font-family="Consolas, monospace" font-size="10" font-weight="700" text-anchor="middle"><text x="45" y="55">P</text><text x="90" y="55">P</text><text x="136" y="55">P</text><text x="69" y="43">O</text><text x="113" y="43">O</text><text x="25" y="25">OH</text><text x="45" y="23">O</text><text x="90" y="23">O</text><text x="136" y="23">O</text><text x="18" y="85">HO</text><text x="45" y="86">OH</text><text x="90" y="86">OH</text><text x="136" y="86">OH</text></g></svg>`
  };

  function getFunnelConditions() {
    return {
      logp: Number(funnelLogp.value),
      qed: Number(funnelQed.value),
      sas: Number(funnelSas.value),
      excludePains: funnelExcludePains.checked
    };
  }

  function classifyFunnelMolecule(molecule, conditions) {
    const coarseReasons = [];
    if (molecule.logp > conditions.logp) {
      coarseReasons.push(`LogP ${molecule.logp.toFixed(1)} > ${conditions.logp.toFixed(1)}`);
    }
    if (molecule.qed < conditions.qed) {
      coarseReasons.push(`QED ${Number(molecule.qed.toFixed(2))} < ${Number(conditions.qed.toFixed(2))}`);
    }
    if (coarseReasons.length) {
      return { stage: 'coarse', status: '粗筛淘汰', tone: 'coarse', reason: coarseReasons.join('；') };
    }

    const fineReasons = [];
    if (molecule.sas > conditions.sas) {
      fineReasons.push(`SAS ${molecule.sas.toFixed(1)} > ${conditions.sas.toFixed(1)}`);
    }
    if (conditions.excludePains && molecule.pains) fineReasons.push('PAINS 警示结构');
    if (fineReasons.length) {
      return { stage: 'fine', status: '精筛淘汰', tone: 'fine', reason: fineReasons.join('；') };
    }
    return { stage: 'hit', status: '命中', tone: 'hit', reason: '满足当前全部条件，判为命中。' };
  }

  function funnelConditionSummary(conditions) {
    return `当前条件：LogP ≤ ${conditions.logp.toFixed(1)} · QED ≥ ${conditions.qed.toFixed(2)} · SAS ≤ ${conditions.sas.toFixed(1)} · ${conditions.excludePains ? '排除' : '不排除'} PAINS`;
  }

  function updateFunnelOutputs() {
    const conditions = getFunnelConditions();
    const logpOutput = $('#funnel-logp-value');
    const qedOutput = $('#funnel-qed-value');
    const sasOutput = $('#funnel-sas-value');
    if (logpOutput) logpOutput.textContent = conditions.logp.toFixed(1);
    if (qedOutput) qedOutput.textContent = conditions.qed.toFixed(2);
    if (sasOutput) sasOutput.textContent = conditions.sas.toFixed(1);
    if (funnelSummary) funnelSummary.textContent = funnelConditionSummary(conditions);
  }

  function funnelCardMarkup(molecule, result, open) {
    const properties = [
      `LogP ${molecule.logp.toFixed(1)}`,
      `QED ${molecule.qed.toFixed(2)}`,
      `SAS ${molecule.sas.toFixed(1)}`,
      `PAINS ${molecule.pains ? '有' : '无'}`
    ];
    return `
      <details class="funnel-card funnel-card--${result.tone}" data-funnel-id="${molecule.id}" data-funnel-stage="${result.stage}"${open ? ' open' : ''}>
        <summary class="funnel-card-summary">
          <span class="funnel-card-top">
            <span class="funnel-molecule-id">${molecule.id}</span>
            <span class="funnel-card-status">${result.status}</span>
          </span>
          <span class="funnel-figure">${funnelSkeletons[molecule.id] || ''}</span>
          <span class="funnel-molecule-name">${escapeHTML(molecule.name)}</span>
          <span class="funnel-properties" aria-label="属性均为教学示意值">
            ${properties.map((value, index) => `<span class="funnel-property${index === 3 && molecule.pains ? ' funnel-property--alert' : ''}">${escapeHTML(value)}</span>`).join('')}
          </span>
          <span class="funnel-expand-hint" aria-hidden="true">展开${result.tone === 'hit' ? '判定依据' : '淘汰原因'} <span class="funnel-chevron">＋</span></span>
        </summary>
        <div class="funnel-reason">
          <p class="funnel-reason-label">${result.tone === 'hit' ? '判定依据' : '淘汰原因'}</p>
          <p class="funnel-reason-text">${escapeHTML(result.reason)}</p>
          <p class="funnel-smiles"><span>SMILES（仅文本）</span><code>${escapeHTML(molecule.smiles)}</code></p>
          <p class="funnel-reason-note">以上属性是教学示意值，不是真实实验读数；骨架仅为简化示意。</p>
        </div>
      </details>`;
  }

  function renderFunnel({ collapse = false, resetScroll = false } = {}) {
    if (!funnelGrid) return;
    const previousScrollLeft = funnelGrid.scrollLeft;
    const openIds = collapse ? new Set() : new Set(
      $$('details[open]', funnelGrid).map((details) => details.dataset.funnelId)
    );
    const conditions = getFunnelConditions();
    const counts = { library: funnelMolecules.length, coarse: 0, fine: 0, hit: 0 };
    const rows = funnelMolecules.map((molecule) => {
      const result = classifyFunnelMolecule(molecule, conditions);
      if (result.stage !== 'coarse') counts.coarse += 1;
      if (result.stage === 'hit') {
        counts.fine += 1;
        counts.hit += 1;
      }
      return { molecule, result };
    });

    if (funnelStages) {
      $$('[data-funnel-count]', funnelStages).forEach((element) => {
        element.textContent = String(counts[element.dataset.funnelCount] ?? 0);
      });
    }
    if (funnelSummary) funnelSummary.textContent = funnelConditionSummary(conditions);
    funnelGrid.innerHTML = rows.map(({ molecule, result }) => funnelCardMarkup(molecule, result, openIds.has(molecule.id))).join('');
    /* 重新渲染不打断读者已滑到的卡片；重置时回到最左端。 */
    funnelGrid.scrollLeft = resetScroll ? 0 : previousScrollLeft;
  }

  function resetFunnel() {
    funnelLogp.value = String(funnelDefaults.logp);
    funnelQed.value = String(funnelDefaults.qed);
    funnelSas.value = String(funnelDefaults.sas);
    funnelExcludePains.checked = funnelDefaults.excludePains;
    updateFunnelOutputs();
    renderFunnel({ collapse: true, resetScroll: true });
  }

  function bindFunnelControls() {
    if (!funnelGrid || !funnelLogp) return;

    const scheduleFunnelUpdate = () => {
      if (funnelFrame) return;
      funnelFrame = window.requestAnimationFrame(() => {
        funnelFrame = 0;
        updateFunnelOutputs();
        renderFunnel();
      });
    };

    [funnelLogp, funnelQed, funnelSas].forEach((input) => {
      input.addEventListener('input', scheduleFunnelUpdate);
      input.addEventListener('change', scheduleFunnelUpdate);
    });
    funnelExcludePains.addEventListener('change', scheduleFunnelUpdate);

    if (funnelRun) {
      funnelRun.addEventListener('click', () => {
        if (funnelFrame) {
          window.cancelAnimationFrame(funnelFrame);
          funnelFrame = 0;
        }
        updateFunnelOutputs();
        renderFunnel();
      });
    }
    if (funnelReset) funnelReset.addEventListener('click', resetFunnel);
    if (funnelOpenNode) {
      funnelOpenNode.addEventListener('click', () => openNodePreview('compound-library'));
    }
  }

  function initFunnel() {
    if (!funnelLogp) return;
    updateFunnelOutputs();
    renderFunnel();
    bindFunnelControls();
  }

  /* ------------------------------------------------------------------------
   * 六、案例筛选
   * ---------------------------------------------------------------------- */

  /* 方法节点与案例的关联规则：
   *   - CADD 总览显示全部案例；
   *   - Docking、MD 两个标签既能按标签匹配，也能按具体节点 id 匹配；
   *   - 其余方法节点按 cases[].relatedNodes 精确匹配。
   * 顶部标签按钮是另一条独立入口；只有文献实际涉及的方法才写进 relatedNodes。 */
  function getNodeCaseQuery(nodeId) {
    if (nodeId === 'cadd') return { type: 'all' };
    if (nodeId === 'molecular-docking') return { type: 'any', tag: 'Docking', nodeId };
    if (nodeId === 'md-validation') return { type: 'any', tag: 'MD', nodeId };
    return { type: 'node', nodeId };
  }

  function caseMatchesQuery(item, query) {
    if (query.type === 'all') return true;
    if (query.type === 'tag') return item.tags.includes(query.value);
    if (query.type === 'node') return item.relatedNodes.includes(query.nodeId);
    if (query.type === 'any') return item.relatedNodes.includes(query.nodeId) || item.tags.includes(query.tag);
    return false;
  }

  function caseMatchesCurrentFilter(item) {
    const filter = state.caseFilter;
    if (filter.kind === 'all') return true;
    if (filter.kind === 'tag') return item.tags.includes(filter.value);
    if (filter.kind === 'node') return caseMatchesQuery(item, getNodeCaseQuery(filter.value));
    return false;
  }

  function describeNodeFilter(nodeId) {
    return nodes[nodeId]?.title || nodeId;
  }

  function syncSelectedNodes() {
    $$('.node-trigger').forEach((trigger) => {
      trigger.classList.toggle('is-selected', trigger.dataset.node === state.selectedNodeId);
    });
  }

  function applyCaseFilter() {
    let count = 0;

    cases.forEach((item) => {
      const visible = caseMatchesCurrentFilter(item);
      const card = caseGrid.querySelector(`[data-case-id="${item.id}"]`);
      if (card) card.hidden = !visible;
      if (visible) count += 1;
    });

    const filter = state.caseFilter;
    let filterDescription = '';

    if (filter.kind === 'tag') {
      filterDescription = `标签「${filter.value}」`;
    } else if (filter.kind === 'node') {
      filterDescription = `概念节点「${describeNodeFilter(filter.value)}」`;
    }

    caseStatus.textContent = filter.kind === 'all'
      ? `显示 ${count} / ${cases.length} 个案例`
      : `当前筛选：${filterDescription} · 显示 ${count} / ${cases.length} 个案例`;

    /* 范围标签只用于节点筛选；标签高亮由筛选按钮自身负责。 */
    if (filter.kind === 'node' && nodes[filter.value]) {
      const filterNode = nodes[filter.value];
      caseScope.innerHTML = `
        <button class="scope-chip" type="button" data-tone="${getTone(filterNode.group)}" data-clear-filter aria-label="清除节点筛选：${escapeHTML(filterNode.title)}">
          <span class="tone-dot" aria-hidden="true"></span>
          <span>当前概念 · ${escapeHTML(filterNode.title)}</span>
          <span class="scope-x" aria-hidden="true">×</span>
        </button>`;
    } else {
      caseScope.innerHTML = '';
    }

    $$('.filter-button', tagFilterBox).forEach((button) => {
      const tag = button.dataset.tag;
      const pressed = (tag === '全部' && filter.kind === 'all')
        || (filter.kind === 'tag' && tag === filter.value);
      button.setAttribute('aria-pressed', String(pressed));
    });

    if (count === 0) {
      const isAll = filter.kind === 'all';
      emptyTitle.textContent = isAll ? '暂时没有可展示的案例' : '这里暂时没有关联案例';
      emptyDesc.textContent = isAll
        ? '当前没有可展示的案例。'
        : `“${filter.kind === 'tag' ? filter.value : describeNodeFilter(filter.value)}”下暂时没有已核对的关联案例。当前四张公开文献案例只关联到文献实际涉及的方法节点，没有强行挂接。`;
      caseEmpty.hidden = false;
    } else {
      caseEmpty.hidden = true;
    }

    syncSelectedNodes();
  }

  function setTagFilter(tag) {
    if (popover.nodeId) hidePopover({ resetFilter: false });
    state.selectedNodeId = null;
    state.caseFilter = tag === '全部'
      ? { kind: 'all' }
      : { kind: 'tag', value: tag };
    applyCaseFilter();
  }

  function clearCaseFilter() {
    state.selectedNodeId = null;
    state.caseFilter = { kind: 'all' };
    applyCaseFilter();
  }

  function updateVerifiedSummary() {
    const target = $('#case-verified-text');
    if (!target) return;
    const verifiedCount = cases.filter((item) => !item.placeholder).length;
    target.textContent = `已核对 ${verifiedCount} 个公开文献案例 · 点击标签或地图节点筛选，点击卡片查看完整案例`;
  }

  /* 详情页关联节点回到主页时使用：?focus=<现有节点 id>#knowledge-map。
     无效或已合并的旧 id 静默忽略；不改变普通地图点击逻辑。 */
  function applyFocusQuery() {
    const focusId = new URLSearchParams(window.location.search).get('focus');
    if (!focusId || !nodes[focusId]) return;

    const trigger = $$('.node-trigger').find((element) => element.dataset.node === focusId);
    if (!trigger) return;

    state.selectedNodeId = focusId;
    state.caseFilter = { kind: 'node', value: focusId };
    applyCaseFilter();

    window.requestAnimationFrame(() => {
      showPopover(focusId, trigger, { pinned: true, focusPopover: false });
      const centerFocusNode = () => {
        if (popover.nodeId !== focusId || !popover.pinned) return;
        /* 用 instant 抵消页面到 #knowledge-map 的平滑滚动，避免它随后把节点带出视口。 */
        trigger.scrollIntoView({ behavior: 'instant', block: 'center', inline: 'center' });
        positionPopover();
      };
      centerFocusNode();
      trigger.focus({ preventScroll: true });

      /* 等载入与字体排版都完成后再居中一次，避免异步位移让目标离开视口。 */
      if (document.readyState !== 'complete') {
        window.addEventListener('load', centerFocusNode, { once: true });
      }
      document.fonts?.ready.then(() => {
        centerFocusNode();
      });
    });
  }

  /* ------------------------------------------------------------------------
   * 六、节点浮层
   * ---------------------------------------------------------------------- */

  function clearShowTimer() {
    if (popover.showTimer) {
      window.clearTimeout(popover.showTimer);
      popover.showTimer = 0;
    }
  }

  function clearHideTimer() {
    if (popover.hideTimer) {
      window.clearTimeout(popover.hideTimer);
      popover.hideTimer = 0;
    }
  }

  function renderPopoverContent(nodeId) {
    const node = nodes[nodeId];
    const group = groups[node.group] || groups.overview;
    const count = cases.filter((item) => caseMatchesQuery(item, getNodeCaseQuery(nodeId))).length;
    const hasBreakdown = Array.isArray(node.breakdown) && node.breakdown.length > 0;

    popoverContent.innerHTML = `
      <div class="popover-topline">
        <span class="popover-kicker">${escapeHTML(group.kicker)}</span>
        <button class="popover-close" type="button" data-popover-close aria-label="关闭节点说明">${CLOSE_ICON}</button>
      </div>
      <h3 id="node-popover-title">${escapeHTML(node.title)}</h3>
      <figure class="popover-figure">
        <img src="${escapeHTML(node.thumb)}" width="480" height="360" loading="lazy" decoding="async" alt="${escapeHTML(node.thumbAlt)}">
      </figure>
      <p class="popover-brief">${escapeHTML(node.brief)}</p>
      ${hasBreakdown ? `
      <section class="popover-breakdown" aria-labelledby="popover-breakdown-title">
        <h4 id="popover-breakdown-title">${escapeHTML(node.breakdownTitle)}</h4>
        <dl class="breakdown-list">
          ${node.breakdown.map((item) => `<div class="breakdown-item"><dt>${escapeHTML(item.title)}</dt><dd>${escapeHTML(item.text)}</dd></div>`).join('')}
        </dl>
      </section>` : ''}
      <div class="popover-io">
        <div class="popover-io-block">
          <span class="popover-io-label">INPUT / 输入</span>
          <p>${escapeHTML(node.input)}</p>
        </div>
        <span class="popover-io-arrow" aria-hidden="true">→</span>
        <div class="popover-io-block">
          <span class="popover-io-label">OUTPUT / 输出</span>
          <p>${escapeHTML(node.output)}</p>
        </div>
      </div>
      <section class="popover-tools" aria-labelledby="popover-tools-title">
        <h4 id="popover-tools-title">常用工具 / 模型</h4>
        <ul class="tool-list">${node.tools.map((tool) => `<li>${escapeHTML(tool)}</li>`).join('')}</ul>
      </section>
      <div class="popover-caveat">
        <p class="caveat-label">容易翻车的地方</p>
        <p>${escapeHTML(node.caveat)}</p>
      </div>
      `;

    popoverContent.scrollTop = 0;
    popoverCaseCount.textContent = `${count} 条案例`;
    popoverEl.dataset.tone = group.tone;
  }

  function positionPopover() {
    if (!popover.nodeId || !popover.trigger) return;

    if (mobilePopoverQuery.matches) {
      popoverEl.dataset.placement = 'sheet';
      popoverEl.style.left = '';
      popoverEl.style.top = '';
      popoverContent.style.maxHeight = '';
      return;
    }

    const rect = popover.trigger.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = window.innerHeight;
    const margin = 12;
    const gap = 12;
    const spaceBelow = Math.max(0, viewportHeight - margin - rect.bottom - gap);
    const spaceAbove = Math.max(0, rect.top - gap - margin);

    /* 先让内容按样式表的上限自然展开，再决定放上面还是下面。
       若两边都放不下，就把内容区限制在空间较大的一侧，绝不盖住触发节点。 */
    popoverContent.style.maxHeight = '';
    const width = popoverEl.offsetWidth;
    const naturalHeight = popoverEl.offsetHeight;
    const center = rect.left + rect.width / 2;

    const left = Math.min(Math.max(center - width / 2, margin), Math.max(margin, viewportWidth - width - margin));
    let placement;
    let available;

    if (naturalHeight <= spaceBelow) {
      placement = 'bottom';
      available = spaceBelow;
    } else if (naturalHeight <= spaceAbove) {
      placement = 'top';
      available = spaceAbove;
    } else if (spaceAbove > spaceBelow) {
      placement = 'top';
      available = spaceAbove;
    } else {
      placement = 'bottom';
      available = spaceBelow;
    }

    if (naturalHeight > available) {
      const outerChrome = naturalHeight - popoverContent.offsetHeight;
      popoverContent.style.maxHeight = `${Math.max(80, Math.floor(available - outerChrome))}px`;
    }

    const height = popoverEl.offsetHeight;
    const top = placement === 'bottom'
      ? rect.bottom + gap
      : rect.top - gap - height;

    popoverEl.dataset.placement = placement;
    popoverEl.style.left = `${Math.round(left)}px`;
    popoverEl.style.top = `${Math.round(top)}px`;
    popoverArrow.style.left = `${Math.round(Math.min(Math.max(center - left, 19), width - 19) - 6)}px`;
  }

  function showPopover(nodeId, trigger, options = {}) {
    const { pinned = false, focusPopover = false } = options;
    const node = nodes[nodeId];
    if (!node || !trigger) return;

    if (tocDrawer?.open) closeTocDrawer({ restoreFocus: false });

    clearShowTimer();
    clearHideTimer();

    if (popover.trigger && popover.trigger !== trigger) {
      popover.trigger.setAttribute('aria-expanded', 'false');
    }

    popover.nodeId = nodeId;
    popover.trigger = trigger;
    popover.pinned = pinned;

    renderPopoverContent(nodeId);
    trigger.setAttribute('aria-expanded', 'true');

    popoverEl.hidden = false;
    popoverEl.classList.remove('is-open');
    positionPopover();
    /* 强制读取一次布局，让打开时的过渡在浏览器中可靠触发。 */
    void popoverEl.offsetWidth;
    popoverEl.classList.add('is-open');

    if (focusPopover) popoverEl.focus({ preventScroll: true });
    syncPopoverOverlayState();
  }

  function hidePopover(options = {}) {
    const { resetFilter = false, restoreFocus = false } = options;
    if (!popover.nodeId) return;

    clearShowTimer();
    clearHideTimer();

    const trigger = popover.trigger;
    trigger?.setAttribute('aria-expanded', 'false');
    popoverEl.classList.remove('is-open');
    popoverEl.hidden = true;

    popover.nodeId = null;
    popover.trigger = null;
    popover.pinned = false;
    syncPopoverOverlayState();

    if (restoreFocus && trigger?.isConnected) {
      /* 关闭后把焦点送回按钮时，不要因 focus 事件又把预览弹出来。 */
      popover.suppressFocusOpen = true;
      trigger.focus({ preventScroll: true });
      popover.suppressFocusOpen = false;
    }

    if (resetFilter) clearCaseFilter();
  }

  function dismissPopover(options = {}) {
    if (!popover.nodeId) return;
    const shouldReset = popover.pinned && popover.nodeId === state.selectedNodeId;
    hidePopover({
      resetFilter: options.resetFilter ?? shouldReset,
      restoreFocus: options.restoreFocus ?? false
    });
  }

  function schedulePreview(nodeId, trigger) {
    clearShowTimer();
    clearHideTimer();

    if (popover.pinned) return;
    if (popover.nodeId === nodeId && popover.trigger === trigger) return;

    popover.showTimer = window.setTimeout(() => {
      popover.showTimer = 0;
      if (popover.pinned) return;
      showPopover(nodeId, trigger, { pinned: false });
    }, 105);
  }

  function scheduleHidePreview() {
    if (popover.pinned || !popover.nodeId) return;
    clearHideTimer();
    popover.hideTimer = window.setTimeout(() => {
      popover.hideTimer = 0;
      if (!popover.pinned) hidePopover({ resetFilter: false });
    }, 180);
  }

  function handleNodeClick(nodeId, trigger, event) {
    clearShowTimer();
    clearHideTimer();

    /* 再次点击同一个已选节点：取消固定并清空筛选。 */
    if (state.selectedNodeId === nodeId) {
      hidePopover({ resetFilter: false });
      clearCaseFilter();
      return;
    }

    state.selectedNodeId = nodeId;
    state.caseFilter = { kind: 'node', value: nodeId };
    applyCaseFilter();

    /* 键盘 Enter / Space 打开的节点，把焦点送进浮层，便于继续阅读和操作。 */
    const fromKeyboard = event.detail === 0;
    showPopover(nodeId, trigger, { pinned: true, focusPopover: fromKeyboard });
  }

  function bindNodeInteractions() {
    $$('.node-trigger').forEach((trigger) => {
      const nodeId = trigger.dataset.node;

      trigger.addEventListener('pointerenter', (event) => {
        if (event.pointerType === 'touch') return;
        schedulePreview(nodeId, trigger);
      });

      trigger.addEventListener('pointerleave', () => {
        scheduleHidePreview();
      });

      trigger.addEventListener('focus', () => {
        if (popover.suppressFocusOpen) return;
        if (popover.pinned) return;
        clearHideTimer();
        if (!popover.nodeId || popover.trigger !== trigger) {
          showPopover(nodeId, trigger, { pinned: false });
        }
      });

      trigger.addEventListener('focusout', (event) => {
        if (popover.pinned || popover.trigger !== trigger) return;
        const next = event.relatedTarget;
        if (next instanceof Node && (popoverEl.contains(next) || next.closest?.('.node-trigger'))) return;
        scheduleHidePreview();
      });

      trigger.addEventListener('click', (event) => {
        handleNodeClick(nodeId, trigger, event);
      });
    });

    popoverEl.addEventListener('pointerenter', () => {
      clearHideTimer();
    });

    popoverEl.addEventListener('pointerleave', () => {
      scheduleHidePreview();
    });

    popoverEl.addEventListener('focusin', () => {
      clearHideTimer();
    });
  }

  function viewCasesFromPopover() {
    /* 即使浮层只是悬停预览，也把这次“查看下方案例”当作明确选择：
       应用节点筛选后再把焦点送到案例标题，避免按钮显示“0 条”却看到全部案例。 */
    const nodeId = popover.nodeId;
    if (!nodeId) return;
    if (state.selectedNodeId !== nodeId) {
      state.selectedNodeId = nodeId;
      state.caseFilter = { kind: 'node', value: nodeId };
      applyCaseFilter();
    }
    hidePopover({ resetFilter: false });
    if (!casesHeading) return;
    casesHeading.focus({ preventScroll: true });
    casesHeading.scrollIntoView({
      behavior: reducedMotion.matches ? 'auto' : 'smooth',
      block: 'start'
    });
  }

  /* ------------------------------------------------------------------------
   * 悬浮目录：滚动监听、移动抽屉与浮层互斥
   * ---------------------------------------------------------------------- */

  function tocListMarkup() {
    return `<ol class="toc-list">${tocSections.map((section) => `
      <li class="toc-item">
        <a class="toc-link" href="#${section.id}" data-toc-link="${section.id}" aria-label="${escapeHTML(section.label)}">
          <span class="toc-index" aria-hidden="true">${escapeHTML(section.index)}</span>
          <span class="toc-label">${escapeHTML(section.label)}</span>
        </a>
      </li>`).join('')}</ol>`;
  }

  function renderToc() {
    if (!siteToc) return;
    const links = tocListMarkup();
    siteToc.innerHTML = `<p class="site-toc-title"><span>CONTENTS</span> / 目录</p>${links}`;
    if (tocDrawerNav) tocDrawerNav.innerHTML = links;
  }

  function setActiveToc(id) {
    tocActiveId = id || '';
    $$('[data-toc-link]').forEach((link) => {
      if (link.dataset.tocLink === tocActiveId) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function updateTocFromPosition() {
    let activeId = '';
    tocSections.forEach((section) => {
      const target = document.getElementById(section.id);
      if (target && target.getBoundingClientRect().top <= 96) activeId = section.id;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      activeId = 'references';
    }
    setActiveToc(activeId);
  }

  function scheduleTocUpdate() {
    if (tocFrame) return;
    tocFrame = window.requestAnimationFrame(() => {
      tocFrame = 0;
      updateTocFromPosition();
    });
  }

  function closeTocDrawer({ restoreFocus = tocDrawerRestoreFocus } = {}) {
    if (!tocDrawer) return;
    tocDrawerRestoreFocus = restoreFocus;
    document.documentElement.classList.remove('dialog-open');
    if (tocMobileToggle) tocMobileToggle.setAttribute('aria-expanded', 'false');
    if (tocDrawer.open) tocDrawer.close();
  }

  function openTocDrawer() {
    if (!tocDrawer || typeof tocDrawer.showModal !== 'function' || desktopTocQuery.matches) return;
    if (popover.nodeId) hidePopover({ resetFilter: false });
    if (tocDrawer.open) return;
    tocDrawerRestoreFocus = true;
    tocDrawer.showModal();
    document.documentElement.classList.add('dialog-open');
    if (tocMobileToggle) tocMobileToggle.setAttribute('aria-expanded', 'true');
    const firstLink = $('[data-toc-link]', tocDrawerNav);
    if (firstLink) firstLink.focus({ preventScroll: true });
  }

  function handleTocLinkClick(event) {
    const link = event.target.closest('a[data-toc-link]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setActiveToc(link.dataset.tocLink);
    if (tocDrawer && tocDrawer.open && tocDrawer.contains(link)) {
      /* 先同步关闭抽屉并解除滚动锁，浏览器随后执行正常锚点滚动。 */
      closeTocDrawer({ restoreFocus: false });
    }
  }

  function syncPopoverOverlayState() {
    document.body.classList.toggle('has-open-popover', Boolean(popover.nodeId));
    document.body.classList.toggle('has-pinned-popover', Boolean(popover.nodeId && popover.pinned));
  }

  function bindToc() {
    if (!siteToc) return;
    renderToc();
    setActiveToc('');

    [siteToc, tocDrawerNav].forEach((nav) => {
      if (nav) nav.addEventListener('click', handleTocLinkClick);
    });
    if (tocMobileToggle) tocMobileToggle.addEventListener('click', openTocDrawer);
    if (tocDrawerClose) tocDrawerClose.addEventListener('click', () => closeTocDrawer({ restoreFocus: true }));
    if (tocDrawer) {
      tocDrawer.addEventListener('click', (event) => {
        if (event.target === tocDrawer) closeTocDrawer({ restoreFocus: true });
      });
      tocDrawer.addEventListener('cancel', () => { tocDrawerRestoreFocus = true; });
      tocDrawer.addEventListener('close', () => {
        document.documentElement.classList.remove('dialog-open');
        if (tocMobileToggle) tocMobileToggle.setAttribute('aria-expanded', 'false');
        const shouldRestore = tocDrawerRestoreFocus;
        tocDrawerRestoreFocus = false;
        if (shouldRestore && tocMobileToggle) tocMobileToggle.focus({ preventScroll: true });
      });
    }
    desktopTocQuery.addEventListener('change', (event) => {
      if (event.matches && tocDrawer?.open) closeTocDrawer({ restoreFocus: false });
      scheduleTocUpdate();
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(scheduleTocUpdate, {
        rootMargin: '-96px 0px -55% 0px',
        threshold: [0, 0.05, 0.25]
      });
      tocSections.forEach((section) => {
        const target = document.getElementById(section.id);
        if (target) observer.observe(target);
      });
    }
    window.addEventListener('scroll', scheduleTocUpdate, { passive: true });
    window.addEventListener('resize', scheduleTocUpdate);
    scheduleTocUpdate();
  }

  /* ------------------------------------------------------------------------
   * 九、自测
   * ---------------------------------------------------------------------- */

  function getQuizStats() {
    let correct = 0;
    quiz.forEach((item) => {
      if (state.answers.get(item.id) === item.answer) correct += 1;
    });
    return { answered: state.answers.size, correct };
  }

  function updateQuizSummary(message = '') {
    const { answered, correct } = getQuizStats();
    quizProgress.textContent = `已完成 ${answered} / ${quiz.length}`;
    quizProgressBar.style.width = `${(answered / quiz.length) * 100}%`;
    quizScore.textContent = `答对 ${correct} 题`;
    quizReset.setAttribute('aria-disabled', String(answered === 0));
    if (message) quizAnnouncement.textContent = message;
  }

  function answerQuestion(questionId, optionIndex) {
    const question = quiz.find((item) => item.id === questionId);
    if (!question || state.answers.has(questionId)) return;
    if (!Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex >= question.options.length) return;

    state.answers.set(questionId, optionIndex);

    const fieldset = quizList.querySelector(`[data-question-id="${questionId}"]`);
    if (!fieldset) return;

    const optionButtons = $$('.quiz-option', fieldset);
    const isCorrect = optionIndex === question.answer;

    optionButtons.forEach((button, index) => {
      button.setAttribute('aria-disabled', 'true');
      button.setAttribute('aria-pressed', String(index === optionIndex));

      if (index === question.answer) {
        button.classList.add('is-correct');
      } else if (index === optionIndex) {
        button.classList.add('is-wrong');
      } else {
        button.classList.add('is-muted');
      }

      let verdict = '';
      if (index === question.answer) verdict = isCorrect ? '答对了' : '正确答案';
      else if (index === optionIndex) verdict = '你的选择';

      if (verdict) {
        const verdictEl = document.createElement('span');
        verdictEl.className = 'option-verdict';
        verdictEl.textContent = verdict;
        button.append(verdictEl);
      }
    });

    const explanation = document.createElement('div');
    explanation.className = 'quiz-explanation';
    explanation.dataset.state = isCorrect ? 'correct' : 'incorrect';

    const explanationLabel = document.createElement('span');
    explanationLabel.className = 'explanation-label';
    explanationLabel.textContent = isCorrect ? '回答正确' : '再看一眼';

    const explanationText = document.createElement('p');
    explanationText.textContent = question.explanation;

    explanation.append(explanationLabel, explanationText);
    fieldset.append(explanation);

    const { answered, correct } = getQuizStats();
    const correctLetter = String.fromCharCode(65 + question.answer);
    const index = quiz.findIndex((item) => item.id === questionId);
    const announce = `${isCorrect ? '回答正确。' : `回答错误，正确答案是 ${correctLetter}。`}${question.explanation} 已完成 ${answered} / ${quiz.length}${answered === quiz.length ? `，全部答完，共答对 ${correct} 题。` : '。'}`;
    updateQuizSummary(announce);
  }

  function resetQuiz() {
    state.answers.clear();
    renderQuiz();
    updateQuizSummary('自测已重置，可以从第一题重新开始。');
  }

  /* ------------------------------------------------------------------------
   * 八、事件绑定与启动
   * ---------------------------------------------------------------------- */

  function bindGlobalEvents() {
    tagFilterBox.addEventListener('click', (event) => {
      const button = event.target.closest('.filter-button');
      if (!button) return;
      setTagFilter(button.dataset.tag);
    });

    document.addEventListener('click', (event) => {
      const clearButton = event.target.closest?.('[data-clear-filter]');
      if (!clearButton) return;
      if (popover.nodeId) hidePopover({ resetFilter: false });
      clearCaseFilter();
    });

    popoverEl.addEventListener('click', (event) => {
      if (event.target.closest('[data-popover-close]')) {
        dismissPopover({ restoreFocus: true });
        return;
      }
      if (event.target.closest('[data-action="view-cases"]')) {
        viewCasesFromPopover();
      }
    });

    document.addEventListener('pointerdown', (event) => {
      if (routeState.highlightTimer) {
        const target = event.target;
        if (!(target instanceof Element) || !target.closest('[data-route-action="highlight"]')) {
          clearRouteHighlight();
        }
      }
      if (!popover.nodeId) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (popoverEl.contains(target) || target.closest('.node-trigger')) return;
      dismissPopover({ restoreFocus: false });
    }, true);

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !popover.nodeId) return;
      event.preventDefault();
      const focusWasInside = popoverEl.contains(document.activeElement);
      dismissPopover({ restoreFocus: focusWasInside });
    });

    window.addEventListener('resize', () => {
      if (popover.nodeId) positionPopover();
    });

    window.addEventListener('scroll', () => {
      if (popover.nodeId && !mobilePopoverQuery.matches) positionPopover();
    }, { passive: true });

    quizList.addEventListener('click', (event) => {
      const button = event.target.closest('.quiz-option');
      if (!button || button.getAttribute('aria-disabled') === 'true') return;
      const fieldset = button.closest('.quiz-question');
      if (!fieldset) return;
      answerQuestion(fieldset.dataset.questionId, Number(button.dataset.answerIndex));
    });

    quizReset.addEventListener('click', () => {
      if (quizReset.getAttribute('aria-disabled') === 'true') return;
      resetQuiz();
    });
  }

  function init() {
    renderMap();
    renderFilters();
    renderCases();
    renderImageCredits();
    updateVerifiedSummary();
    renderQuiz();
    bindRouteFinder();
    initFunnel();
    bindToc();
    bindNodeInteractions();
    bindGlobalEvents();
    applyCaseFilter();
    updateQuizSummary();
    applyFocusQuery();
  }

  init();
})();
