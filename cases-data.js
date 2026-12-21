/* ==========================================================================
   CADD 交互式知识地图 · cases-data.js
   主页 main.js 与四个案例详情页 case.js 共用的唯一案例数据源。

   修改提醒：
   - 四张卡片的事实、数字与引文均来自公开文献；不要凭摘要扩写结论。
    - indexImage / indexImageAlt / indexFigureNote 只用于主页索引预览。
    - gallery 是详情页完整图集（首项为主图），每项含 image、imageAlt、figureNote、credit、license、sourceUrl、redrawn、placeholder。
    - 详情页绝不拿 case-*.svg 索引速览图代替真实详情图；只有 gallery 缺失时才回退并标“配图占位”。
   - designQa 为可选字段，仅 ACLY 与 Chroman 有经确认的设计问答。
   - relatedNodes 只能使用主页 nodes 中存在的 id；文件基名必须与 id 一致（id + .html）。
   - CADD_NODE_META 只供详情页 chips 显示标题和语义色，改节点名称/颜色时同步更新。
   ========================================================================== */
window.CADD_CASES = [
  {
    "id": "case-linker-gpt",
    "slot": "案例 01",
    "title": "Linker-GPT：用生成模型与强化学习设计 ADC 连接子",
    "tags": [
      "AIDD"
    ],
    "relatedNodes": [
      "molecule-generation"
    ],
    "placeholder": false,
    "state": "已核对 · 公开文献",
    "indexImage": "./assets/case-linker-gpt.svg",
    "indexImageAlt": "Linker-GPT 案例速览：ADC 连接子生成概念图",
    "indexFigureNote": "案例索引速览；完整图集、来源与图注见详情页。",
    "problem": "ADC 连接子设计空间窄，获批药物多依赖少数成熟骨架；人工设计难同时兼顾结构多样性、类药性与可合成性。",
    "methodChain": "ChEMBL/ZINC 等分子库预训练（SMILES + Transformer）→ 3707 条真实 ADC linker 微调 → 强化学习按 QED / SAS / 环数给奖励 → 支架约束生成与指标评估",
    "conclusion": "迁移学习后生成分子有效性 0.894、新颖性 0.997；强化学习约束下 98.7% 的生成分子达到设定成药性阈值，能扩展 linker 化学空间。",
    "keyData": [
      "有效性 0.894",
      "新颖性 0.997",
      "98.7% 达标"
    ],
    "limitation": "属于无条件生成，不输入抗体与 payload 信息，也忽略三维构象约束；目前是纯计算候选，仍需合成和血浆/溶酶体稳定性实验验证。",
    "citation": "Su A, Luo Y, Zhang C, Duan H. Linker-GPT: design of antibody-drug conjugates linkers with molecular generators and reinforcement learning. Sci Rep. 2025;15:20525. DOI: 10.1038/s41598-025-05555-3",
    "summaryProblem": "ADC 连接子设计空间窄，难兼顾多样性、类药性与可合成性。",
    "gallery": [
      {
        "image": "./assets/case-linker-gpt-detail-1.png",
        "imageAlt": "Linker-GPT 总体工作流：预训练、微调与强化学习三个阶段（原文 Fig. 2）",
        "figureNote": "Source: Su et al., Sci Rep 2025, 15:20525, Fig. 2. CC BY-NC-ND 4.0.",
        "credit": "Su A, Luo Y, Zhang C, Duan H.",
        "license": "CC BY-NC-ND 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-nc-nd/4.0/",
        "sourceUrl": "https://doi.org/10.1038/s41598-025-05555-3",
        "redrawn": false,
        "placeholder": false,
        "width": 1710,
        "height": 885
      },
      {
        "image": "./assets/case-linker-gpt-detail-2.jpg",
        "imageAlt": "Linker-GPT 生成 linker 与已有 linker 的 UMAP 化学空间对照图（原文 Fig. 8）",
        "figureNote": "Source: Su et al., Sci Rep 2025, 15:20525, Fig. 8. CC BY-NC-ND 4.0.",
        "credit": "Su A, Luo Y, Zhang C, Duan H.",
        "license": "CC BY-NC-ND 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-nc-nd/4.0/",
        "sourceUrl": "https://doi.org/10.1038/s41598-025-05555-3",
        "redrawn": false,
        "placeholder": false,
        "width": 1578,
        "height": 574
      },
      {
        "image": "./assets/case-linker-gpt-detail-3.png",
        "imageAlt": "Linker-GPT 生成的 linker 示例：A 可裂解型、B 不可裂解型（原文 Fig. 9）",
        "figureNote": "Source: Su et al., Sci Rep 2025, 15:20525, Fig. 9. CC BY-NC-ND 4.0.",
        "credit": "Su A, Luo Y, Zhang C, Duan H.",
        "license": "CC BY-NC-ND 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-nc-nd/4.0/",
        "sourceUrl": "https://doi.org/10.1038/s41598-025-05555-3",
        "redrawn": false,
        "placeholder": false,
        "width": 1694,
        "height": 887
      }
    ]
  },
  {
    "id": "case-nampti",
    "slot": "案例 02",
    "title": "NAMPT 抑制剂 payload 化：对接、MD 与溶酶体稳定性改造",
    "tags": [
      "SBDD",
      "Docking",
      "MD",
      "干湿闭环"
    ],
    "relatedNodes": [
      "target-structure",
      "molecular-docking",
      "md-validation",
      "lead-optimization",
      "computational-prediction",
      "synthesize-express",
      "assays",
      "data-feedback"
    ],
    "placeholder": false,
    "state": "已核对 · 公开文献",
    "indexImage": "./assets/case-nampti.svg",
    "indexImageAlt": "NAMPT 抑制剂案例速览：结合口袋与配体概念图",
    "indexFigureNote": "案例索引速览；完整图集、来源与图注见详情页。",
    "problem": "NAMPT 抑制剂做 ADC payload 时太疏水、易聚集；氰基胍在溶酶体酸性环境下容易水化失活，释放后可能拿不到足够活性。",
    "methodChain": "Glide 对接 NAMPT（PDB 6E68 / 7PPE）发现哌啶 C4 靠近 His191 → 引入叔醇降低 LogP 并形成新氢键 → 20 ns MD 验证氢键在 30–80% 轨迹中存在 → 第二轮用脲替换氰基胍、异吲哚啉替换吡啶，再用对接 + MD / MM-GBSA 复核",
    "conclusion": "LogP 从 2.65 降到 1.92，亲水性约提升 5 倍；新分子保留 NAMPT 结合（MM-GBSA 与对照相当）并改善溶酶体稳定性；偶联 anti-CD30 / HER2 / TROP2 后在体内外模型显示抗肿瘤活性。",
    "keyData": [
      "LogP 2.65 → 1.92",
      "His191 氢键 30–80% 轨迹",
      "MM-GBSA 对照相当"
    ],
    "limitation": "MM-GBSA 只适合相对排序，不等于绝对结合自由能；溶酶体稳定性、旁观者扩散和安全性最终要靠湿实验与体内模型确认。",
    "citation": "Ruedas P, Gruss H, Hempelmann A, et al. Physicochemical and Metabolic Optimization of NAMPT Inhibitors Enables Effective Antibody–Drug Conjugates for Liquid and Solid Tumors. ACS Bio Med Chem Au. 2026;6:353–367. DOI: 10.1021/acsbiomedchemau.6c00047",
    "summaryProblem": "NAMPTi 疏水易聚集，氰基胍在溶酶体易水化失活。",
    "gallery": [
      {
        "image": "./assets/case-nampti-detail-1.png",
        "imageAlt": "NAMPT 抑制剂优化总览：药效团、对接构象、叔醇引入与 MD 相互作用（原文 Fig. 1）",
        "figureNote": "Source: Ruedas et al., ACS Bio Med Chem Au 2026, 6:353–367, Fig. 1. CC-BY-NC-ND 4.0.",
        "credit": "Ruedas P, Gruss H, Hempelmann A, et al.",
        "license": "CC-BY-NC-ND 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-nc-nd/4.0/",
        "sourceUrl": "https://doi.org/10.1021/acsbiomedchemau.6c00047",
        "redrawn": false,
        "placeholder": false,
        "width": 1750,
        "height": 2498
      },
      {
        "image": "./assets/case-nampti-detail-2.png",
        "imageAlt": "NAMPTi 3 与 NAMPTi 4 的对接 pose：吡啶/异吲哚啉与 Phe193、Tyr18 的 π–π 几何（原文 Fig. 2）",
        "figureNote": "Source: Ruedas et al., ACS Bio Med Chem Au 2026, 6:353–367, Fig. 2. CC-BY-NC-ND 4.0.",
        "credit": "Ruedas P, Gruss H, Hempelmann A, et al.",
        "license": "CC-BY-NC-ND 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-nc-nd/4.0/",
        "sourceUrl": "https://doi.org/10.1021/acsbiomedchemau.6c00047",
        "redrawn": false,
        "placeholder": false,
        "width": 950,
        "height": 1336
      },
      {
        "image": "./assets/case-nampti-detail-3.png",
        "imageAlt": "优化 NAMPTi 与对照抑制剂的 MM-GBSA 结合自由能小提琴图（原文 Fig. 3）",
        "figureNote": "Source: Ruedas et al., ACS Bio Med Chem Au 2026, 6:353–367, Fig. 3. CC-BY-NC-ND 4.0.",
        "credit": "Ruedas P, Gruss H, Hempelmann A, et al.",
        "license": "CC-BY-NC-ND 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-nc-nd/4.0/",
        "sourceUrl": "https://doi.org/10.1021/acsbiomedchemau.6c00047",
        "redrawn": false,
        "placeholder": false,
        "width": 490,
        "height": 573
      }
    ]
  },
  {
    "id": "case-acly",
    "slot": "案例 03",
    "title": "ACLY 大环抑制剂：构象限制关环 + ADMET 平台预测",
    "tags": [
      "SBDD",
      "AIDD",
      "Docking",
      "MD",
      "干湿闭环"
    ],
    "relatedNodes": [
      "target-structure",
      "molecular-docking",
      "md-validation",
      "lead-optimization",
      "admet-prediction",
      "computational-prediction",
      "synthesize-express",
      "assays",
      "data-feedback"
    ],
    "placeholder": false,
    "state": "已核对 · 公开文献",
    "indexImage": "./assets/case-acly.svg",
    "indexImageAlt": "ACLY 大环抑制剂案例速览：大环分子概念图",
    "indexFigureNote": "案例索引速览；完整图集、来源与图注见详情页。",
    "problem": "先导 NDI-091143 以 U 型构象结合 ACLY 别构口袋，但酯基易水解，HLMs 半衰期只有 3.36 min，代谢稳定性不够。",
    "methodChain": "共晶结构（PDB 6OOH）分析关键氢键与 π-π 堆积 → “ring-closing” 把开口区域连成大环 → 腾讯云 iDrug 预测 ADMET（HLM 清除率、口服生物利用度）→ 分子对接 / MD（RMSD、Rg、RMSF、氢键占比）→ MM/PBSA → 合成（Suzuki、磺酰胺化、HATU 大环化）→ ACLY 酶活与 HLMs 实测",
    "conclusion": "大环化合物 2 的 ACLY 抑制 IC50 = 69.7 ± 9.6 nM（阳性对照 44.0 ± 3.0 nM）；HLMs 半衰期从 3.36 min 提升到 531.22 min；MD 中蛋白 Rg 稳定在 15.0–15.5 Å，配体 RMSD 约 0–0.5 Å。",
    "keyData": [
      "IC50 69.7 nM",
      "HLMs t1/2 3.36 → 531.22 min",
      "Rg 15.0–15.5 Å"
    ],
    "limitation": "大环化后活性略低于母体；腾讯云平台在这里只用于 ADMET 早期预测，核心仍是 SBDD + MD；大环合成产率和成药性还需继续优化。",
    "citation": "Zang Y, Tai L, Hu Y, et al. Discovery of a Novel Macrocyclic ATP Citrate Lyase Inhibitor. J Chem Inf Model. 2022;62(12):3123–3132. DOI: 10.1021/acs.jcim.2c00345",
    "summaryProblem": "NDI-091143 结合 ACLY 但酯基易水解，HLMs t1/2 仅 3.36 min。",
    "gallery": [
      {
        "image": "./assets/case-acly-detail-1.svg",
        "imageAlt": "NDI-091143 到大环化合物 2 的关环设计示意：U 型开放构象经 ring-closing 形成构象限制的大环。",
        "figureNote": "依据 Zang et al., J Chem Inf Model 2022, 62, 3123–3132 概念/数据重绘示意，非原文原图。",
        "credit": "bdscuit / AI-assisted redraw",
        "license": "课程学习重绘示意；原始论文版权归 ACS/原作者",
        "sourceUrl": "https://doi.org/10.1021/acs.jcim.2c00345",
        "redrawn": true,
        "placeholder": false,
        "width": 1200,
        "height": 675
      },
      {
        "image": "./assets/case-acly-detail-2.svg",
        "imageAlt": "ACLY 别构口袋关键相互作用简化示意：NDI-091143 与 Gly380、Arg378、Ile344、Thr353 的氢键，及与 Phe347、Phe354 的 π–π 堆积。",
        "figureNote": "依据 Zang et al., J Chem Inf Model 2022, 62, 3123–3132 概念/数据重绘示意，非原文原图。",
        "credit": "bdscuit / AI-assisted redraw",
        "license": "课程学习重绘示意；原始论文版权归 ACS/原作者",
        "sourceUrl": "https://doi.org/10.1021/acs.jcim.2c00345",
        "redrawn": true,
        "placeholder": false,
        "width": 1200,
        "height": 675
      },
      {
        "image": "./assets/case-acly-detail-3.svg",
        "imageAlt": "HLMs 半衰期对比条形图：NDI-091143 为 3.36 min，大环化合物 2 为 531.22 min。",
        "figureNote": "依据 Zang et al., J Chem Inf Model 2022, 62, 3123–3132 概念/数据重绘示意，非原文原图。",
        "credit": "bdscuit / AI-assisted redraw",
        "license": "课程学习重绘示意；原始论文版权归 ACS/原作者",
        "sourceUrl": "https://doi.org/10.1021/acs.jcim.2c00345",
        "redrawn": true,
        "placeholder": false,
        "width": 1200,
        "height": 675
      }
    ],
    "designQa": [
      {
        "question": "为什么想到大环化关环？",
        "answer": "基于 NDI-091143 与 ACLY 共晶（PDB 6OOH）的 U 型结合构象，把开口区域用合适 linker 关环，做构象限制，同时把易水解酯基替换为更稳定的酰胺方向；腾讯云 iDrug 只用于 ADMET 早期预测（HLM 清除率、口服生物利用度），不是生成模型或纯 AIDD 主案例。"
      },
      {
        "question": "结果取舍？",
        "answer": "大环化合物 2 的 ACLY 抑制 IC50 = 69.7 nM（对照 44.0 nM，活性略低），但 HLMs 半衰期从 3.36 min 提升到 531.22 min；MD 中配体 RMSD 约 0–0.5 Å、蛋白 Rg 15.0–15.5 Å。说明这是“活性略让位、代谢稳定性大幅改善”的 lead 优化。"
      }
    ]
  },
  {
    "id": "case-chroman",
    "slot": "案例 04",
    "title": "色满类 PD-L1 抑制剂：构象限制关环与手性预测",
    "tags": [
      "SBDD",
      "Docking",
      "MD",
      "干湿闭环"
    ],
    "relatedNodes": [
      "target-structure",
      "molecular-docking",
      "md-validation",
      "lead-optimization",
      "computational-prediction",
      "synthesize-express",
      "assays",
      "data-feedback"
    ],
    "placeholder": false,
    "state": "已核对 · 公开文献",
    "indexImage": "./assets/case-chroman.svg",
    "indexImageAlt": "色满类 PD-L1 抑制剂案例速览：色满双环概念图",
    "indexFigureNote": "案例索引速览；完整图集、来源与图注见详情页。",
    "problem": "PD-1/PD-L1 界面平坦疏水，小分子难做；BMS-1016 的醚链柔性大、与蛋白无明显作用，活性受限。",
    "methodChain": "PD-L1 二聚体共晶（PDB 5J89）与 BMS-1016 对接 / 药效团分析 → 在亚甲基与芳香连接核之间引入色满环“ring-close”限制摆动 → 合成 C1–C27 并做 SAR → 分子对接 / MD / 结合自由能预测 R 与 S 构型 → HTRF 活性、SPR 验证 → X-ray 晶体结构确认",
    "conclusion": "(R)-C27 的 HTRF IC50 = 18.66 nM、SPR Kd = 43.7 nM，优于 BMS-1016（37.2 nM）和 BMS-202（102.8 nM）；计算预测 R 构型优于 S，后获生物实验与晶体结构印证。",
    "keyData": [
      "HTRF IC50 18.66 nM",
      "SPR Kd 43.7 nM",
      "优于 BMS-1016"
    ],
    "limitation": "小分子 PD-1/PD-L1 抑制剂整体仍处临床早期，成药性和安全性待验证；成环限制柔性要在活性、溶解度、合成难度之间折中；手性预测仍需实验确认。",
    "citation": "Wang L, Hou J, Cao P, et al. Design, Synthesis, and Biological Evaluation of Chroman Derivatives as PD-1/PD-L1 Antagonists. J Chem Inf Model. 2024;64(12):4877–4896. DOI: 10.1021/acs.jcim.4c00455",
    "summaryProblem": "PD-1/PD-L1 界面平坦疏水，BMS-1016 醚链柔性大、活性受限。",
    "gallery": [
      {
        "image": "./assets/case-chroman-detail-1.svg",
        "imageAlt": "BMS-1016 到色满类 (R)-C27 的 ring-close 设计示意：柔性醚链关环形成构象受限的色满环。",
        "figureNote": "依据 Wang et al., J Chem Inf Model 2024, 64, 4877–4896 概念/数据重绘示意，非原文原图。",
        "credit": "bdscuit / AI-assisted redraw",
        "license": "课程学习重绘示意；原始论文版权归 ACS/原作者",
        "sourceUrl": "https://doi.org/10.1021/acs.jcim.4c00455",
        "redrawn": true,
        "placeholder": false,
        "width": 1200,
        "height": 675
      },
      {
        "image": "./assets/case-chroman-detail-2.svg",
        "imageAlt": "PD-L1 二聚体界面结合模式简化示意：(R)-C27 的联芳基、芳香连接核、吡啶与 Tyr56A、Tyr56B、Tyr123A 的 π–π 作用，极性尾链伸向溶剂暴露区。",
        "figureNote": "依据 Wang et al., J Chem Inf Model 2024, 64, 4877–4896 概念/数据重绘示意，非原文原图。",
        "credit": "bdscuit / AI-assisted redraw",
        "license": "课程学习重绘示意；原始论文版权归 ACS/原作者",
        "sourceUrl": "https://doi.org/10.1021/acs.jcim.4c00455",
        "redrawn": true,
        "placeholder": false,
        "width": 1200,
        "height": 675
      },
      {
        "image": "./assets/case-chroman-detail-3.svg",
        "imageAlt": "HTRF IC50 与 SPR Kd 对比条形图：BMS-202 102.8 nM、BMS-1016 37.2 nM、(R)-C27 18.66 nM；SPR Kd (R)-C27 43.7 nM。",
        "figureNote": "依据 Wang et al., J Chem Inf Model 2024, 64, 4877–4896 概念/数据重绘示意，非原文原图。",
        "credit": "bdscuit / AI-assisted redraw",
        "license": "课程学习重绘示意；原始论文版权归 ACS/原作者",
        "sourceUrl": "https://doi.org/10.1021/acs.jcim.4c00455",
        "redrawn": true,
        "placeholder": false,
        "width": 1200,
        "height": 675
      }
    ],
    "designQa": [
      {
        "question": "为什么选色满环？",
        "answer": "原文依据 BMS-1016 与 PD-L1 复合物对接/药效团分析：醚链柔性大、与蛋白无明显作用；在亚甲基与芳香连接核之间“ring-close”引入六元苯并含氧稠环（色满），限制摆动并匹配原醚链跨度/几何，保持联芳基—芳香核—侧链取向。直接换醚键或改五元环并非原文系统比较，不能断言更优，需额外计算/合成验证。"
      },
      {
        "question": "为什么最终选 (R)-C27？",
        "answer": "HTRF IC50 = 18.66 nM、SPR Kd = 43.7 nM，优于 BMS-1016（37.2 nM）和 BMS-202（102.8 nM）；计算预测 R 构型优于 S，后获生物实验与 X-ray 晶体结构确认。"
      }
    ]
  }
];

