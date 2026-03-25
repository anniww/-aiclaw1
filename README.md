# AI外贸获客软件官网（Cloudflare Pages 版）

这是一个适合长期运营的 Git 驱动静态官网：

- 首页 + 博客文章页 + 行业页 + 地区页 + 行业 x 地区组合页
- 后台 CMS 登录后可管理文章、行业、地区
- 保存内容后自动写入 GitHub 仓库
- Cloudflare Pages 自动重建静态页面
- 自动更新 sitemap.xml / rss.xml / llms.txt / search-index.json
- 表单线索可进入 D1，并可同步 Telegram 通知

## 后台可做什么

- 编辑站点设置
- 新增 / 修改 / 删除文章
- 新增 / 修改 / 删除行业页
- 新增 / 修改 / 删除地区页
- 批量生成行业页 / 地区页
- 自动生成组合页 `/solutions/{industry}/{market}/`

## 目录结构

- `site/`：静态源文件
- `cms/posts/`：文章 JSON
- `cms/industries/`：行业页 JSON
- `cms/markets/`：地区页 JSON
- `functions/`：Cloudflare Pages Functions
- `build.mjs`：静态构建脚本
- `dist/`：构建产物

## 构建

```bash
npm install
npm run build
```

## 必要环境变量

### 后台登录
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`
- `ADMIN_SESSION_SECRET`

### GitHub 提交
- `GITHUB_TOKEN`
- `GITHUB_OWNER`
- `GITHUB_REPO`
- `GITHUB_BRANCH`

### CRM / Telegram（可选）
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`
- `DB`

## 工作流

1. 在 `/admin/` 登录后台
2. 保存文章 / 行业 / 地区 JSON
3. Pages Function 提交到 GitHub
4. Cloudflare Pages 自动构建
5. 生成新的静态博客页、行业页、地区页、组合页

## 扩展建议

下一步可以继续扩展：

- 多语言目录（英文 / 阿拉伯语 / 西语）
- 产品页批量生成
- 更细的地区维度（国家 / 城市）
- 关键词模板化生成
