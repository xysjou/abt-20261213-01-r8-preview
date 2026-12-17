# R8-P1 永久模板锁定摘要

本摘要对应隔离工作区内的 5 个永久模板锁定文件，正式入库须待 AI5 复审及 Owner 另行授权。

## 锁定文件与哈希

| 文件 | 字节 | SHA-256 |
|---|---:|---|
| `LAYOUT_LOCK_V1.json` | 34299 | `21acb4dc9cc8b50f4b6a18214784eec2fc15fb0c00d1a9611620661863a54d3f` |
| `TEMPLATE_REGISTRY_V1.json` | 27058 | `aba1ceeafedcaf7fe0b7f5eea2108372cdd0366ea235a66c4262972d09d2f952` |
| `DESIGN_BASELINE_V1.json` | 206126 | `0fb3237fa40b34cc33abfcc1105fdcab4b3eec7f329732f2c5527b3d1f47f215` |
| `VISUAL_REGRESSION_V1.json` | 3915 | `c061a08f96a9bbf837cdcd37d0bddcdc48d8bf4d22f96ffbe1ad123d80e55ce1` |
| `SEO_REGRESSION_V1.json` | 4815 | `3285cfc187cbf98b3bda995a169ad888a1eae51792b83b015e9111a800123863` |

## 基线与共享资源

- 正式源码仓：https://github.com/xysjou/qiche-xin-wangzhan @ `2ae5690987306d19bb28839bc10a1e3450a5cc3d`
- 内容审核仓：https://github.com/xysjou/autobridgetrade-content-lab @ `9f622c5f0d457a91724fabe889f54e512b1f9da4`
- 参考模板总数：{'vehicle_lang': 12, 'guide_lang': 12, 'home_lang': 12, 'section_index': 2, 'total': 38}
- 车型固定参考：`https://autobridgetrade.top/en/vehicles/mg-hs-phev-euro-ncap-variant-coverage-2026.html`
- 来源区域固定参考：`https://autobridgetrade.top/en/vehicles/byd-seal-global-search-2026.html`（HTML SHA-256 `8c1740681f918a993130026372916864cab7199fd5b1db5a5c5f04722b060954`）

### 共享资源（必须与正式源码一致）

| 资源 | 字节 | SHA-256 | 实时站一致 |
|---|---:|---|---|
| `assets/styles.css` | 41432 | `a4a1ecf1ccfc5caab09fc002b7ba5ff1d3ca4274a253dbae222e5c867724b52c` | True |
| `assets/newsite.js` | 3231 | `e52cd93cb179cadcf88f104ed24f41aeda45b47bc954eabeeb6101b56d47098e` | True |
| `assets/favicon.svg` | 420 | `22b3188129c975fc8711cbb4f01089fc4b96481211563d71c0003ae314a23212` | True |

## 固定 DOM 与允许数据槽位（摘要）

```json
{
  "templates": {
    "vehicle": [
      "template_id",
      "page_type",
      "reference_url",
      "reference_url_template",
      "source_path_template",
      "source_commit",
      "files",
      "required_script",
      "required_stylesheet",
      "fixed_dom_order",
      "fixed_key_facts",
      "allowed_slots",
      "immutable_design",
      "responsive_breakpoints_px",
      "language_binding",
      "template_sha256_by_language"
    ],
    "guide": [
      "template_id",
      "page_type",
      "reference_url",
      "reference_url_template",
      "source_path_template",
      "source_commit",
      "header_source",
      "footer_source",
      "files",
      "required_script",
      "required_stylesheet",
      "fixed_dom_order",
      "fixed_key_facts",
      "allowed_slots",
      "immutable_design",
      "responsive_breakpoints_px",
      "language_binding",
      "template_sha256_by_language"
    ]
  },
  "allowed_slot_keys": null,
  "block_rules": [
    "source git HEAD != lock.source_commit -> BLOCK",
    "any template/shared asset SHA-256 != lock -> BLOCK before generating",
    "newsite.js missing/duplicated in template or output -> BLOCK",
    "header/nav/language-switch/quote button/footer/breadcrumb/hero/key-facts/source structure mismatch -> BLOCK",
    "styles.css tokens or fixed rules drift -> BLOCK",
    "source item count != frozen page sources count (516 total) -> BLOCK",
    "source DOM not a+span+time or ol.source-list or visible ISO timestamp -> BLOCK",
    "title/publisher concatenation without whitespace -> BLOCK",
    "internal fact_id/source_id/batch id/audit notes in public HTML -> BLOCK",
    "image modification disclosures != 96 or table captions != 36 -> BLOCK",
    "homepage/section existing data-abt-task count changed or new batch marker -> BLOCK",
    "language options != 12 / current selected wrong / switch target wrong article -> BLOCK",
    "body/fact condition loss vs frozen JSON -> BLOCK"
  ]
}
```

