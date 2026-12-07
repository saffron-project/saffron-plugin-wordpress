# saffron-plugin-wordpress

Saffron 的 WordPress 发布插件。它是 saffron-project 下的独立第一方插件，不随 Saffron 桌面应用内置；插件 id 仍为 `saffron.wordpress`，因此从内置版本迁移后可以继续使用原有账号、媒体缓存与发布记录。

支持自托管 WordPress 5.6 及以上版本，经 WordPress REST API 发布 Markdown 文章、上传本地图片、创建分类与标签，并在再次发布时更新原文章。行为契约见 `docs/spec.md`。

## 安装

当前 Saffron 支持从本地文件夹安装插件，尚无插件市场：

```sh
git clone https://github.com/saffron-project/saffron-plugin-wordpress.git
cd saffron-plugin-wordpress
pnpm install --frozen-lockfile
pnpm build
```

然后在 Saffron 的「设置 → 插件管理 → 安装插件」中选择本仓库目录。安装时会复制 `saffron-plugin.json` 与 `dist/main.js`；之后升级插件时重新执行 `pnpm install --frozen-lockfile && pnpm build`，再从同一目录安装一次。

## 开发

```sh
pnpm install --frozen-lockfile
pnpm check       # TypeScript
pnpm test        # 单元测试
pnpm build       # 输出 dist/main.js
pnpm test:contract  # 需要 Docker；矩阵与限制见 e2e/README.md
```

`@saffron/plugin-api` 与 `@saffron/markdown` 通过 pnpm 的 Git 子目录依赖固定到 Saffron 仓库的提交，而不是浮动分支。升级这两个依赖时必须一起固定到同一提交，并按该提交中的插件 API Spec 核对兼容性。
