# Maya 动画作品集 - 使用指南

## 🎯 项目概述

这是一个专为 Maya 动画师打造的个人作品集网站，具有精美的界面设计和丰富的动画效果。

## 📝 自定义个人信息

### 1. 修改个人资料

打开 `src/data/mockData.js` 文件，找到 `personalInfo` 对象：

```javascript
export const personalInfo = {
  name: '您的姓名',              // 修改为你的姓名
  title: 'Maya 动画师',          // 修改你的职位
  avatar: 'https://...',         // 替换为你的头像链接
  bio: '专注于角色动画...',      // 修改个人简介
  contacts: [                     // 修改联系方式
    { type: 'email', label: '邮箱', value: 'your.email@example.com', icon: '📧' },
    // ... 添加或修改更多联系方式
  ],
  socialLinks: [                  // 修改社交链接
    { platform: 'GitHub', url: 'https://github.com/yourname', icon: '🔗' },
    // ... 添加或修改更多链接
  ]
}
```

### 2. 添加作品

在同一文件中，找到 `portfolioItems` 数组，添加你的作品：

```javascript
export const portfolioItems = [
  {
    id: 1,                        // 唯一ID
    title: '角色行走动画',        // 作品标题
    date: '2024-11',              // 日期（YYYY-MM格式）
    category: '角色动画',         // 分类
    tags: ['Walk Cycle', '角色动作', 'Maya'],  // 标签数组
    description: '作品描述...',   // 简短描述
    videoUrl: 'https://...',      // 视频文件URL
    thumbnail: 'https://...',     // 缩略图URL
    details: '详细信息...'        // 详细描述
  },
  // 添加更多作品...
]
```

## 🎨 自定义样式

### 修改主题颜色

编辑 `tailwind.config.js` 文件：

```javascript
colors: {
  primary: {
    500: '#0ea5e9',  // 主色调
    600: '#0284c7',  // 深色调
    // ... 修改其他色值
  }
}
```

### 修改动画效果

在 `src/utils/animations.js` 中可以调整动画参数或创建新的动画函数。

## 📹 视频资源准备

### 视频格式建议
- 格式：MP4（H.264 编码）
- 分辨率：1920x1080 或 1280x720
- 码率：适中（不要太大，影响加载速度）

### 视频托管方案

1. **使用 CDN 服务**（推荐）
   - 阿里云 OSS
   - 腾讯云 COS
   - 七牛云

2. **使用视频平台**
   - Bilibili
   - YouTube
   - Vimeo

3. **本地托管**
   - 将视频放在 `public/videos/` 目录
   - videoUrl 使用：`/videos/your-video.mp4`

## 🚀 部署指南

### 1. 构建项目

```bash
npm run build
```

构建完成后，会在 `dist` 目录生成静态文件。

### 2. 部署到服务器

#### Vercel（推荐，免费）

1. 注册 [Vercel](https://vercel.com) 账号
2. 连接 GitHub 仓库
3. 自动部署

#### Netlify（推荐，免费）

1. 注册 [Netlify](https://netlify.com) 账号
2. 拖拽 `dist` 文件夹到 Netlify
3. 完成部署

#### GitHub Pages

```bash
npm run build
# 将 dist 目录推送到 gh-pages 分支
```

#### 传统服务器

将 `dist` 目录中的所有文件上传到服务器的网站根目录。

## 🎬 动画效果说明

### 入场动画顺序

1. 头像缩放进入
2. 姓名从下方滑入
3. 职位标题滑入
4. 个人简介滑入
5. 联系方式依次出现
6. 社交链接依次出现

### 时间线动画

- 滚动时左右交替进入
- 视差滚动效果
- 悬停时卡片上浮
- 点击时打开详情模态框

### 作品详情动画

- 模态框缩放进入
- 视频自动暂停功能
- 按 ESC 键关闭

## 💡 开发技巧

### 本地开发

```bash
npm run dev
```

访问 http://localhost:3000

### 热重载

修改文件后自动刷新页面，无需手动重启。

### 调试

打开浏览器开发者工具（F12）查看控制台输出。

## 🔧 常见问题

### Q: 视频无法播放？
A: 检查视频 URL 是否正确，确保视频格式为 MP4。

### Q: 动画不流畅？
A: 检查浏览器性能，建议使用 Chrome 或 Edge 浏览器。

### Q: 如何添加更多页面？
A: 在 `src/views/` 创建新页面，在 `src/router/index.js` 添加路由。

### Q: 样式没有生效？
A: 确保 Tailwind CSS 类名正确，检查 `tailwind.config.js` 配置。

## 📚 进阶定制

### 添加后端 API

1. 创建 API 服务（如 Node.js + Express）
2. 在 `src/data/` 创建 API 调用函数
3. 替换 Mock 数据

### 添加数据库

1. 设计数据库表结构
2. 创建后端 API
3. 前端调用 API 获取数据

### SEO 优化

1. 添加 meta 标签（在 `index.html`）
2. 使用 Vue Meta 或 vue-head
3. 生成 sitemap.xml

## 🎓 学习资源

- [Vue 3 文档](https://cn.vuejs.org/)
- [GSAP 文档](https://greensock.com/docs/)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [Vite 文档](https://cn.vitejs.dev/)

## 📞 获取帮助

如有问题，可以：
1. 查看项目 README.md
2. 搜索相关技术文档
3. 在 GitHub Issues 提问

祝你的作品集网站大获成功！🎉
