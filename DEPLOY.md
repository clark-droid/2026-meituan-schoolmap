# 部署到 GitHub Pages（便于分享）

完成后访问地址形如：**https://你的用户名.github.io/仓库名/**

---

## 一、在 GitHub 上新建仓库

1. 打开 [GitHub](https://github.com) 并登录。
2. 点击右上角 **+** → **New repository**。
3. 填写：
   - **Repository name**：例如 `2026-meituan-map` 或 `campus-food-map`（任选，会出现在网址里）。
   - **Public**，不要勾选 "Add a README"（本地已有项目）。
4. 点 **Create repository**，记下仓库地址，例如：  
   `https://github.com/你的用户名/2026-meituan-map.git`

---

## 二、在本地终端执行（用系统自带的「终端」或 iTerm，不要用 Cursor 内置终端）

**方式 A：一键脚本（推荐）**

1. 用记事本或 Cursor 打开 `deploy.sh`，把第 5、6 行改成你的 GitHub 用户名和仓库名：
   - `GITHUB_USER="你的GitHub用户名"`
   - `REPO_NAME="仓库名"`（例如 `campus-food-map`）
2. 在终端执行：

```bash
cd /Users/zn/campus-food-map
chmod +x deploy.sh
./deploy.sh
```

**方式 B：手动执行**

把下面整段复制到终端，**把 `你的用户名` 和 `仓库名` 改成你的**，再回车执行：

```bash
cd /Users/zn/campus-food-map
git init
git add .
git commit -m "feat: 团子圈 - 大学城美食地图"
git remote add origin https://github.com/你的用户名/仓库名.git
git branch -M main
git push -u origin main
```

若提示登录 GitHub，按提示在浏览器中完成认证或使用 Personal Access Token。

---

## 三、开启 GitHub Pages

1. 打开该仓库页面，点 **Settings** → 左侧 **Pages**。
2. **Source** 选 **Deploy from a branch**。
3. **Branch** 选 `main`，**Folder** 选 **/ (root)**。
4. 点 **Save**。

等 1～2 分钟，页面上会显示访问地址，例如：  
**https://你的用户名.github.io/仓库名/**

分享这个链接即可让别人访问「团子圈 - 大学城美食地图」。

---

## 四、之后更新内容

改完代码后，在项目目录执行：

```bash
cd /Users/zn/campus-food-map
git add .
git commit -m "更新说明"
git push
```

推送后 GitHub Pages 会自动重新部署，刷新网页即可看到最新版。
