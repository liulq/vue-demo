# Vue Demo

基于 Vue 3 + Vite + Vue Router + Pinia 的前端项目模板。

## 技术栈

- **Vue 3** - 渐进式 JavaScript 框架
- **Vite** - 下一代前端构建工具
- **Vue Router 4** - 官方路由管理（Hash 模式）
- **Pinia** - 新一代状态管理
- **ESLint + Prettier** - 代码规范与格式化

## 项目结构

```
src/
├── api/            # 接口请求模块
├── assets/         # 静态资源（经构建处理）
│   └── styles/     # 全局样式
├── components/     # 通用可复用组件
├── composables/    # 组合式函数（Hooks）
├── layout/         # 布局组件
├── router/         # 路由配置
├── stores/         # Pinia 状态管理
├── utils/          # 工具函数
├── views/          # 页面级组件
├── App.vue         # 根组件
└── main.js         # 应用入口
```

## 开发指南

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 代码格式化
npm run format
```

## 规范

- 使用 `<script setup>` 语法糖
- 组件设计遵循单一职责原则
- 路由使用 Hash 模式（createWebHashHistory）
- 构建配置 base: './' 支持子路径部署
