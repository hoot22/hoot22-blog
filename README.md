# 我的博客

一个**纯静态**的博客模板：HTML + CSS + 原生 JS，没有框架、没有构建步骤、没有后端。
双击 `index.html` 就能看，推上 GitHub Pages 就能用。

---

## 目录结构

```
my-blog/
├── index.html           首页（文章列表）
├── archive.html         归档（按年分组）
├── about.html           关于
├── feed.xml             RSS 订阅源（手写维护）
├── assets/
│   ├── style.css        全站样式（改配色只动 :root 变量）
│   └── app.js           深浅色切换 / 导航高亮 / 阅读进度条
├── posts/
│   ├── _template.html   新文章模板（复制它写新文章）
│   ├── hello-world.html 示例文章 1（可删）
│   └── second-post.html 示例文章 2（可删）
├── .nojekyll            让 GitHub Pages 不跑 Jekyll（必须保留）
└── .gitignore
```

---

## 本地预览

直接双击 `index.html` 用浏览器打开即可（`file://` 下所有功能都正常）。

想用本地服务器（更接近线上环境）：

```bash
cd my-blog
python3 -m http.server 8000
# 然后浏览器打开 http://localhost:8000
```

---

## 加一篇新文章（四步）

1. **复制模板**：把 `posts/_template.html` 复制成新文件，文件名用英文小写加连字符，
   例如 `posts/my-first-post.html`。
2. **写内容**：改 `title`、`h1`、日期、标签和正文（正文写在 `<div class="content">` 里）。
3. **加到首页**：编辑 `index.html`，在 `<!-- 文章列表开始 -->` 标记下复制一个
   `<article class="post-item">` 块，改成新文章的信息。**新的放最上面。**
4. **加到归档**：编辑 `archive.html`，在对应年份下加一行 `<div class="arch-item">`。

顺手把 `feed.xml` 里的 `<item>` 也加一条（可跳过，只影响 RSS 订阅器）。

---

## 改成你自己的信息

| 要改什么 | 改哪里 |
|---|---|
| 站名 | 每个页面的 `.brand` 和 `<title>` |
| 导航 | 每个页面的 `<nav class="nav">`（**每个页面都要改，因为模板没有引入机制**） |
| 个人介绍 | `about.html` 里 `<!-- 下面整块替换成你自己的内容 -->` 之间 |
| 页脚 | 每个页面的 `<footer>` |
| 配色 | `assets/style.css` 顶部 `:root` 里的变量（深色在 `[data-theme="dark"]`） |
| 域名（RSS 用） | `feed.xml` 里所有 `https://example.com` 替换成你的域名 |

配色变量当前是：暖白底 + 墨绿强调（`--accent: #2f6f5a`）。换成蓝色只要改这一行。

---

## 部署到 GitHub Pages（免费）

```bash
# 1. 在 GitHub 新建仓库，比如 my-blog
# 2. 在本地执行
git remote add origin https://github.com/你的用户名/my-blog.git
git branch -M main
git push -u origin main

# 3. 打开仓库 Settings → Pages
#    Source 选 "Deploy from a branch"，Branch 选 main / (root)，保存
# 4. 等一分钟，访问 https://你的用户名.github.io/my-blog/
```

如果想用**用户名根域名**（`https://你的用户名.github.io/`），仓库名必须叫
`你的用户名.github.io`。

### 三个容易踩的坑

1. **文件名大小写**：GitHub Pages 跑在 Linux 上，`Post.html` 和 `post.html` 是两个文件。
   本地 Windows 上看着正常，推上去就 404。
2. **`.nojekyll` 别删**：Jekyll 会忽略下划线开头的文件，`posts/_template.html` 会消失。
3. **改了内容浏览器没变**：CDN 有缓存，等一两分钟，或者强制刷新（Ctrl/Cmd + Shift + R）。

### 自定义域名（可选）

1. 在仓库根目录新建 `CNAME` 文件，写一行你的域名（不带 `https://`）
2. 去域名服务商加 CNAME 记录指向 `你的用户名.github.io`
3. 仓库 Settings → Pages 勾选 Enforce HTTPS

> 静态站不需要服务器，也不涉及备案。**不要把静态站挂到需要备案的云服务器上。**

---

## 关于 git

仓库已初始化，首个提交的作者是：

```
hoot22 <155173296+hoot22@users.noreply.github.com>
```

这是 GitHub 的 noreply 邮箱（不暴露真实邮箱，提交也能正确计入你的贡献图）。
想换成本地其他身份：

```bash
git config user.name "你的名字"
git config user.email "你的邮箱"
```

只影响当前仓库；想全局改加 `--global`。

日常提交：

```bash
git add .
git commit -m "新增文章：xxx"
git push
```

---

## 以后想升级成真正的博客系统？

现在这套是「手写 HTML」路线：零依赖、改起来直接、但文章多了要手动维护列表。
如果以后文章多到几十篇，可以换成静态生成器（Hexo / Hugo），写 Markdown 自动生成列表和 RSS。
届时这个仓库的 HTML 可以直接迁移成主题里的模板。
