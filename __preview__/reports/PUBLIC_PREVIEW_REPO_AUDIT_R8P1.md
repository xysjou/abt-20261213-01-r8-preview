# 公开 GitHub Pages 预览仓库只读审计报告

- 状态：**READ_ONLY_AUDIT_COMPLETE_NO_CHANGES_MADE**（本轮未改可见性、未删除仓库、未撤销 Pages）
- 仓库：`xysjou/abt-20261213-01-r8-preview` — visibility=`public`，default_branch=`gh-pages`
- 创建 / 最后推送（UTC）：2026-12-17T05:25:06Z / 2026-12-17T05:31:58Z
- 提交：`fb9a80f`、`b7a6565`（gh-pages）
- 公开入口：https://xysjou.github.io/abt-20261213-01-r8-preview/ 与 https://xysjou.github.io/abt-20261213-01-r8-preview/__preview__/
- 匿名访问实测：首页 200、portal 200、48 个新增详情页 48/48 存在且返回 200；仓库树 2936 个 blob、约 195.8 MB
- 公开文件：基线站全量 + 本批 48 页/8 图 + `__preview__/screenshots/` 163 张 + `__preview__/evidence/` 9 个内部 JSON
- 索引控制：robots.txt `Disallow: /`；根首页/portal/48 新页均有 `meta robots noindex,nofollow,noarchive`；**GitHub Pages 响应无 X-Robots-Tag**（仅 meta+robots 依赖）

## 授权依据核对

No standalone written authorization for a PUBLIC GitHub repository / public GitHub Pages deployment is present in the current R8-P1 return instructions. The earlier conversation contains an Owner question: '预览链接我看不见，我在另外的电脑上，你可以在GitHub上生成发我不？'. Repository creation/push occurred at 2026-12-17T05:25:06Z–05:31:58Z before this R8-P1 instruction, and AI5 classified the public hosting as unauthorized in its independent review. This is recorded as an authorization gap requiring Owner clarification, not as valid standing authorization.

## 本机绝对路径暴露

- 命中文件：**4** 个，全部位于 `__preview__/evidence/`：
  - `__preview__/evidence/ASSEMBLY_R8.json`：暴露 `<LOCAL_USER>/Doubao/chats/2026-12-17/new-chat/ABT-20261213-01-R8-preview/preview_bundle/site` 等绝对路径
  - `__preview__/evidence/BUILD_AUDIT.json`：暴露 `<LOCAL_USER>/Doubao/chats/2026-12-17/new-chat/ABT-20261213-01-R8-preview/work/content_root/deliveries/ABT-20261213-01/READY_FOR_AI5_R8.json` 等绝对路径
  - `__preview__/evidence/INPUT_VERIFICATION_R8.json`：暴露 `<LOCAL_USER>/Doubao/chats/2026-12-17/new-chat/r8/ABT-20261213-01_R8_EVIDENCE_FULL.zip` 等绝对路径
  - `__preview__/evidence/REGRESSION_RESULTS_R8.json`：暴露 `<LOCAL_USER>/Doubao/chats/2026-12-17/new-chat/ABT-20261213-01-R8-preview/work/generated_site` 等绝对路径
- 公开 HTML 页面未命中本机路径；泄露局限于公开证据 JSON。

## 风险清单

- PUBLIC_ANONYMOUS_ACCESS: 48/48 new detail pages and the full baseline site (2936 tracked files) return HTTP 200 without authentication.
- PUBLIC_REPOSITORY_VISIBILITY: GitHub repository is public (private=false, visibility=public); source files, screenshots (163), and 9 internal evidence JSON files are publicly listable/cloneable.
- ABSOLUTE_PATH_EXPOSURE: 4 public evidence JSON files expose the local macOS absolute workspace paths under <LOCAL_USER>/... including READY path, content_root, source_root and generated_site.
- SEARCH_DISCOVERY: robots.txt Disallow + meta noindex are present, but GitHub Pages sends no X-Robots-Tag and public GitHub repos/Pages content can be mirrored, cached or archived by third parties. This is a risk, not a confirmed Google index status (NOT_CHECKED).
- INTERNAL_EVIDENCE_MIXING: production-intent HTML, full SEO/responsive audits, BUILD_AUDIT with full used_for/source mappings and screenshots are hosted together under the public preview URL.
- BASELINE_COPY_EXPOSURE: full baseline public site (2456-URL sitemap content) is publicly mirrored in the preview repository.

## 收回公开访问的具体方案（待 Owner 另行授权，本轮未执行）

- 1) Unpublish GitHub Pages: GitHub repo Settings -> Pages -> Unpublish site (or DELETE /repos/xysjou/abt-20261213-01-r8-preview/pages), then verify https://xysjou.github.io/abt-20261213-01-r8-preview/ returns 404.
- 2) Preserve the current preview package locally if needed; do not publish internal evidence JSON again.
- 3) Change repository visibility to private (Settings -> Danger Zone -> Change visibility) or delete the repository after local archival; note private-repo Pages availability depends on the GitHub account plan, so Pages must be unpublished first.
- 4) If any credential or token was ever committed, rotate it; current scan found absolute paths but no credential files in the audited tree.
- 5) Request removal of cached/mirrored URLs through GitHub Support / search-engine removal tools if Owner confirms public exposure; do not assume no indexing.
- 6) Replace future Owner access with the controlled offline preview ZIP or authenticated/loopback preview; no new public hosting without explicit written Owner approval.

参考命令（仅供 Owner 授权后执行）：

```bash
gh api -X DELETE repos/xysjou/abt-20261213-01-r8-preview/pages
gh repo edit xysjou/abt-20261213-01-r8-preview --visibility private --accept-visibility-change-consequences
gh repo delete xysjou/abt-20261213-01-r8-preview --yes
```

## 本轮动作

- 仅执行只读 GitHub API、HTTP HEAD/GET 与本地已检出的副本扫描；未修改远程仓库、Pages、可见性或任何分支。