window.CADD_IMAGE_CREDITS = {
  "items": [
    {
      "label": "案例 01",
      "text": "Su et al., Sci Rep 2025, 15:20525, Fig. 2 / 8 / 9；CC BY-NC-ND 4.0；整图原样引用，仅课程学习非商业使用。",
      "links": [
        { "label": "许可", "href": "https://creativecommons.org/licenses/by-nc-nd/4.0/" },
        { "label": "DOI", "href": "https://doi.org/10.1038/s41598-025-05555-3" }
      ]
    },
    {
      "label": "案例 02",
      "text": "Ruedas et al., ACS Bio Med Chem Au 2026, 6:353–367, Fig. 1 / 2 / 3；CC-BY-NC-ND 4.0；整图原样引用，仅课程学习非商业使用。",
      "links": [
        { "label": "许可", "href": "https://creativecommons.org/licenses/by-nc-nd/4.0/" },
        { "label": "DOI", "href": "https://doi.org/10.1021/acsbiomedchemau.6c00047
        
        " }
      ]
    },
    {
      "label": "案例 03",
      "text": "依据 Zang et al., J Chem Inf Model 2022, 62, 3123–3132 的概念与数据重绘示意，非原文原图；原始版权归 ACS/原作者。",
      "links": [
        { "label": "DOI", "href": "https://doi.org/10.1021/acs.jcim.2c00345
        
        " }
      ]
    },
    {
      "label": "案例 04",
      "text": "依据 Wang et al., J Chem Inf Model 2024, 64, 4877–4896 的概念与数据重绘示意，非原文原图；原始版权归 ACS/原作者。",
      "links": [
        { "label": "DOI", "href": "https://doi.org/10.1021/acs.jcim.4c00455
        
        " }
      ]
    },
    {
      "label": "节点缩略图",
      "text": "AI 辅助自绘 SVG 示意。"
    },
    {
      "label": "漏斗分子图",
      "text": "教学示意骨架，非真实化合物数据。"
    },
    {
      "label": "中国药科大学校徽/校名标识",
      "text": "仅用于本校学生课程作品身份归属说明，版权归中国药科大学所有，非商业使用。",
      "links": [
        { "label": "官方下载页", "href": "https://xb.cpu.edu.cn/a1/5f/c9102a106847/page.psp" }
      ]
    },
    {
      "label": "网页搭建",
      "text": "DeepSeek Harness,共消耗 423M token"
    }
  ],
  "note": "如版权方有异议，将替换为纯重绘示意。"
};

window.CADD_NODE_META = {
  "target-structure": {
    "title": "靶点结构",
    "tone": "sbdd"
  },
  "molecular-docking": {
    "title": "分子对接",
    "tone": "sbdd"
  },
  "md-validation": {
    "title": "MD 验证",
    "tone": "sbdd"
  },
  "lead-optimization": {
    "title": "先导优化",
    "tone": "sbdd"
  },
  "molecule-generation": {
    "title": "分子 / 连接子生成",
    "tone": "aidd"
  },
  "admet-prediction": {
    "title": "ADMET 预测",
    "tone": "aidd"
  },
  "computational-prediction": {
    "title": "计算预测",
    "tone": "loop"
  },
  "synthesize-express": {
    "title": "合成 / 表达",
    "tone": "loop"
  },
  "assays": {
    "title": "实验测试",
    "tone": "loop"
  },
  "data-feedback": {
    "title": "数据反馈",
    "tone": "loop"
  }
};
