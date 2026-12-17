# R8-P1 Google SEO 逐页技术验收报告（48/48 页）

- 预览技术 SEO：**TECHNICAL_SEO_PASS**；状态：**PASS**
- 检查页数：48 / 48（全量逐页，无抽样）
- Title / Meta 重复：0；页面问题：0；入口问题：0
- 内容计数：来源 516 条、事实 888 行、表题 36 个、图片修改披露 96 处
- 预览 noindex：robots.txt=True，X-Robots-Tag=`noindex, nofollow, noarchive (all preview responses)`，HTML 生产意图 meta=`index,follow,max-image-preview:large (production-intent page markup, isolated preview only)`，正式 robots 未被预览覆盖=True
- Sitemap：base 2456 → preview 2504，新增 48 条各出现一次=True，唯一=True，base 2456 保留=True
- 入口：首页 12 个、栏目 2 个；内链 unique=233 failures=0；语言切换 unique=48 failures=0
- 登记口径：本报告只证明隔离预览的技术 SEO 状态；正式线上技术 SEO 本轮未复测（HOLD），Google 实际收录与排名未检查（GSC 继续暂停），不承诺收录或排名。

## 16 项逐项状态

| # | 检查项 | 结果 |
|---:|---|---|
| 1 | HTTP 响应与可抓取性 | PASS — 48/48 页 HTTP 200；48 页均可在初始 HTML 读取正文 |
| 2 | Title 与 Meta Description 唯一性 | PASS — 48/48 唯一，无重复 |
| 3 | 唯一 H1 与 H2/H3 层级 | PASS — 每页 H1=1，H2/H3 结构通过 |
| 4 | 自指 canonical | PASS — 每页 canonical 指向正式域名自身的同语种同文章 URL |
| 5 | 12 语 hreflang 互返闭合及 x-default | PASS — 每页 13 条（12 语+x-default）闭合 |
| 6 | 可抓取的真实语言切换链接 | PASS — 每页 12 条真实 `<a href>`；JS 启用时使用原站语言下拉 |
| 7 | Article 与 BreadcrumbList 结构化数据 | PASS — 每页 2 个 JSON-LD，与正文/可见面包屑一致 |
| 8 | 图片 ALT、图片实体、尺寸及可访问性 | PASS — hero/inline ALT 与 og:image:alt 均通过；8 张真实图可加载 |
| 9 | Open Graph 等社交元数据 | PASS — 每页 OG/Twitter 字段与图片 ALT 通过 |
| 10 | 来源、正文及相关文章链接 | PASS — 516 来源/888 事实/36 表题/96 披露完整，链接可达 |
| 11 | 首页、栏目、面包屑及内链入口 | PASS — 12 首页 + 2 栏目入口与内链全部可达 |
| 12 | Sitemap 新增 URL 唯一性 | PASS — 2456→2504，新增 48 条各一次且无重复 |
| 13 | robots 及 X-Robots-Tag | PASS（预览隔离）— 预览 robots Disallow / + X-Robots-Tag noindex, nofollow, noarchive；正式源码 robots 未被污染 |
| 14 | 移动端阅读及页面性能 | PASS — 48 页×4 视口实测 0 溢出问题；无外部资源，加载指标见 RESPONSIVE 审计 |
| 15 | 多语内容完整性和无语言污染 | PASS — 48 页完整正文、本地化 aria-label、语言切换与页面语言一致 |
| 16 | 正文及重要信息位于初始 HTML | PASS — 48/48 页在禁用 JavaScript 下正文、事实、来源、表格仍在初始 HTML |

## 48 页逐页结果

