#!/bin/bash
# 团子圈 - 部署到 GitHub Pages 一键脚本
# 使用前：先在 GitHub 网页上新建一个空仓库，把下面两行改成你的信息

GITHUB_USER="你的用户名"   # 改成你的 GitHub 用户名
REPO_NAME="2026-meituan-map"  # 改成你的仓库名，例如 campus-food-map

set -e
cd "$(dirname "$0")"

echo ">>> 检查是否已配置仓库信息..."
if [ "$GITHUB_USER" = "你的用户名" ]; then
  echo "请先编辑 deploy.sh，把 GITHUB_USER 和 REPO_NAME 改成你的 GitHub 用户名和仓库名。"
  exit 1
fi

echo ">>> 初始化 Git 并提交..."
if [ ! -d .git ]; then
  git init
  git add .
  git commit -m "feat: 团子圈 - 大学城美食地图"
else
  git add .
  git status
  read -p "是否提交并推送？(y/n) " -n 1 -r
  echo
  if [[ $REPLY =~ ^[Yy]$ ]]; then
    git commit -m "更新: 团子圈 - 大学城美食地图" || true
  else
    exit 0
  fi
fi

echo ">>> 添加远程仓库并推送..."
git remote remove origin 2>/dev/null || true
git remote add origin "https://github.com/${GITHUB_USER}/${REPO_NAME}.git"
git branch -M main
git push -u origin main

echo ""
echo ">>> 部署完成！"
echo "请到 GitHub 仓库 Settings → Pages → Source 选 'Deploy from a branch'，Branch 选 main，Folder 选 / (root)，保存。"
echo "访问地址： https://${GITHUB_USER}.github.io/${REPO_NAME}/"
