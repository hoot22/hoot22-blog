# 我的博客

Hexo + [AnZhiYu（安知鱼）主题](https://github.com/anzhiyu-c/hexo-theme-anzhiyu) 搭的静态博客。
写 Markdown，推上 GitHub，Actions 自动构建并发布到 GitHub Pages。

---

## 本地预览

需要 Node.js 18+。

```bash
npm install     # 只第一次需要
npm run server  # 启动本地服务，打开 http://localhost:4000
```

改完文章保存、刷新浏览器即可，不用重启。

其它常用命令：

```bash
npm run build   # 生成静态文件到 public/
npm run clean   # 清掉生成结果和缓存
npm run new -- "文章标题"   # 新建一篇文章
```

---

## 写一篇新文章

```bash
npm run new -- "我的第一篇"
```

会在 `source/_posts/` 下生成 `我的第一篇.md`，直接编辑：

```markdown
---
title: 我的第一篇
date: 2026-11-27 23:30:00
tags:
  - 随笔
categories:
  - 博客
description: 文章摘要，会出现在列表和搜索里
---

正文从这里开始，正常写 Markdown 就行。
```

常用 front-matter：

| 字段 | 作用 |
| --- | --- |
| `tags` | 标签，可多个 |
| `categories` | 分类，通常一个 |
| `description` | 摘要 |
| `cover` | 列表卡片封面图 |
| `top_img` | 文章顶部大图（可选，不填用默认） |

图片放进 `source/img/`，引用写 `/img/xxx.png`。

---

## 目录结构

```
my-blog/
├── _config.yml           站点配置（站名、作者、URL、主题）
├── _config.anzhiyu.yml   主题配置（菜单、头像、社交、搜索…）
├── package.json          依赖与命令
├── scaffolds/            新建文章/页面的模板
├── source/
│   ├── _posts/           文章（Markdown）
│   ├── about/            关于页
│   ├── categories/       分类页（type: categories）
│   ├── tags/             标签页（type: tags）
│   └── img/              图片、头像、横幅、图标
├── themes/anzhiyu/       主题（已内置，不用单独装）
└── .github/workflows/    GitHub Pages 自动部署
```

> **不要直接改 `themes/anzhiyu/` 里的文件**。主题配置统一写在 `_config.anzhiyu.yml`，
> 它会覆盖主题默认值（深度合并），这样以后更新主题不会丢配置。
>
> **例外（升级主题时要重新应用）**：本仓库部署在 GitHub 项目页的子路径
> `/hoot22-blog/` 下，主题里有几处硬编码的根路径（分类栏「更多」、标签/分类列表、
> 右键菜单、打赏名单、`/anzhiyu/random.js`、首页置顶卡片封面）已改成 `url_for(...)`，
> 否则子路径下会 404。
> 涉及文件：`layout/category.pug`、`layout/includes/categoryGroup.pug`、
> `layout/includes/anzhiyu/rightmenu.pug`、`layout/includes/post/reward.pug`、
> `layout/includes/additional-js.pug`、`layout/includes/top/top.pug`、
> `scripts/helpers/catalog_list.js`、`scripts/helpers/tags_page_list.js`。
>
> 另外 `layout/includes/anzhiyu/console.pug` 的中控台打赏卡片补了
> `reward.enable` 判断（主题原版关掉打赏后仍会渲染二维码）。

---

## 改站点信息

**站点级**（`_config.yml`）：

```yaml
title: 我的博客
description: 这里写一句站点简介
author: hoot22
language: zh-CN
timezone: 'Asia/Shanghai'
```

**主题级**（`_config.anzhiyu.yml`）：菜单、社交、头像、横幅、副标题、搜索、页脚、
代码高亮风格、评论开关等。可选项全部在 `themes/anzhiyu/_config.yml` 里带注释，
想改什么就去那边查字段名，然后抄到 `_config.anzhiyu.yml` 里改值。

几个最常改的：

| 想改什么 | 位置 |
| --- | --- |
| 顶部菜单 | `_config.anzhiyu.yml` → `menu` |
| 社交图标 | `social` |
| 头像 | `avatar.img`（默认是内置的 `img/avatar.svg`，换成你的图片路径） |
| 首页/文章横幅 | `index_img`、`default_top_img` |
| 首页打字机副标题 | `subtitle.sub` |
| 建站天数（侧边栏网站资讯） | `runtimeshow.publish_date`（格式 `月/日/年 时:分:秒`） |
| 页脚年份 | `footer.owner.since` |
| 侧边栏公众号卡片 | `aside.card_weixin`（**默认关闭**；要用就放自己的二维码图并填 `face`/`backFace`） |
| 评论 | `comments.use`（需先部署评论服务） |

---

## 部署到 GitHub Pages

当前部署：仓库 [hoot22/hoot22-blog](https://github.com/hoot22/hoot22-blog)，
站点地址 https://hoot22.github.io/hoot22-blog/ ，由 `main` 分支推送后自动构建。

1. 在 GitHub 新建仓库（比如 `my-blog`），把本仓库推上去：

```bash
git remote add origin https://github.com/<你的用户名>/my-blog.git
git branch -M main
git push -u origin main
```

2. 打开仓库 **Settings → Pages**，把 **Source** 改成 **GitHub Actions**。

3. 推送到 `main` 后，`.github/workflows/pages.yml` 会自动构建并发布。
   在仓库 **Actions** 页能看到进度，完成后访问：

```
https://<你的用户名>.github.io/my-blog/
```

### ⚠️ 部署前必须改 `_config.yml` 的 URL

部署到 **项目页**（`用户名.github.io/仓库名/`）：

```yaml
url: https://<你的用户名>.github.io/<仓库名>
root: /<仓库名>/
```

部署到 **用户页**（仓库名就叫 `<用户名>.github.io`）：

```yaml
url: https://<你的用户名>.github.io
root: /
```

不改这两行，线上会样式全丢（资源 404）。

### 用自定义域名

1. 在 `source/` 下新建 `CNAME` 文件，写一行域名（不带 `https://`）
2. 域名服务商加 CNAME 记录指向 `<你的用户名>.github.io`
3. 改 `_config.yml` 的 `url`，`root: /`，再重新推送
4. 仓库 Settings → Pages 勾选 Enforce HTTPS

---

## 常见问题

**构建失败 / 页面空白**
先 `npm run clean` 再 `npm run build`。换主题、改配置后最容易出缓存问题。

**主题样式没生效**
检查 `_config.yml` 里 `theme: anzhiyu` 和 `themes/anzhiyu/` 目录名是否一致。

**想加评论**
主题支持 Valine / Twikoo / Waline / Artalk / giscus 等，先在对应服务注册拿到
appId / 服务地址，再填到 `_config.anzhiyu.yml` 的 `comments` 段。

**升级主题**
主题是内置在仓库里的（`themes/anzhiyu/`），升级时直接用新版本覆盖这个目录。
因为你的自定义都在 `_config.anzhiyu.yml`，不会被覆盖。

**关于主题授权**
AnZhiYu 主题是 GPL-3.0，这里是按主题作者的说明直接内置使用；若再分发请遵守其许可。

---

## 关于 git

首个提交作者配置为：

```
hoot22 <155173296+hoot22@users.noreply.github.com>
```

GitHub noreply 邮箱，不暴露真实邮箱，提交也能计入贡献图。想换：

```bash
git config user.name "你的名字"
git config user.email "你的邮箱"
```

`node_modules/` 和 `public/` 已在 `.gitignore` 里，不要提交。
