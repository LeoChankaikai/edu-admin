# edu-admin 管理后台项目文档

## 项目概述

教育平台管理后台，基于 Vue 3 + Element Plus，供管理员管理课程和分类数据。

## 技术栈

- **框架**: Vue 3（Composition API + `<script setup>`）
- **UI 组件库**: Element Plus（中文国际化）
- **构建工具**: Vite 7
- **HTTP 客户端**: Axios
- **路由**: Vue Router 4
- **Node.js**: 25.x
- **端口**: 5173（开发环境）

## 项目结构

```
src/
├── main.js                         # 入口：注册 Element Plus（中文）、Router
├── App.vue                         # 根组件（仅 <router-view />）
├── style.css                       # 全局样式重置
├── router/
│   └── index.js                    # 路由配置（/course、/category）
├── utils/
│   └── api.js                      # Axios 实例，baseURL=/api/admin
├── layout/
│   └── Layout.vue                  # 管理后台布局（侧边栏 + 顶栏 + 内容区）
└── views/
    ├── CourseManagement.vue         # 课程管理（表格 + 新增/编辑弹窗）
    └── CategoryManagement.vue      # 分类管理（表格 + 状态开关 + 弹窗）
```

## 页面功能

### 课程管理（/course）

| 功能 | 说明 |
|------|------|
| 课程列表 | 表格展示 ID、标题、分类、类型、售价、状态、学习人数 |
| 新增课程 | 弹窗表单：标题、副标题、分类选择、类型、价格、课时等 |
| 编辑课程 | 回填现有数据，修改后保存 |
| 删除课程 | 确认弹窗后删除 |

### 分类管理（/category）

| 功能 | 说明 |
|------|------|
| 分类列表 | 表格展示 ID、名称、图标 URL、排序、状态 |
| 启用/禁用 | 行内 Switch 开关切换状态 |
| 新增分类 | 弹窗表单：名称、图标 URL、排序、状态 |
| 编辑分类 | 回填现有数据，修改后保存 |
| 删除分类 | 确认弹窗后删除 |

## 后端 API 依赖

所有请求通过 `utils/api.js` 发出，baseURL 为 `http://127.0.0.1:8080/api/admin`。

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /categories | 获取所有分类 |
| POST | /categories | 创建分类 |
| PUT | /categories/{id} | 更新分类 |
| DELETE | /categories/{id} | 删除分类 |
| GET | /courses | 获取所有课程 |
| POST | /courses | 创建课程 |
| PUT | /courses/{id} | 更新课程 |
| DELETE | /courses/{id} | 删除课程 |

## 启动方式

```bash
cd edu-admin
npm run dev
# 访问 http://localhost:5173
```

> 前提：edu-server 后端需在 8080 端口运行中。

## 配置说明

### API 地址

在 `src/utils/api.js` 中修改 `baseURL`：
- 开发环境：`http://127.0.0.1:8080/api/admin`
- 生产环境：`https://your-domain.com/api/admin`

### Vite 代理（可选）

如需避免跨域，可在 `vite.config.js` 中添加代理配置：
```js
server: {
  proxy: {
    '/api': 'http://127.0.0.1:8080'
  }
}
```

## 后续扩展计划

- **登录页面**：管理员账号密码登录 + Token 鉴权
- **Dashboard**：数据统计仪表盘（课程数、用户数、订单数）
- **订单管理**：用户购买记录查看和管理
- **用户管理**：用户列表、封禁等操作
- **课时管理**：课程下的章节/课时增删改查
- **文件上传**：课程封面图、视频文件上传
