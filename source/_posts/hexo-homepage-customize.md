---
title: Hexo 博客主页自定义指南（Fluid 主题）
date: 2026-12-11 10:30:00
tags:
  - hexo
  - github
categories:
  - 技术
---

基于 **Hexo + Fluid 主题**部署在 GitHub Pages 上的博客，主页的可改项分布在**两个文件**里（都在项目根目录）：

## 1. 站点基本信息 → 根目录 `_config.yml`

```yaml
title: 我的博客          # ← 改成你的站名（浏览器标签、页脚都会用）
author: MyBlog           # ← 作者名
description: '记录技术、生活与思考的个人博客'  # ← 站点简介
```

## 2. 首页外观 → `themes/fluid/_config.yml`

| 想改什么 | 字段 | 说明 |
|---|---|---|
| 导航栏左侧站名 | `navbar.blog_title` | 默认是 "Fluid"，改成你的站名 |
| 顶部横幅图 | `index.banner_img` | 默认 `/img/default.png`；把图片放进 `source/img/` 目录（如 `source/img/banner.jpg`）后改成 `/img/banner.jpg` |
| 横幅高度 | `index.banner_img_height` | 0-100（屏幕百分比） |
| 首页副标题（打字机效果） | `index.slogan.text` | 默认是英文 "An elegant Material-Design theme for Hexo"，**一定要改**，例如 `"Hello, 欢迎来到我的博客"` |
| 导航菜单项 | `navbar.menu` | 可删可加，每项 `{ key, link, icon }` |
| 页脚信息 | `footer` | 版权行、社交链接等 |

Windows 下路径写法为 `themes\fluid\_config.yml`，内容相同。

## 3. 关于页（导航菜单默认指向 `/about/`，但页面需要自己建）

```bash
npx hexo new page about
```

会生成 `source/about/index.md`，写自我介绍即可（支持 Markdown）。

## 4. 顺手清理

- 删除默认的 `source/_posts/hello-world.md`（英文示例文）
- 首页副标题、导航站名改掉，避免显示主题默认文案

## 改完如何发布

在**项目根目录**执行：

```bash
git add -A
git commit -m "自定义主页"
git push
```

推送后 GitHub Actions 自动构建部署，**约 2 分钟**生效。

本地预览（不推送先看效果）：

```bash
npx hexo server    # 访问 http://localhost:4000
```

> 提示：修改前建议先 `npx hexo server` 本地预览，确认效果满意再推送。
