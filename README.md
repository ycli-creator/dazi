# 《搭伙 · 运动校园》v2.6（方案 C · 分频道青春色 · 全 23 屏完整闭环）

基于 **HBuilderX 5.34 + uni-app (Vue 3)** 的纯前端校园运动与搭子社交 App 项目（不接入后端，使用响应式状态管理 + `uni.setStorageSync` 本地持久化实现全链路交互闭环）。

## 一、多端协作连接

- **统一本地目录**：`d:\000\2027qz\16_dazi`
- **HBuilderX**：已导入为 `16_dazi(UniApp_VUE)`，点击「运行 → 运行到浏览器 / 真机」即可实时热更新预览
- **GitHub**：`https://github.com/ycli-creator/dazi.git`（`main` 分支）
- **Figma 设计稿**：`【搭伙】APPv2.0` → `搭伙 v2.0 · 重构设计稿`（全 23 屏 4×6 画布）
- **Antigravity × Codex**：Antigravity 负责 Figma 补全、共享架构、任务调度、HBuilderX 构建验收与 Git 推送；本机 `codex exec` 四路并行按 Figma 视觉参考高保真复原全部 23 屏页面代码

## 二、全 23 屏路由与目录架构

```text
16_dazi/
├── pages/
│   ├── auth/
│   │   ├── splash.vue          # 12 开屏页 · 品牌启动（应用入口）
│   │   ├── onboarding.vue      # 13–15 3 步功能引导（校园跑 / 找搭子 / 学院热赛）
│   │   ├── login.vue           # 16 登录注册 · 手机号与校园快捷登录
│   │   └── verify.vue          # 17 校园身份认证 · 完善运动档案
│   ├── run/
│   │   ├── home.vue            # 01 校园跑 · 首页（酸橙活力绿）
│   │   ├── summary.vue         # 02 自由跑 · 轨迹与结算
│   │   ├── hud.vue             # 07 跑步进行中 · 实时 HUD
│   │   ├── routes.vue          # 18 校园热路线 · 探索与选线
│   │   └── perks.vue           # 19 校园福利社 · 运动积分兑换
│   ├── events/
│   │   ├── square.vue          # 03 赛事 · 校园广场（冰川蓝 × 电光紫）
│   │   ├── detail.vue          # 04 赛事详情 · 阳光组足球杯
│   │   └── ranking.vue         # 10 校园排行榜 · 学院荣誉
│   ├── community/
│   │   ├── feed.vue            # 05 社区 · 搭子圈（薄荷青）
│   │   ├── meetup-detail.vue   # 08 搭子组局详情 · 飞盘社交局
│   │   └── create-meetup.vue   # 09 发起组局 · 约运动搭子
│   ├── health/
│   │   └── dashboard.vue       # 06 运动健康 · 数据看板
│   ├── social/
│   │   ├── inbox.vue           # 20 消息与搭子通知中心
│   │   └── chat.vue            # 21 搭子群聊 · 飞盘局小队频道
│   └── profile/
│       ├── index.vue           # 11 我的 · 个人中心（珠光三色轻弥散）
│       ├── schedule.vue        # 22 我的日程 · 赛事电子票与组局
│       └── settings.vue        # 23 系统设置 · 隐私与设备管理
├── components/
│   ├── FloatingTabBar.vue      # v2.5 凸起发光悬浮底栏（5 频道变体）
│   └── SubNavBar.vue           # 二级页面轻玻璃返回导航栏
├── store/
│   └── appStore.js             # 纯前端状态管理 & 本地持久化数据层
├── styles/
│   └── tokens.css              # 方案 C 四大频道弥散色板与基础样式
└── static/                     # 全部 45 份运行时视觉素材
```
