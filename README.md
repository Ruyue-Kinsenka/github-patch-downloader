# GitHub Commit Patch Downloader

`注意：本仓库代码大部分由ai生成 `~~ai太好用了你知道吗~~


[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?logo=googlechrome)](https://chrome.google.com/webstore)
[![Edge Extension](https://img.shields.io/badge/Edge-Extension-0078D4?logo=microsoftedge)](https://microsoftedge.microsoft.com/addons)

一个简单易用的浏览器插件，能够在GitHub commit页面一键下载patch文件。

![插件界面预览](./preview.png)

## ✨ 功能特性

- 🎯 **一键下载**：在GitHub commit页面直接下载patch文件



## 🚀 安装方法

### Chrome浏览器

1. **下载插件**
   ```bash
   git clone https://github.com/Ruyue-Kinsenka/github-patch-downloader.git
   cd github-patch-downloader
   ```

2. **安装插件**
   
   - 打开Chrome浏览器
   - 访问 `chrome://extensions/`
   - 开启"开发者模式"
   - 点击"加载已解压的扩展程序"
   - 选择包含此插件的文件夹

### Edge浏览器

1. 打开Edge浏览器
2. 访问 `edge://extensions/`
3. 开启"开发者模式"
4. 点击"加载解压缩的扩展"
5. 选择包含此插件的文件夹

### Firefox浏览器

1. 打开Firefox浏览器
2. 访问 `about:debugging`
3. 点击"此Firefox"
4. 点击"临时载入附加组件"
5. 选择 `manifest.json` 文件

## 📖 使用方法

### 基本使用

1. **安装完成后**，访问任意GitHub repository的commit页面
   ```
   https://github.com/owner/repo/commit/abc123def456...
   ```

2. **点击下载按钮**：点击"下载 Patch 文件"按钮


### 支持的页面

- ✅ `github.com/{owner}/{repo}/commit/{commit_sha}`
- ❌ GitHub首页、仓库主页、Issues页面等

## 🎨 界面说明

### 浮动面板内容

- **插件标题**：GitHub Patch Downloader
- **Commit信息**：
  - 标题：显示commit的完整标题
  - Commit：显示8位短SHA值
  - Repo：显示仓库所有者和名称
- **下载按钮**：一键下载patch文件

## 📁 项目结构

```
github-patch-downloader/
├── manifest.json          # 插件配置文件
├── content.js             # 内容脚本（主要逻辑）
├── background.js          # 后台脚本（下载处理）
├── popup.html             # 弹出窗口页面
├── popup.js               # 弹出窗口脚本
├── styles.css             # 样式文件
├── icons/                 # 图标文件夹
│   ├── README.md          # 图标生成说明
│   ├── icon.svg           # SVG源文件
│   └── *.png              # PNG图标文件
├── README.md              # 项目说明
└── *.md                   # 其他文档
```

## 🐛 故障排除

### 常见问题

#### 1. 插件没有出现
- **检查URL**：确保在commit页面（包含`/commit/`）
- **重新加载**：在扩展管理页面重新加载插件
- **权限检查**：确认插件已启用且有必要权限

#### 2. 下载按钮不响应
- **网络检查**：确保能访问GitHub
- **控制台查看**：按F12查看是否有错误信息
- **页面刷新**：尝试刷新页面

#### 3. 文件格式错误
- **后缀检查**：确认下载文件以`.patch`结尾
- **内容验证**：可以用文本编辑器打开检查内容
- **权限问题**：确认对该仓库有访问权限

### 调试方法

1. **开启开发者工具**：按F12
2. **查看Console**：搜索`[GitHub Patch Downloader]`
3. **检查网络**：查看Network选项卡中的请求

## 🤝 贡献指南

### 开发环境

1. **克隆仓库**
   ```bash
   git clone https://github.com/Ruyue-Kinsenka/github-patch-downloader.git
   cd github-patch-downloader
   ```

2. **安装开发版本**
   - 按照安装方法加载插件
   - 修改代码后在扩展管理页面点击"重新加载"

3. **测试功能**
   - 访问GitHub commit页面测试
   - 查看控制台输出调试信息

### 提交代码

1. Fork本项目
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交修改 (`git commit -m 'Add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 创建Pull Request

## 📝 更新日志

### v1.0.0 (2024-01-01)
- ✨ 初始版本发布
- ✨ 支持基本的patch文件下载功能
- ✨ 浮动面板界面
- ✨ GitHub深色/浅色主题支持
- ✨ 智能文件命名
- ✨ SPA路由监听

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- [GitHub](https://github.com) - 提供优秀的代码托管平台
- [Chrome Extensions API](https://developer.chrome.com/docs/extensions/) - 提供强大的插件开发接口
- [Icons8](https://icons8.com/) - 提供美观的图标资源


⭐ 如果这个插件对您有帮助，请给我们一个Star！