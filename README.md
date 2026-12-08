# saffron-plugin-wordpress

Saffron 的 WordPress 发布插件。它是 saffron-project 下的独立第一方插件，不随 Saffron 桌面应用内置；插件 id 仍为 `saffron.wordpress`，因此从内置版本迁移后可以继续使用原有账号、媒体缓存与发布记录。

支持自托管 WordPress 5.6 及以上版本，经 WordPress REST API 发布 Markdown 文章、上传本地图片、创建分类与标签，并在再次发布时更新原文章。行为契约见 `docs/spec.md`。

## 安装

在 Saffron 中打开「设置 → 插件市场」，找到 WordPress 并安装。安装后立即可用；之后可在「设置 → 已安装插件」中检查更新。

## 开发

```sh
pnpm install --frozen-lockfile
pnpm check       # TypeScript
pnpm test        # 单元测试
pnpm build       # 输出 dist/main.js
pnpm test:contract  # 需要 Docker；矩阵与限制见 e2e/README.md
```

`@saffron/plugin-api` 与 `@saffron/markdown` 通过 pnpm 的 Git 子目录依赖固定到 Saffron 仓库的提交，而不是浮动分支。升级这两个依赖时必须一起固定到同一提交，并按该提交中的插件 API Spec 核对兼容性。