| 文章 | 语言 | 页面 | HTTP | Title长 | Meta长 | H1 | H2/H3 | canonical自指 | hreflang | JSON-LD | ALT/OG | 语言链接 | ARIA 本地化 | 失败项 |
|---|---|---|---:|---:|---:|---:|---:|---|---:|---|---|---:|---|---:|
| FV-02 | en | `en/vehicles/ford-ranger-morocco-autohall-starting-price-check.html` | 200 | 149 | 286 | 1 | 14/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | （英文） | 0 |
| FV-02 | fr | `fr/vehicles/ford-ranger-morocco-autohall-starting-price-check.html` | 200 | 158 | 306 | 1 | 14/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-02 | de | `de/vehicles/ford-ranger-morocco-autohall-starting-price-check.html` | 200 | 152 | 299 | 1 | 14/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-02 | es | `es/vehicles/ford-ranger-morocco-autohall-starting-price-check.html` | 200 | 163 | 305 | 1 | 14/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-02 | pt-br | `pt-br/vehicles/ford-ranger-morocco-autohall-starting-price-check.html` | 200 | 162 | 305 | 1 | 14/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-02 | ja | `ja/vehicles/ford-ranger-morocco-autohall-starting-price-check.html` | 200 | 73 | 141 | 1 | 14/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-02 | ko | `ko/vehicles/ford-ranger-morocco-autohall-starting-price-check.html` | 200 | 74 | 140 | 1 | 14/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-02 | vi | `vi/vehicles/ford-ranger-morocco-autohall-starting-price-check.html` | 200 | 131 | 274 | 1 | 14/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-02 | th | `th/vehicles/ford-ranger-morocco-autohall-starting-price-check.html` | 200 | 126 | 241 | 1 | 14/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-02 | id | `id/vehicles/ford-ranger-morocco-autohall-starting-price-check.html` | 200 | 130 | 272 | 1 | 14/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-02 | ar | `ar/vehicles/ford-ranger-morocco-autohall-starting-price-check.html` | 200 | 116 | 225 | 1 | 14/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-02 | zh | `zh/vehicles/ford-ranger-morocco-autohall-starting-price-check.html` | 200 | 66 | 112 | 1 | 14/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-04 | en | `en/vehicles/mitsubishi-l200-2027-peru-six-variant-matrix.html` | 200 | 108 | 290 | 1 | 15/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | （英文） | 0 |
| FV-04 | fr | `fr/vehicles/mitsubishi-l200-2027-peru-six-variant-matrix.html` | 200 | 131 | 298 | 1 | 15/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-04 | de | `de/vehicles/mitsubishi-l200-2027-peru-six-variant-matrix.html` | 200 | 123 | 297 | 1 | 15/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-04 | es | `es/vehicles/mitsubishi-l200-2027-peru-six-variant-matrix.html` | 200 | 117 | 310 | 1 | 15/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-04 | pt-br | `pt-br/vehicles/mitsubishi-l200-2027-peru-six-variant-matrix.html` | 200 | 106 | 307 | 1 | 15/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-04 | ja | `ja/vehicles/mitsubishi-l200-2027-peru-six-variant-matrix.html` | 200 | 46 | 153 | 1 | 15/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-04 | ko | `ko/vehicles/mitsubishi-l200-2027-peru-six-variant-matrix.html` | 200 | 47 | 138 | 1 | 15/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-04 | vi | `vi/vehicles/mitsubishi-l200-2027-peru-six-variant-matrix.html` | 200 | 108 | 212 | 1 | 15/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-04 | th | `th/vehicles/mitsubishi-l200-2027-peru-six-variant-matrix.html` | 200 | 94 | 217 | 1 | 15/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-04 | id | `id/vehicles/mitsubishi-l200-2027-peru-six-variant-matrix.html` | 200 | 112 | 235 | 1 | 15/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-04 | ar | `ar/vehicles/mitsubishi-l200-2027-peru-six-variant-matrix.html` | 200 | 93 | 252 | 1 | 15/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| FV-04 | zh | `zh/vehicles/mitsubishi-l200-2027-peru-six-variant-matrix.html` | 200 | 39 | 136 | 1 | 15/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-01 | en | `en/guides/morocco-pickup-import-eligibility-and-clearance-path.html` | 200 | 94 | 392 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | （英文） | 0 |
| BG-01 | fr | `fr/guides/morocco-pickup-import-eligibility-and-clearance-path.html` | 200 | 100 | 433 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-01 | de | `de/guides/morocco-pickup-import-eligibility-and-clearance-path.html` | 200 | 96 | 448 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-01 | es | `es/guides/morocco-pickup-import-eligibility-and-clearance-path.html` | 200 | 101 | 450 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-01 | pt-br | `pt-br/guides/morocco-pickup-import-eligibility-and-clearance-path.html` | 200 | 101 | 410 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-01 | ja | `ja/guides/morocco-pickup-import-eligibility-and-clearance-path.html` | 200 | 34 | 133 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-01 | ko | `ko/guides/morocco-pickup-import-eligibility-and-clearance-path.html` | 200 | 33 | 143 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-01 | vi | `vi/guides/morocco-pickup-import-eligibility-and-clearance-path.html` | 200 | 76 | 303 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-01 | th | `th/guides/morocco-pickup-import-eligibility-and-clearance-path.html` | 200 | 79 | 269 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-01 | id | `id/guides/morocco-pickup-import-eligibility-and-clearance-path.html` | 200 | 83 | 347 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-01 | ar | `ar/guides/morocco-pickup-import-eligibility-and-clearance-path.html` | 200 | 71 | 289 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-01 | zh | `zh/guides/morocco-pickup-import-eligibility-and-clearance-path.html` | 200 | 23 | 124 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-03 | en | `en/guides/peru-new-vehicle-import-document-chain.html` | 200 | 114 | 440 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | （英文） | 0 |
| BG-03 | fr | `fr/guides/peru-new-vehicle-import-document-chain.html` | 200 | 112 | 535 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-03 | de | `de/guides/peru-new-vehicle-import-document-chain.html` | 200 | 106 | 511 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-03 | es | `es/guides/peru-new-vehicle-import-document-chain.html` | 200 | 116 | 505 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-03 | pt-br | `pt-br/guides/peru-new-vehicle-import-document-chain.html` | 200 | 120 | 480 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-03 | ja | `ja/guides/peru-new-vehicle-import-document-chain.html` | 200 | 42 | 167 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-03 | ko | `ko/guides/peru-new-vehicle-import-document-chain.html` | 200 | 43 | 196 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-03 | vi | `vi/guides/peru-new-vehicle-import-document-chain.html` | 200 | 112 | 422 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-03 | th | `th/guides/peru-new-vehicle-import-document-chain.html` | 200 | 100 | 359 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-03 | id | `id/guides/peru-new-vehicle-import-document-chain.html` | 200 | 124 | 476 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-03 | ar | `ar/guides/peru-new-vehicle-import-document-chain.html` | 200 | 110 | 373 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |
| BG-03 | zh | `zh/guides/peru-new-vehicle-import-document-chain.html` | 200 | 30 | 149 | 1 | 13/0 | PASS | 13 | Article+BreadcrumbList | PASS | 12 | 已本地化 | 0 |

## 口径分离登记

- 预览技术 SEO：TECHNICAL_SEO_PASS（本报告）。
- 正式线上技术 SEO：NOT_RE_TESTED_IN_THIS_ROUND_HOLD（本轮禁止碰正式站）。
- Google 实际收录：NOT_CHECKED（未查询、未请求收录、GSC 暂停）。
- Google 排名表现：NOT_CHECKED。
