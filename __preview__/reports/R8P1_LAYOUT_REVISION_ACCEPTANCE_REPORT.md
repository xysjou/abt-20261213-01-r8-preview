# ABT-20261213-01 · R8-P1 排版整改隔离预览验收报告

## 固定状态

- **PREVIEW_READY_FOR_OWNER**
- **AWAITING_OWNER_VISUAL_APPROVAL**
- **CANDIDATE_HOLD**
- **PRODUCTION_HOLD**

> 本轮仅做隔离生成器整改、离线回归、受访问控制的本地私有预览与验收材料。必须等待 Owner 亲自查看并确认排版，自动门禁 PASS 不替代 Owner 视觉确认或发布批准。未 commit、未 push、未创建正式候选、未部署正式站、未操作 AWS、GSC 继续暂停、未修改正式源码工作树、未新增公开托管。

## 一、输入与固定基线

| 项目 | 核验结果 |
|---|---|
| R8-P1 证据包 | `https://aka.doubaocdn.com/s/fGZ6vmqVK2`，2,477,150 字节，SHA-256 `621f17d91e4651f8e167b25573466600924b05de67a2554bf2852e16ec65cc66` |
| READY_FOR_AI5_R8P1.json | SHA-256 `9b07d6c39503a15dcb2fc768d374fdd3ac30e215cb2f1d357cd649b962840ce4` |
| FREEZE_MANUSCRIPT_R8P1.json | SHA-256 `029749cb21038b4d656fa12414fd72f36310ab55d8b18ce3e39c12cb1494f908` |
| 受管文件 | 125/125 全部复算通过；48 页 + 8 图与 R8 逐字节零漂移（identical_pages=48, identical_images=8） |
| 内容仓基线 | `9f622c5f0d457a91724fabe889f54e512b1f9da4` |
| 正式源码基线 | `2ae5690987306d19bb28839bc10a1e3450a5cc3d`；固定源码工作树 `git status --short` 为空，HEAD 未变 |
| 正式参考 | 正式站只读抓取 7 个参考页面 DOM/计算样式/截图；正式站与固定源码 38 个模板/首页/栏目哈希一致；本轮另真实截取正式站 BYD 来源卡片区域 |
| 正式站 | `https://autobridgetrade.top/`（未写入、未部署、未改变） |

## 二、整改内容

1. **v8 生成器**：`scripts/build_preview_v8.py`（相对 v7 差异见 `report/build_preview_v7_to_v8.diff`）。
   - 兼容读取 R8-P1 图片字段：`local_path` / 历史 `path`、`gate_model_match` / 历史 `gate_match`；两字段同时存在且值冲突时抛 `ContractError` 阻断；缺少两种别名均阻断；不跳过图片 SHA-256 与字节校验。未修改 R8 原始冻结内容。
   - 固定模板：车型页采用正式站 `{lang}/vehicles/mg-hs-phev-euro-ncap-variant-coverage-2026.html` 结构（现代 header + `main.template-correction` + 左标题摘要右主图 + `aside.spec-panel` 规格栏）；指南页沿用同语种 Kenya 指南模板 body/footer/styles，并统一 MG HS 现代 header；已移除 v7 实际采用 Chery Tiggo 8 模板的问题。
   - 复用正式站共享 `assets/styles.css` 与 `assets/newsite.js`（未修改共享 JS/CSS）；页面仅追加页面级 CSS 修补来源卡片/表格列宽与 RTL，并追加一段极小 inline 语言下拉 `aria-label` 本地化脚本（newsite.js 生成的 select 原生固定英文 `Language`）。
   - 无障碍本地化：48 页页面语言对应的 Primary / Language switcher / Breadcrumb aria-label 全部本地化（非英语 44 页无英文残留），其余自动生成控件、导航、按钮、面包屑、图片说明已纳入检查；语言下拉 12 选项、当前语言默认选中、切换进入同文章对应语言；保留 12 个真实 `<a href>` 作为无 JS 降级与搜索引擎发现入口。
   - 来源区域：`sources_html()` 输出 `ul.check-list.source-list > li > a[href] + 空格 + span(publisher + ' · ') + time[datetime=完整 retrieved_at]`，每页独立白色卡片（8px 间距/8px 圆角/12px 外层 padding/12px 12px 12px 42px li padding、蓝色 ✓、蓝色加粗标题、机构正常色、日期 YYYY-MM-DD 可见，完整 ISO 仅写入 datetime 与审计数据）；修复标题与机构粘连；禁用 ol 数字列表；516 条来源顺序/URL/机构/日期与冻结稿一致；不公开 used_for/source_id/批次号等内部字段。
   - 正文、事实、表格、图片修改披露：48 页正文逐段、888 行事实、36 个表题、96 处图片修改披露与 8 张真实图保持冻结稿原意；图片 ALT/credit 仅描述真实可见内容，保留许可链接与真实文件哈希。
   - 首页/栏目：12 首页新增对应语言文章卡片；英文车型/指南栏目新增真实卡片；`sitemap.xml` 2456→2504（新增 48 条各一次，唯一）；`PUBLIC_MANIFEST.json` 2703→2759（更新 71 个公共对象）。
