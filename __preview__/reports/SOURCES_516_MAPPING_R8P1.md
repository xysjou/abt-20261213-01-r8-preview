# R8-P1 516 条来源逐条映射报告

- 状态：**PASS — 516/516 条逐条映射，0 缺失，0 改写**
- 来源总数（按 48 页展开）：516 条；独立来源定义：43 条（每篇来源在 12 个语言页复用同一冻结标题、机构、URL、日期）
- 公开结构：`ul.check-list.source-list > li > a[href] + 空格 + span(发布机构 · ) + time[datetime]`，可见日期 `YYYY-MM-DD`，`datetime` 保存完整 `retrieved_at`
- 公开卡片只显示标题、发布机构、日期三项；`used_for`、`source_id`、内部事实编号均不显示
- 完整 `used_for` 逐条保留在 `evidence/BUILD_AUDIT.json` 的 `source_mappings` 及 `evidence/USED_FOR_AI5_CONFIRMATION_R8P1.json`
- 未修改/翻译冻结来源标题；未删除任何 `used_for` 内容

## 按文章分布

| 文章 | 语言数 | 每篇来源数 | 516 展开行数 | 独立来源定义 |
|---|---:|---:|---:|---:|
| FV-02 | 12 | 6 | 72 | 6 |
| FV-04 | 12 | 9 | 108 | 9 |
| BG-01 | 12 | 14 | 168 | 14 |
| BG-03 | 12 | 14 | 168 | 14 |

## 按语言分布

| 语言 | 来源行数 |
|---|---:|
| en | 43 |
| fr | 43 |
| de | 43 |
| es | 43 |
| pt-br | 43 |
| ja | 43 |
| ko | 43 |
| vi | 43 |
| th | 43 |
| id | 43 |
| ar | 43 |
| zh | 43 |

## 需 AI5 确认的 used_for 独有原子（逐条登记，未删除）

共 **70** 条来源的 `used_for` 含可能独有于该字段的数字/条件词。本批未删除或改动任何 `used_for`；公开页面按 BYD 参考模板仅显示标题、机构、日期。以下 70 条已逐条登记，状态 `PENDING_AI5_CONFIRMATION`：

