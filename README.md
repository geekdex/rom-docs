# Nubia LineageOS 文档与反馈站 (`geekdex/rom-docs`)

本项目是基于 **VitePress** 构建的独立文档站，用于托管 Nubia 机型 LineageOS 非官方社区适配教程、下载索引与各机型反馈讨论页（基于 **giscus / GitHub Discussions** + **GitHub Issues**）。

- 线上地址：[https://rom.algs.tech](https://rom.algs.tech)
- 目标仓库：`https://github.com/geekdex/rom-docs`

## 本地开发与构建

```bash
npm ci
npm run dev      # 启动本地开发预览
npm run build    # 构建静态站点到 .vitepress/dist
npm run preview  # 本地预览构建产物
```

## 启用 giscus 评论区（一次性配置）

各机型反馈页已内置 `GiscusFeedback.vue` 组件，默认读取 [`.vitepress/config/giscus.ts`](.vitepress/config/giscus.ts)（未配置 `repoId` / `categoryId` 时会优雅降级为直达 GitHub Discussions / Issues 的按钮卡片，不会报错）。

按以下步骤完成绑定：

1. 在 GitHub 上创建并推送 **公开（Public）** 仓库 `geekdex/rom-docs`（giscus 仅支持公开仓库）。
2. 进入仓库 **Settings → General → Features**，勾选开启 **Discussions**。
3. 进入仓库 **Discussions** 页面，新建一个分类（例如 `Feedback`，建议设为 Announcement 类型或普通开放类型）。
4. 安装 [giscus GitHub App](https://github.com/apps/giscus) 并授权给 `geekdex/rom-docs` 仓库。
5. 打开 [https://giscus.app/zh-CN](https://giscus.app/zh-CN)：
   - 输入仓库 `geekdex/rom-docs`
   - 映射方式选择 **`特定 term`**（本站点已通过 `term` 为每台机型固定唯一标识）
   - 分类选择刚才创建的 `Feedback`
6. 从生成的 `<script>` 代码中复制 `data-repo-id` 和 `data-category-id`，**二选一**填入：
   - **方式 A（推荐，本地与 CI 通用）**：直接写入 [`.vitepress/config/giscus.ts`](.vitepress/config/giscus.ts) 的 `repoId` 与 `categoryId`。
   - **方式 B（CI 变量注入）**：在 GitHub 仓库 **Settings → Secrets and variables → Actions → Variables** 中添加 `VITE_GISCUS_REPO_ID`、`VITE_GISCUS_CATEGORY_ID`（以及可选的 `VITE_GISCUS_CATEGORY`）。

## 为新机型添加反馈页

1. 新建 `devices/<codename>/feedback.md`，使用唯一的 `term` 与 `issue-label`：

```markdown
<GiscusFeedback
  term="<codename>-feedback"
  device="Nubia XXX (<CODENAME>)"
  issue-label="device:<codename>"
/>
```

2. 在 [`.vitepress/config.mts`](.vitepress/config.mts) 对应机型的 `sidebar` 中添加入口。
3. 如需在 GitHub Issues 按机型筛选，在仓库 Issues Labels 中创建 `device:<codename>` 标签即可。
4. 可在 `.github/ISSUE_TEMPLATE/bug_report.yml` 中按需补充机型选项或说明。

## 部署

GitHub Actions 工作流 [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) 当前配置为 `workflow_dispatch` 手动触发，构建产物推送到 `gh-pages` 分支。