2. **永久模板锁定文件**（隔离工作区根）：
   - `LAYOUT_LOCK_V1.json`（固定 DOM、允许数据槽位、禁用设计属性、断点、共享资源 token）
   - `TEMPLATE_REGISTRY_V1.json`（38 条正式参考模板：URL/源码路径/Git SHA/HTML 与共享资源 SHA-256/语言绑定）
   - `DESIGN_BASELINE_V1.json`（正式站计算样式/布局基线）
   - `VISUAL_REGRESSION_V1.json`（视觉回归断言与截图基线）
   - `SEO_REGRESSION_V1.json`（SEO 永久强制回归清单）
   - 生成前 `validate_source_lock()` 校验 source commit、24 套模板 SHA、共享 CSS/JS token、12 首页/2 栏目哈希；不符立即停止。生成后 `validate_output()` 执行页面/图片/来源/事实/表题/披露/模板标识/正文与事实值保留/内部字段泄漏/旧批次残留等总闸门。
   - 新增自动阻断反例：**19/19 全部被阻断**（见 `evidence/NEGATIVE_FIXTURE_RESULTS_R8P1.json`），覆盖：缺少 newsite.js、语言选择器未生成、错误选中当前语言、切到错误文章、来源变 ol 数字列表、来源数量减少、标题机构粘连、公开完整时间戳、正文段落丢失、事实条件值丢失、图片修改披露丢失、页面错误模板引用、审计登记错误 Chery 模板引用、旧批次 ABT-20261207-01 残留、内部审核字段泄漏、图片文件哈希不匹配、READY 别名冲突、许可 gate=FAIL、缺少两种路径别名。未通过放宽任何检查取得 PASS。

## 三、核心复验结果

