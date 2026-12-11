---
title: Hello Hexo
date: 2026-12-11 08:45:00
tags:
  - hexo
categories:
  - 随笔
---

这是通过 Hexo 静态博客生成的**第一篇文章**，用来验证主题渲染是否正常。

## 常用命令速查

```bash
npx hexo new "文章标题"      # 新建文章
npx hexo g                  # 生成静态页面
npx hexo s                  # 本地预览 http://localhost:4000
npx hexo d                  # 部署（本方案由 GitHub Actions 自动完成）
```

## 关于本站

- 框架：**[Hexo](https://hexo.io/)**
- 主题：**[Fluid](https://hexo.fluid-dev.com/docs/)**
- 托管：**GitHub Pages**，通过 GitHub Actions 自动构建部署
- 文章写好后 `git push` 到 `main` 分支，几分钟后即可在站点上看到更新

如果想修改博客名称、作者、简介等信息，编辑仓库根目录的 `_config.yml`；
主题的外观（头像、导航栏、页脚等）则在 `themes/fluid/_config.yml` 中配置。
