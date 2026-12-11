#!/usr/bin/env bash
# 便捷发文 + 推送脚本
# 用法:
#   ./post.sh "文章标题"        # 新建文章并打开编辑（用你喜欢的编辑器）
#   ./post.sh -p              # 本地预览
#   ./post.sh -d              # 直接推送（提交所有改动到 GitHub）
#   ./post.sh -n "标题"        # 只新建文章，不打开编辑器
set -e
cd "$(dirname "$0")"

export LD_LIBRARY_PATH=~/.local/lib/hermes-libs
export PATH=~/.local/node22/bin:$PATH

case "$1" in
  -p)
    echo ">>> 本地预览: http://localhost:4000  (Ctrl+C 退出)"
    npx hexo server
    ;;
  -d)
    echo ">>> 提交并推送到 GitHub..."
    git add -A
    git commit -m "更新博客: $(date '+%Y-%m-%d %H:%M')" || echo "无新改动"
    git push origin main
    echo ">>> 推送完成，GitHub Actions 会自动构建部署，约 2-3 分钟后生效"
    ;;
  -n)
    npx hexo new "$2"
    echo ">>> 已创建: source/_posts/$(date '+%Y-%m-%d')-$2.md"
    ;;
  "")
    echo "用法: ./post.sh [标题 | -p | -d | -n 标题]"
    ;;
  *)
    npx hexo new "$1"
    echo ">>> 已创建文章，现在编辑..."
    ${EDITOR:-vim} source/_posts/*.md
    ;;
esac
