# Maya 动画作品集网站

一个精美的个人作品集网站，用于展示 Maya 动画作品。

## ✨ 特性

- 🎨 **精美的界面设计** - 采用现代化的渐变色彩和玻璃态效果
- 🎬 **动画效果丰富** - 使用 GSAP 实现流畅的页面动画和交互效果
- 📱 **响应式设计** - 完美适配各种设备屏幕
- ⚡ **高性能** - 基于 Vue3 + Vite 构建，加载速度快
- 🎯 **组件化开发** - 代码结构清晰，易于维护和扩展

## 🛠️ 技术栈

- **前端框架**: Vue 3
- **构建工具**: Vite
- **路由管理**: Vue Router
- **动画库**: GSAP
- **样式方案**: Tailwind CSS
- **开发语言**: JavaScript

## 📦 项目结构

```
maya-portfolio/
├── public/                 # 静态资源
├── src/
│   ├── assets/            # 样式和资源文件
│   │   └── main.css       # 全局样式
│   ├── components/        # Vue 组件
│   │   ├── HeroSection.vue          # 个人信息展示组件
│   │   ├── TimelineSection.vue      # 时间线组件
│   │   └── PortfolioModal.vue       # 作品详情模态框
│   ├── data/              # Mock 数据
│   │   └── mockData.js    # 个人信息和作品集数据
│   ├── router/            # 路由配置
│   │   └── index.js       # 路由定义
│   ├── utils/             # 工具函数
│   │   └── animations.js  # 动画工具函数
│   ├── views/             # 页面视图
│   │   └── HomeView.vue   # 主页
│   ├── App.vue            # 根组件
│   └── main.js            # 应用入口
├── index.html             # HTML 模板
├── package.json           # 项目配置
├── vite.config.js         # Vite 配置
├── tailwind.config.js     # Tailwind 配置
└── postcss.config.js      # PostCSS 配置
```

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:3000 查看网站

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 🎨 主要功能

### 1. 个人信息展示
- 头像展示（带呼吸灯效果）
- 个人简介
- 联系方式（邮箱、电话、微信等）
- 社交媒体链接
- 背景粒子动画效果

### 2. 作品时间线
- 按时间顺序展示作品
- 支持鼠标滚轮平滑滚动
- 视差滚动效果
- 滚动进度指示器
- 左右交替布局

### 3. 作品详情
- 视频播放功能
- 作品描述和详情
- 分类和标签展示
- 下载和分享功能（可扩展）

## 📝 自定义数据

编辑 `src/data/mockData.js` 文件来修改个人信息和作品数据：

```javascript
// 修改个人信息
export const personalInfo = {
  name: '您的姓名',
  title: 'Maya 动画师',
  // ...更多配置
}

// 添加作品
export const portfolioItems = [
  {
    id: 1,
    title: '作品标题',
    date: '2024-11',
    category: '分类',
    tags: ['标签1', '标签2'],
    description: '作品描述',
    videoUrl: '视频链接',
    // ...
  }
]
```

## 🎯 动画效果

项目使用 GSAP 实现了多种精美的动画效果：

- ✨ 淡入淡出动画
- 📊 滑动进入动画
- 🔄 缩放和旋转动画
- 🌊 视差滚动效果
- 🎪 序列动画
- 🎈 悬浮动画
- ⌨️ 打字机效果

## 🎨 主题定制

在 `tailwind.config.js` 中可以自定义主题颜色和动画：

```javascript
theme: {
  extend: {
    colors: {
      primary: { /* 主题色 */ },
      dark: { /* 暗色系 */ }
    },
    animation: { /* 自定义动画 */ }
  }
}
```

## 📱 响应式支持

网站完美支持：
- 桌面端（1920px+）
- 笔记本（1366px+）
- 平板（768px+）
- 移动端（375px+）

## 🔧 后续扩展

可以考虑添加的功能：
- 后端 API 集成
- 数据库存储
- 用户评论系统
- 作品搜索和筛选
- 多语言支持
- 暗色模式切换
- 作品下载统计

## 📄 许可证

MIT License

## 👤 作者

您的姓名 - Maya 动画师

## 🙏 致谢

感谢所有开源项目的贡献者！
