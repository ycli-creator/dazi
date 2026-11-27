# 《搭伙 · 运动校园》v2.6（方案 C · 分频道青春色）

基于 **HBuilderX + uni-app (Vue 3)** 的纯前端校园运动与搭子社交 App 项目（不接入后端，使用本地响应式状态与 `uni.setStorageSync` 持久化模拟交互闭环）。

## 一、三方协作连接方式（HBuilderX × GitHub × Antigravity）

- **统一本地根目录**：`d:\000\2027qz\16_dazi`
- **Antigravity**：直接读写本目录源码与视觉素材
- **HBuilderX**：已直接导入本目录为 `UniApp_VUE` 项目，在 HBuilderX 中点击「运行 -> 运行到浏览器 / 真机」即可实时热重载预览
- **GitHub 仓库**：`https://github.com/ycli-creator/dazi.git`（已绑定为 `origin` 远程）

## 二、前端目录架构

```text
16_dazi/
├── pages/
│   ├── run/
│   │   ├── home.vue            # 01 校园跑 · 首页（酸橙活力绿）
│   │   ├── hud.vue             # 07 跑步进行中 HUD
│   │   └── summary.vue         # 02 自由跑 · 轨迹与结算
│   ├── events/
│   │   ├── square.vue          # 03 赛事 · 校园广场（冰川蓝 × 电光紫）
│   │   ├── detail.vue          # 04 赛事详情
│   │   └── ranking.vue         # 10 校园排行榜
│   ├── community/
│   │   ├── feed.vue            # 05 社区 · 搭子圈（薄荷青）
│   │   ├── meetup-detail.vue   # 08 搭子组局详情
│   │   └── create-meetup.vue   # 09 发起组局
│   └── profile/
│       └── index.vue           # 06 我的 · 个人中心（珠光三色轻弥散）
├── components/
│   └── FloatingTabBar.vue      # 四大主频道悬浮胶囊导航
├── store/
│   └── appStore.js             # 纯前端状态管理 & 本地模拟数据
├── styles/
│   └── tokens.css              # 方案 C 四频道氛围色板与基础样式
├── static/                     # uni-app 运行时视觉素材（从 assets/ 同步）
├── assets/                     # 原始设计素材归档
├── manifest.json               # HBuilderX Vue 3 应用配置
└── pages.json                  # 10 屏页面路由配置
```