| 复验项 | 结果 |
|---|---|
| 生成器输出总闸门 | **PASS**：48 页 / 8 图 / 516 来源 / 888 事实 / 36 表题 / 96 图片修改披露 / 12 首页 / 2 栏目 / sitemap 2504；forbidden_leaks=0 |
| 48 页 Google SEO 逐页技术验收 | **PASS**：48/48 全量逐页（无抽样），0 issues，0 重复 Title/Meta，0 entry issues；16 项全通过，见 `report/SEO_AUDIT_48_R8P1.md` 与 `evidence/SEO_AUDIT_48.json` |
| 真实浏览器布局/响应式实测 | **PASS**：248 次测量（48 详情×4 视口 + 12 首页×4 + 2 栏目×4），0 issues；最大页面 overflow=0；180 张真实截图，见 `evidence/RESPONSIVE_AUDIT_R8P1.json` |
| 语言下拉与交互 | **PASS**：86 项交互全部通过（48 详情页 select 语言切换、12 首页语言切换、12 首页新卡片点击、2 栏目卡片点击、12 条 JS-disabled 真实 anchor 点击）；每页 1 个可见 select、12 options、当前语言 selected、切换至同文章对应语言、无横向滚动条；pt-BR `lang` 属性实测映射验证通过 |
| JS 禁用降级 | **PASS**：48/48 页 12 个真实 anchor 可见、无 select/is-wheel、href 集合与 12 语言同文章一致；正文/事实/来源/表格均在初始 HTML |
| 阿语 RTL | **PASS**：ar 页面 computed direction=rtl，body.rtl，桌面 RTL 镜像（标题在右、主图在左），390/360 单列且主图在正文前，来源卡片 padding 镜像（12px 42px 12px 12px），overflow=0 |
| 泰语断行 | **PASS**：th 390/360 页面 overflow=0，H1 多行不溢出，主图在正文前，来源卡片自然换行 |
| 宽表横向滚动 | **PASS**：FV-04/BG-01 360/390 `.template-table` overflowX=auto，canScroll=true；FV-04 表格 scrollWidth=720、390 viewport clientWidth=351、360 clientWidth=324，可滚至 right 端，无整页横向溢出 |
| 来源卡片视觉要求 | **PASS**：ul display=grid，row gap=8px，padding=12px，radius=8px，白卡，::before ✓ 色 rgb(0,91,191)，标题色 rgb(0,91,191)/weight 900，li margin=0，可见日期=YYYY-MM-DD、datetime 完整；阿语镜像通过 |
| 48 页正文 + 8 图零漂移 | **PASS**：48/48 页逐段/逐字段/逐表格单元格/逐来源/逐图片披露核对通过；8 图 SHA-256 与冻结值一致；见 `report/ZERO_DRIFT_PROOF_R8P1.md`、`evidence/ZERO_DRIFT_PROOF_R8P1.json` |
| 516 条来源逐条映射 | **PASS**：516/516 行逐条映射，43 条独立来源定义 ×12 语；未改写冻结标题；70 条 used_for 独有候选已逐条登记交 AI5 确认（未删除任何内容），见 `report/SOURCES_516_MAPPING_R8P1.md`、`report/SOURCES_516_MAPPING_R8P1.csv`、`report/USED_FOR_AI5_CONFIRMATION_70.csv` |
| 公开 GitHub Pages 预览仓库 | **只读审计完成**：`xysjou/abt-20261213-01-r8-preview` 为 public，2936 blob/约205.8MB，48/48 新增详情页匿名 HTTP 200，163 截图 + 9 证据 JSON 公开，4 个证据 JSON 暴露 `<LOCAL_USER>/...` 本机绝对路径，无 X-Robots-Tag；**本轮未改仓库可见性、未删除仓库、未撤销 Pages**；风险与收回方案见 `report/PUBLIC_PREVIEW_REPO_AUDIT_R8P1.md` |

## 四、逐项重新交付清单

1. **统一预览入口**：本机受控服务 `http://127.0.0.1:8900/__preview__/`（仅绑定 127.0.0.1，响应带 `X-Robots-Tag: noindex, nofollow, noarchive`、`Cache-Control: no-store`；根 `robots.txt` Disallow: /）；离线完整包解压后运行启动脚本访问同一路径 `/__preview__/`。
2. **48 条详情页逐页链接**：统一入口「48 条详情页逐页预览链接」区按 4 篇文章×12 语全部可点击；逐页 SEO/实测证据见报告。
3. **四篇文章中英文快捷入口**：统一入口顶部 4 篇文章 × 中文/English = 8 个按钮（FV-02、FV-04、BG-01、BG-03）。
4. **12 种语言首页**：统一入口「12 种语言首页」显式列出 EN/FR/DE/ES/PT-BR/JA/KO/VI/TH/ID/AR/ZH 首页链接。
5. **两个英文栏目页**：统一入口列出 `/en/vehicles/` 与 `/en/guides/`，均有实测截图。
6. **原站与整改后导航对比**：`compare__nav__formal_mg_en__1440.png` vs `compare__nav__revised_fv02_en__1440.png`（统一入口对比截图区）。
7. **BYD 来源与整改后来源对比**：本轮重新真实截取正式站 BYD 来源卡片区 `compare__source__formal_byd_en__1440.png`（6 条来源卡片、H2 Sources）vs 整改后 `compare__source__revised_bg01_en__1440.png`（真实来源区，非页首屏）。
8. **MG HS 模板与本批车型页对比**：`compare__template__formal_mg_hs_en__1440.png` vs `compare__template__revised_fv02_en__1440.png`。
9. **桌面/平板/390/360 真实浏览器截图**：共 180 张，涵盖 48 页各 1440/390 首屏、精选 768/360、首页 12 语、2 栏目、事实卡/来源/表格滚动/对比；统一入口画廊与 `/__preview__/screenshots/` 全部可打开。
10. **阿语 RTL、泰语断行及宽表横向滚动实测**：见 `evidence/RESPONSIVE_AUDIT_R8P1.json` 的 `rtl_ar_mobile_check`、`thai_mobile_check`、`table_mobile_examples`；截图见 `detail__ar__BG-01__*.png`、`detail__th__BG-01__*.png`、`table__en__FV-04__360__left/right.png`、`table__ar__BG-01__360__left/right.png` 等。
11. **语言下拉框真实交互测试**：见上文 86 项交互全过 + 48 项 JS-disabled 全过；`newsite.js` 在 48 页各引用一次且位于 footer 之后；静态 12 语言 anchor + JS 生成单一 `.language-switch.is-wheel select`。
12. **48 页 SEO 逐项验收报告**：`report/SEO_AUDIT_48_R8P1.md`、`evidence/SEO_AUDIT_48.json`。
13. **516 条来源逐条映射报告**：`report/SOURCES_516_MAPPING_R8P1.md`、`report/SOURCES_516_MAPPING_R8P1.csv`、`report/USED_FOR_AI5_CONFIRMATION_70.csv`、`evidence/SOURCES_516_MAPPING_R8P1.json`、`evidence/USED_FOR_AI5_CONFIRMATION_R8P1.json`。
14. **新版生成器、差异补丁、模板锁定文件及完整哈希**：`scripts/build_preview_v8.py`、`report/build_preview_v7_to_v8.diff`、5 个 `*_V1.json` 锁定文件、`report/DELIVERABLE_HASHES_R8P1.json`、`report/TEMPLATE_LOCK_SUMMARY_R8P1.md`。
15. **48 页正文、8 图零漂移证明**：`report/ZERO_DRIFT_PROOF_R8P1.md`、`evidence/ZERO_DRIFT_PROOF_R8P1.json`。
16. **所有失败项及未核实项**：见下文第五节。

