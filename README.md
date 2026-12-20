# ABT-20261213-01 R9.3 最终隔离排版预览（GitHub Pages）

- 统一预览入口（建议带版本参数 `?v=<commit前7位>`）：https://xysjou.github.io/abt-20261213-01-r8-preview/__preview__/
- 批次：ABT-20261213-01 · 轮次 R9.3（最终排版隔离预览）
- 内容范围：4 篇文章 × 12 语 = 48 个详情页；BG-03 全 12 语按 R9.3 冻稿重装，FV-02 / FV-04 / BG-01 共 36 页与 8 张图片沿用既有冻结内容。
- Owner 状态：`PREVIEW_READY_FOR_OWNER` / `AWAITING_OWNER_VISUAL_APPROVAL` / `CANDIDATE_HOLD` / `PRODUCTION_HOLD`
- 本仓库仅为 Owner 视觉审阅用公开隔离预览副本，不是正式生产候选，也不是正式站。
- 全部 HTML 强制 `meta robots=noindex,nofollow,noarchive`，这是预览防索引的主要机制。
- 仓库根目录的 `robots.txt` 部署在项目子路径 `/abt-20261213-01-r8-preview/robots.txt`，并非 DNS 域名根 `https://xysjou.github.io/robots.txt`；按 robots 标准，爬虫只读取域名根 robots.txt，本仓库不能修改 `xysjou.github.io` 域名根。实际核对结果见内部交付的 robots 报告。
- 预览镜像已将根相对链接/资源适配至 `/abt-20261213-01-r8-preview/` 子路径；canonical/hreflang 仍指向正式站绝对 URL。
- 公开预览仅保留网页、必要图片、CSS、JS、导航、脱敏截图和 Owner 预览入口；内部验收报告、BUILD_AUDIT、内部裁定表、程序补丁与执行证据不放入公开预览目录，由内部渠道单独交付。
- 公开仓库意味着任何拿到链接的人都可以访问，请勿将本预览链接视为正式发布。
- 未修改正式源码仓 `xysjou/qiche-xin-wangzhan`、内容仓 `xysjou/autobridgetrade-content-lab`、正式站 `https://autobridgetrade.top/`、AWS 或 GSC。
