# ABT-20261213-01 R9.3-PREVIEW-FIX-01 隔离排版预览（GitHub Pages）

- 统一预览入口（建议带版本参数 `?v=<commit前7位>`）：https://xysjou.github.io/abt-20261213-01-r8-preview/__preview__/
- 批次：ABT-20261213-01 · 轮次 R9.3-PREVIEW-FIX-01（AI5 复验整改版；文章内容终审 CONTENT_REVIEW_PASS 保持有效）
- 内容范围：4 篇文章 × 12 语 = 48 个详情页（R9.3 冻稿；详情正文与 8 图零漂移）；12 语首页（11 个非英语首页共 44 个新增文章入口恢复真实可见标题 span）；2 个英文栏目（FV-02 绑定 Ford、FV-04 绑定 Mitsubishi 品牌筛选）。
- 本轮仅修复预览生成器、首页入口、车型筛选及验收程序；未修改 48 页详情 HTML、8 张图片、共享 CSS/JS、正式源码仓或正式网站。
- 状态：`PREVIEW_READY_FOR_AI5_RECHECK` / `AWAITING_OWNER_VISUAL_APPROVAL` / `CANDIDATE_HOLD` / `PRODUCTION_HOLD`
- 本仓库仅为 Owner 视觉审阅与 AI5 独立复验用公开隔离预览副本，不是正式生产候选，也不是正式站。
- 全部预览 HTML 强制 `meta robots=noindex,nofollow,noarchive`，这是预览防索引的主要机制。
- 仓库根目录的 `robots.txt` 部署在项目子路径 `/abt-20261213-01-r8-preview/robots.txt`，并非 DNS 域名根 `https://xysjou.github.io/robots.txt`；按 robots 标准，爬虫只读取域名根 robots.txt，本仓库不能修改 `xysjou.github.io` 域名根。若域名根禁止抓取，Google 可能无法读取页面级 noindex，存在预览 URL 被收录的风险；本轮未修改其他仓库或域名根 robots，已内部登记。
- 预览镜像已将根相对链接/资源适配至 `/abt-20261213-01-r8-preview/` 子路径；canonical/hreflang 仍指向正式站绝对 URL，正式生产版本不继承预览 noindex。
- 公开预览仅保留网页、必要图片、CSS、JS、导航、脱敏截图和 Owner 预览入口；内部验收报告、审核 JSON、证据 ZIP、内部事实矩阵、程序补丁与执行证据不放入公开预览目录，由内部渠道单独交付。
- 公开仓库意味着任何拿到链接的人都可以访问，请勿将本预览链接视为正式发布。
- 未修改正式源码仓 `xysjou/qiche-xin-wangzhan`、内容仓 `xysjou/autobridgetrade-content-lab` 的 main、正式站 `https://autobridgetrade.top/`、AWS 或 GSC。