| # | 文章 | 语言页数 | source_id | 来源标题 | used_for 独有候选原子 |
|---:|---|---:|---|---|---|
| 1 | FV-02 | 3 | S04 | Auto Hall — after-sales and parts network page (current online) | condition_words_in_used_for_requires_ai5_confirmation: after,not |
| 2 | FV-02 | 2 | S12 | Challenge.ma — interview with the Ford Morocco commercial and marketing director (published 2023-11-19) | condition_words_in_used_for_requires_ai5_confirmation: not |
| 3 | FV-02 | 1 | S03 | Auto Hall — Ford brand list page (current online) | condition_words_in_used_for_requires_ai5_confirmation: no |
| 4 | FV-04 | 2 | S04 | Mitsubishi Motors Perú — Términos y Condiciones | condition_words_in_used_for_requires_ai5_confirmation: excludes,no |
| 5 | FV-04 | 2 | S05 | Mitsubishi Motors Perú — Promociones index | condition_words_in_used_for_requires_ai5_confirmation: no |
| 6 | FV-04 | 2 | S06 | SUNAT — Importación de vehículos: tributos aplicables | condition_words_in_used_for_requires_ai5_confirmation: no |
| 7 | FV-04 | 1 | S09 | DS Nº 019-2018-MTC / RNV — new-vehicle definition, homologación path and VIN | condition_words_in_used_for_requires_ai5_confirmation: no |
| 8 | FV-04 | 2 | S10 | SUNAT / DS 019-2018-MTC — importer RUC and personal-use unit limits | condition_words_in_used_for_requires_ai5_confirmation: limited,no,not |
| 9 | FV-04 | 2 | S11 | Wikimedia Commons — 2023 Mitsubishi Triton Double-Cab 2.4 Plus Ultra (hero work page) | condition_words_in_used_for_requires_ai5_confirmation: not,only |
| 10 | BG-01 | 2 | S03 | ADII MCV calculation page (Nature field) | condition_words_in_used_for_requires_ai5_confirmation: not |
| 11 | BG-01 | 2 | S04 | ADII — MCV informationAutomobile page | condition_words_in_used_for_requires_ai5_confirmation: not |
| 12 | BG-01 | 1 | S06 | Moroccan consular administration — vehicle ageing relief (French) | condition_words_in_used_for_requires_ai5_confirmation: only |
| 13 | BG-01 | 2 | S15 | ADII QR 387 — returning-resident MRE vehicle ageing conditions | condition_words_in_used_for_requires_ai5_confirmation: no,not |
| 14 | BG-01 | 2 | S11 | ADII — Resident clearance sub-page | condition_words_in_used_for_requires_ai5_confirmation: not |
| 15 | BG-01 | 2 | S08 | DGI TVA value-added tax page | condition_words_in_used_for_requires_ai5_confirmation: not |
| 16 | BG-01 | 2 | S09 | DGI TSAVA annual special vehicle tax page | condition_words_in_used_for_requires_ai5_confirmation: not |
| 17 | BG-01 | 1 | S02 | ADII homepage online-service entry labels | condition_words_in_used_for_requires_ai5_confirmation: no |
| 18 | BG-01 | 1 | S05 | ADII QR 604 — MRE 90% relief conditions | condition_words_in_used_for_requires_ai5_confirmation: no |
| 19 | BG-01 | 1 | S10 | ADII D16ter private-vehicle temporary admission page | condition_words_in_used_for_requires_ai5_confirmation: no |
| 20 | BG-03 | 1 | S03 | SUNAT DESPA-IT.01.20 — Minimum descriptions of new and used vehicles (VIN / NH / Annex V) | condition_words_in_used_for_requires_ai5_confirmation: no |
| 21 | BG-03 | 10 | S04 | SUNAT DESPA-PG.01 — Importación para el Consumo (active RUC; Article 3 RS 210-2004/SUNAT exemptions) | condition_words_in_used_for_requires_ai5_confirmation: no |
| 22 | BG-03 | 1 | S05 | SUNAT Comunicado — Declaración Jurada for new-vehicle imports (DS 019-2018-MTC) | condition_words_in_used_for_requires_ai5_confirmation: only |
| 23 | BG-03 | 2 | S13 | SUNAT RS Nº 238-2025/SUNAT — amendment to DESPA-PG.01, vehicle-document digitalisation | condition_words_in_used_for_requires_ai5_confirmation: not |
| 24 | BG-03 | 2 | S14 | SUNAT Comunicado co110425 — digitalisation of documents in the import declaration (vehicle nationalisation) | condition_words_in_used_for_requires_ai5_confirmation: not |
| 25 | BG-03 | 3 | S08 | SUNAT — Requisitos mínimos de calidad para vehículos usados: antigüedad | condition_words_in_used_for_requires_ai5_confirmation: minimum,not,only |
| 26 | BG-03 | 2 | S17 | SUNAT DESPA-PE.01.22 — Preferential application under the Peru–China FTA (origin rules, certificate, declaration boxes, used-vehicle exception) | condition_words_in_used_for_requires_ai5_confirmation: before,only |
| 27 | BG-03 | 12 | S18 | MINCETUR — TLC Perú–China Capítulo 3 Reglas de Origen y Procedimientos Operacionales Relacionados al Origen (texto español oficial, Arts. 23/36/38/39) | numbers_only_in_used_for: 2,23,36,38,39 |
| 28 | BG-03 | 2 | S02 | SUNAT — Importación de Vehículos (Spanish index, required documentation) | condition_words_in_used_for_requires_ai5_confirmation: no |
| 29 | BG-03 | 1 | S07 | SUNAT Customs information — Import of vehicles (Article 88 / Article 94 RNV DS Nº 058-2003-MTC) | condition_words_in_used_for_requires_ai5_confirmation: no |
| 30 | BG-03 | 1 | S01 | Diario El Peruano — DS Nº 019-2018-MTC (modifies RNV DS Nº 058-2003-MTC), Annex II definitions 65)/66)/69) | condition_words_in_used_for_requires_ai5_confirmation: no |

完整逐条记录（按 516 行展开）见 `report/SOURCES_516_MAPPING_R8P1.csv`；70 条待确认记录见 `report/USED_FOR_AI5_CONFIRMATION_70.csv`。
