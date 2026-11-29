---
title: 怎么写一篇新文章
date: 2026-11-27 23:20:00
tags:
  - Hexo
  - 教程
categories:
  - 博客
top_img: /img/banner.svg
cover: /img/banner.svg
description: 从新建文章到发布上线，这套博客的完整写作流程。
---

这套博客用 Hexo 生成，写作流程比手写 HTML 简单很多：只需要写 Markdown。

## 新建文章

在项目根目录执行：

```bash
npx hexo new "文章标题"
```

会在 `source/_posts/` 下生成 `文章标题.md`，打开就能写。

## 开头那段是什么

文件顶部的 `---` 之间叫 **front-matter**，用来告诉 Hexo 这篇文章的元信息：

```yaml
---
title: 文章标题
date: 2026-11-27 23:20:00
tags:
  - Hexo
categories:
  - 博客
description: 文章摘要，会出现在列表页和搜索结果里
---
```

常用的还有：

| 字段 | 作用 |
| --- | --- |
| `tags` | 标签，可以写多个 |
| `categories` | 分类，一篇通常只归一个 |
| `description` | 摘要 |
| `cover` | 文章封面图（可选） |
| `top_img` | 文章顶部大图（可选） |

## 预览

```bash
npx hexo server
```

然后打开 `http://localhost:4000`。改完保存，刷新页面就能看到。

> 预览服务只在本机跑，别人访问不到。要给别人看，得生成静态文件推上去。

## 生成与部署

```bash
npx hexo clean   # 清掉旧的生成结果
npx hexo generate  # 生成到 public/
```

推送到 GitHub 后，仓库里的 Actions 会自动构建并发布到 GitHub Pages，不用手动操作。

## 小习惯

- 文件名用英文和连字符，别用空格
- 图片统一放 `source/img/`，按文章名建子目录更好
- 写之前先 `hexo clean` 一次能避免很多莫名其妙的缓存问题