## 五、失败项、未核实项与口径说明

- 本轮生成器总闸门、SEO 逐页、响应式实测、交互、JS 禁用、反例阻断、零漂移均 **0 失败项**。
- **未核实 / 未执行**：
  - Google 实际收录：NOT_CHECKED（本轮仅技术验收，不承诺收录；GSC 暂停）。
  - Google 排名表现：NOT_CHECKED。
  - 正式线上技术 SEO：NOT_RE_TESTED_IN_THIS_ROUND_HOLD（本轮禁止碰正式站）。
  - 正式候选/发布审批：CANDIDATE_HOLD / PRODUCTION_HOLD；需 Owner 视觉确认后另行申请。
- **待 AI5 确认**：70 条来源 `used_for` 含可能独有于该字段的数字/条件词；完整 `used_for` 已保留在证据映射，未删除、未公开；公开卡片只显示标题/机构/日期。见 `report/USED_FOR_AI5_CONFIRMATION_70.csv`。
- **继承的正式基线行为（未修改）**：英文栏目页语言下拉因正式基线只有 EN 有 href，只显示 1 个 EN option；非英语首页为正式旧版 header；这些均按“不改正式基线、不擅改共享样式/导航交互”锁定，未引入新变更。
- **实现说明**：`assets/newsite.js` 未改动；48 页在其后各附 1 段 inline localizer，将 newsite.js 生成的 select 的 `aria-label` 从英文 `Language` 本地化为目标语言；页面静态 12 个语言 anchor 保留。若 AI5 要求连 select aria 也必须由共享 JS 自身支持，可在获授权后另行调整共享 JS 方案。
- **公开预览仓库风险（本轮未处理，需 Owner 另行授权）**：旧 `xysjou/abt-20261213-01-r8-preview` 仍为 public 且 GitHub Pages 匿名可达（48/48 新页 HTTP 200、163 截图、9 证据 JSON；其中 4 个证据 JSON 暴露 `<LOCAL_USER>/...` 本机路径；无 X-Robots-Tag）。按本轮指令只读审计，未改可见性/未删除/未撤销 Pages；收回步骤见 `report/PUBLIC_PREVIEW_REPO_AUDIT_R8P1.md`。本轮新预览仅本机回环 + 离线 ZIP，未新增公开托管。

## 六、状态与授权

**PREVIEW_READY_FOR_OWNER**  
**AWAITING_OWNER_VISUAL_APPROVAL**  
**CANDIDATE_HOLD**  
**PRODUCTION_HOLD**

Owner 亲自查看并确认排版后，仍须另行申请正式候选和发布许可；任何正文、图片、样式、链接、导航或 SEO 变化均须重新生成预览并由 Owner 重新确认。