## 38 条正式参考模板登记

| template_id | 类型 | 语言 | 源码路径 | HTML SHA-256（前16） | 字节 | 实时一致 |
|---|---|---|---|---|---:|---|
| `vehicle_en` | featured_vehicle | en | `public/en/vehicles/mg-hs-phev-euro-ncap-variant-coverage-2026.html` | `62ef6ed13a12210e` | 14227 | True |
| `vehicle_fr` | featured_vehicle | fr | `public/fr/vehicles/mg-hs-phev-euro-ncap-variant-coverage-2026.html` | `e81a19d2d265b071` | 15142 | True |
| `vehicle_de` | featured_vehicle | de | `public/de/vehicles/mg-hs-phev-euro-ncap-variant-coverage-2026.html` | `1f770e9fd9202ab5` | 14979 | True |
| `vehicle_es` | featured_vehicle | es | `public/es/vehicles/mg-hs-phev-euro-ncap-variant-coverage-2026.html` | `b3b65b1ad28ba67a` | 15108 | True |
| `vehicle_pt-br` | featured_vehicle | pt-br | `public/pt-br/vehicles/mg-hs-phev-euro-ncap-variant-coverage-2026.html` | `86bb8f44ff21d30b` | 14758 | True |
| `vehicle_ja` | featured_vehicle | ja | `public/ja/vehicles/mg-hs-phev-euro-ncap-variant-coverage-2026.html` | `4648ad80ab29c6df` | 14629 | True |
| `vehicle_ko` | featured_vehicle | ko | `public/ko/vehicles/mg-hs-phev-euro-ncap-variant-coverage-2026.html` | `69e589aeecf50ec7` | 14805 | True |
| `vehicle_vi` | featured_vehicle | vi | `public/vi/vehicles/mg-hs-phev-euro-ncap-variant-coverage-2026.html` | `1f3f65a3be12a431` | 15304 | True |
| `vehicle_th` | featured_vehicle | th | `public/th/vehicles/mg-hs-phev-euro-ncap-variant-coverage-2026.html` | `d5bbf1bdaebf747c` | 20797 | True |
| `vehicle_id` | featured_vehicle | id | `public/id/vehicles/mg-hs-phev-euro-ncap-variant-coverage-2026.html` | `326206751a4109de` | 14177 | True |
| `vehicle_ar` | featured_vehicle | ar | `public/ar/vehicles/mg-hs-phev-euro-ncap-variant-coverage-2026.html` | `b2b0e02361915aad` | 18070 | True |
| `vehicle_zh` | featured_vehicle | zh | `public/zh/vehicles/mg-hs-phev-euro-ncap-variant-coverage-2026.html` | `e4492d43af17677e` | 13525 | True |
| `guide_en` | buyer_guide | en | `public/en/guides/kenya-used-vehicle-import-pvoc-age-rhd-check.html` | `ce4abd084d18ec29` | 39356 | True |
| `guide_fr` | buyer_guide | fr | `public/fr/guides/kenya-used-vehicle-import-pvoc-age-rhd-check.html` | `1a5bbe2884f16352` | 43021 | True |
| `guide_de` | buyer_guide | de | `public/de/guides/kenya-used-vehicle-import-pvoc-age-rhd-check.html` | `d000ca97af1d20af` | 41066 | True |
| `guide_es` | buyer_guide | es | `public/es/guides/kenya-used-vehicle-import-pvoc-age-rhd-check.html` | `f7550097cd10d5da` | 42556 | True |
| `guide_pt-br` | buyer_guide | pt-br | `public/pt-br/guides/kenya-used-vehicle-import-pvoc-age-rhd-check.html` | `0592f13088bde131` | 41854 | True |
| `guide_ja` | buyer_guide | ja | `public/ja/guides/kenya-used-vehicle-import-pvoc-age-rhd-check.html` | `9cb52187e1661101` | 38655 | True |
| `guide_ko` | buyer_guide | ko | `public/ko/guides/kenya-used-vehicle-import-pvoc-age-rhd-check.html` | `ac3af0469e3f7071` | 37547 | True |
| `guide_vi` | buyer_guide | vi | `public/vi/guides/kenya-used-vehicle-import-pvoc-age-rhd-check.html` | `853bc02be775f6b7` | 41830 | True |
| `guide_th` | buyer_guide | th | `public/th/guides/kenya-used-vehicle-import-pvoc-age-rhd-check.html` | `7eb1a0a5d603b111` | 63559 | True |
| `guide_id` | buyer_guide | id | `public/id/guides/kenya-used-vehicle-import-pvoc-age-rhd-check.html` | `10172642b08cbdab` | 38370 | True |
| `guide_ar` | buyer_guide | ar | `public/ar/guides/kenya-used-vehicle-import-pvoc-age-rhd-check.html` | `dc85649b8a33c527` | 48082 | True |
| `guide_zh` | buyer_guide | zh | `public/zh/guides/kenya-used-vehicle-import-pvoc-age-rhd-check.html` | `bca8f0ff77139375` | 33207 | True |
| `home_en` | homepage | en | `public/index.html` | `e576fe2158c015b1` | 44935 | True |
| `home_fr` | homepage | fr | `public/fr/index.html` | `4f28bbd513636028` | 39946 | True |
| `home_de` | homepage | de | `public/de/index.html` | `6c47da32e02aa583` | 38555 | True |
| `home_es` | homepage | es | `public/es/index.html` | `e05e9059edc32bed` | 39506 | True |
| `home_pt-br` | homepage | pt-br | `public/pt-br/index.html` | `5ef668164dc32af8` | 39842 | True |
| `home_ja` | homepage | ja | `public/ja/index.html` | `0f9a311ba8994bd5` | 39986 | True |
| `home_ko` | homepage | ko | `public/ko/index.html` | `01c0b49b67764995` | 36501 | True |
| `home_vi` | homepage | vi | `public/vi/index.html` | `4b8a882e467a5a7a` | 42420 | True |
| `home_th` | homepage | th | `public/th/index.html` | `d60b015f11fedf78` | 58417 | True |
| `home_id` | homepage | id | `public/id/index.html` | `669105dc2c1ce0af` | 38218 | True |
| `home_ar` | homepage | ar | `public/ar/index.html` | `300f32ee91dc10c4` | 43261 | True |
| `home_zh` | homepage | zh | `public/zh/index.html` | `bbedcc5812a65c4d` | 37372 | True |
| `section_vehicles` | section_index | en | `public/en/vehicles/index.html` | `4e5dda650533d02e` | 129900 | True |
| `section_guides` | section_index | en | `public/en/guides/index.html` | `5e9dd60f48ee49eb` | 98194 | True |

## 自动阻断规则

- source git HEAD != lock.source_commit -> BLOCK
- any template/shared asset SHA-256 != lock -> BLOCK before generating
- newsite.js missing/duplicated in template or output -> BLOCK
- header/nav/language-switch/quote button/footer/breadcrumb/hero/key-facts/source structure mismatch -> BLOCK
- styles.css tokens or fixed rules drift -> BLOCK
- source item count != frozen page sources count (516 total) -> BLOCK
- source DOM not a+span+time or ol.source-list or visible ISO timestamp -> BLOCK
- title/publisher concatenation without whitespace -> BLOCK
- internal fact_id/source_id/batch id/audit notes in public HTML -> BLOCK
- image modification disclosures != 96 or table captions != 36 -> BLOCK
- homepage/section existing data-abt-task count changed or new batch marker -> BLOCK
- language options != 12 / current selected wrong / switch target wrong article -> BLOCK
- body/fact condition loss vs frozen JSON -> BLOCK

## 反例测试结果

- `evidence/NEGATIVE_FIXTURE_RESULTS_R8P1.json`：19/19 全部阻断（PASS）。
