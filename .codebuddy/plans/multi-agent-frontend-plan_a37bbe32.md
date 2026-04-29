---
name: multi-agent-frontend-plan
overview: 为房产中介 AI PA 看房安排平台制定前端实施计划，采用多 agent 分工协作，并预留后端 API 边界。重点覆盖 Airbnb 风格房源工作台、Slack-like 对话、AI scheduling、route 分享脱敏视图与可扩展接口契约。
design:
  architecture:
    framework: react
    component: shadcn
  styleKeywords:
    - Airbnb-inspired
    - Listing-first
    - Photography-forward
    - Warm professional
    - Human-in-control automation
    - Slack-like conversation
  fontSystem:
    fontFamily: Helvetica Neue
    heading:
      size: 28px
      weight: 700
    subheading:
      size: 20px
      weight: 600
    body:
      size: 14px
      weight: 400
  colorSystem:
    primary:
      - "#FF385C"
      - "#E00B41"
      - "#222222"
    background:
      - "#FFFFFF"
      - "#F7F7F7"
      - "#F2F2F2"
    text:
      - "#222222"
      - "#3F3F3F"
      - "#6A6A6A"
      - "#929292"
    functional:
      - "#34A853"
      - "#F4B400"
      - "#428BFF"
      - "#C13515"
todos:
  - id: explore-foundation
    content: 用 [subagent:code-explorer] 复核结构与设计约束
    status: completed
  - id: lock-design-system
    content: 用 [skill:ui-ux-pro-max] 固化页面设计系统
    status: completed
    dependencies:
      - explore-foundation
  - id: init-frontend
    content: 用 [skill:modern-web-app] 初始化前端工程
    status: completed
    dependencies:
      - lock-design-system
  - id: define-api-contracts
    content: 定义类型化后端接口与 mock 适配器
    status: completed
    dependencies:
      - init-frontend
  - id: build-core-ui
    content: 用 [skill:lucide-icons] 实现核心界面组件
    status: completed
    dependencies:
      - define-api-contracts
  - id: connect-product-flows
    content: 串联导入、调度、对话、路线分享流程
    status: completed
    dependencies:
      - build-core-ui
  - id: verify-quality
    content: 用 [skill:agent-browser] 验证流程、响应式与脱敏
    status: completed
    dependencies:
      - connect-product-flows
---

## User Requirements

为房产中介 Agent 开发一个私人 AI PA 网站前端，用于从房源导入到自动排看房、异常介入、路线生成和客户分享的完整工作流。网站主要由 Agent 自己使用，最终可分享脱敏后的看房路线给客户。

## Product Overview

产品形态是 Airbnb 风格的房源工作台，而不是传统后台。Agent 可以绑定身份、连接 WABA 号码、创建看房计划、导入 PropertyGuru 房源链接、查看房源卡片与地图分组、实时查看 AI PA 与对方中介的沟通，并在 AI 无法处理时介入决策。最终系统生成看房路线，Agent 视图显示完整信息，客户分享视图隐藏对方中介姓名、电话、unit-no、聊天记录和内部备注。

## Core Features

- CEA number 绑定、公开电话查询与 OTP 验证。
- WABA 号码绑定，用于 AI PA 对外联系中介。
- 创建 viewing plan，支持单个或批量导入 PropertyGuru links。
- 房源以图片优先卡片展示，支持按地区、小区、状态分组，并提供地图视图。
- AI PA 规则配置，支持 Agent 补充额外排程偏好。
- Auto scheduling：Agent 用自然语言发起看房安排，AI PA 自动协商时间并考虑同小区聚合与车程间隔。
- Slack-like 对话中心和 listing 内对话面板，实时显示沟通记录。
- Needs attention 与 Not fitting this route 高亮，由 Agent 决定回复、跳过、延期或手动安排。
- 生成 Agent 私有 route 与客户脱敏 share route，listing 或 stop 可跳转 Google Maps。

## Tech Stack Selection

- 前端框架：React + TypeScript + Vite。
- UI 与样式：Tailwind CSS + shadcn/ui，结合现有 `DESIGN.md` 的 Airbnb-inspired 设计规范。
- 路由：React Router，覆盖 onboarding、plans、conversations、AI PA settings、route share 等页面。
- 数据请求与缓存：TanStack Query，用于统一管理异步接口、加载状态、错误状态与局部刷新。
- 表单与校验：React Hook Form + Zod，用于 CEA、OTP、WABA、Plan、AI PA rules、手动回复等表单。
- 图标：Lucide 图标体系，避免使用 emoji 作为 UI 图标。
- Mock 与接口预留：先实现类型化 API contract + mock adapter，后端完成后替换 adapter，不影响页面结构。
- 测试：Vitest + React Testing Library 做组件与状态测试；浏览器验证用于关键流程、响应式和客户脱敏检查。

## Implementation Approach

采用“多 Agent 分工 + 类型化接口先行 + mock 驱动 UI”的方式推进。先由产品与设计角色固化信息架构、隐私边界和 Airbnb 风格页面规范，再由前端架构角色搭建工程、路由、领域模型、API contract 和 mock 数据，最后由开发与测试角色完成核心页面、交互闭环与质量验证。

关键决策：

- 以 Plan Workspace 为核心，而不是 dashboard 图表页，保证产品体验围绕房源、地图、对话和 route。
- 所有后端能力通过 `src/features/*/api.ts` 暴露 typed service，页面只依赖领域 hooks，不直接依赖 mock。
- 客户分享 route 使用独立 public contract，前端隐藏只是辅助，后端接口也必须返回脱敏后的数据。
- 实时对话先抽象为 `RealtimeClient`，mock 阶段可用轮询或内存事件流，后续替换为 WebSocket 或 SSE。
- Google Maps MVP 使用 deep link，不实现复杂路径算法，降低首版复杂度。

## Multi-Agent Collaboration Model

- 产品 UX Agent：确认 MVP、用户路径、异常决策、客户脱敏边界。
- 前端设计师 Agent：将 `DESIGN.md` 转成页面级规范、状态、组件视觉与响应式规则。
- 前端架构师 Agent：定义项目结构、路由、状态管理、接口边界、mock adapter 与可扩展模块。
- API Contract Agent：定义后端接口、DTO、错误码、实时消息协议和隐私字段约束。
- 前端开发 Agent：实现页面、组件、交互、mock 数据联调与 Google Maps deep link。
- 前端测试 Agent：验证主流程、边界状态、响应式、可访问性和客户分享脱敏。

## Architecture Design

```mermaid
flowchart TD
  UI[React Pages and Components] --> Hooks[Feature Hooks]
  Hooks --> API[Typed API Services]
  API --> Mock[Mock Adapter for Frontend Development]
  API --> Backend[Future Backend APIs]

  UI --> Router[React Router]
  UI --> Query[TanStack Query Cache]
  UI --> Design[Airbnb-style Design Tokens]

  Backend --> Auth[CEA OTP WABA APIs]
  Backend --> Plans[Plans Listings Imports APIs]
  Backend --> AI[AIPA Scheduling APIs]
  Backend --> Chat[Conversation Realtime APIs]
  Backend --> Routes[Route and Share APIs]
```

### Backend Interface Boundaries

- Auth and verification：
- `POST /auth/cea/lookup`
- `POST /auth/otp/send`
- `POST /auth/otp/verify`
- `GET /auth/session`
- WABA binding：
- `GET /agent/waba`
- `POST /agent/waba`
- `POST /agent/waba/verify`
- AI PA settings：
- `GET /ai-pa/settings`
- `PUT /ai-pa/settings`
- Plans and imports：
- `GET /plans`
- `POST /plans`
- `GET /plans/:planId`
- `POST /plans/:planId/imports`
- `GET /plans/:planId/imports/:jobId`
- Listings：
- `GET /plans/:planId/listings`
- `GET /listings/:listingId`
- `PATCH /listings/:listingId`
- Scheduling：
- `POST /plans/:planId/scheduling-runs`
- `GET /scheduling-runs/:runId`
- `POST /attention-items/:itemId/resolve`
- `POST /listings/:listingId/manual-schedule`
- Conversations：
- `GET /plans/:planId/conversations`
- `GET /conversations/:conversationId/messages`
- `POST /conversations/:conversationId/messages`
- realtime channel for new messages, escalation, read state and scheduling events.
- Routes：
- `POST /plans/:planId/routes/generate`
- `GET /routes/:routeId`
- `POST /routes/:routeId/share`
- `GET /share/routes/:shareToken`
- Maps：
- listing and route stop DTOs must include address, optional latitude and longitude, and `googleMapsUrl`.

## Implementation Notes

- Listing 分组、排序、筛选在前端以纯函数实现，复杂度保持 O(n log n) 或 O(n)，并用 memoization 避免大列表重复计算。
- 对话消息分页加载，避免一次渲染全部历史；后续消息流通过统一 realtime abstraction 接入。
- 地图视图首版使用 placeholder 或轻量组件表达 grouped markers，避免过早绑定复杂地图 SDK。
- 所有敏感字段在 Client Share Route contract 中默认不存在，避免只靠 UI 隐藏。
- 保持 blast radius 小：不引入团队权限、日历集成、复杂 CRM、完整路径算法和客户登录。
- 所有错误状态需要可操作：导入失败、重复链接、缺少中介信息、OTP 失败、WABA 未连接、AI 调度失败、对话发送失败。
- 日志与调试信息不得输出手机号、unit-no、完整 WhatsApp 内容等敏感信息。

## Directory Structure Summary

当前项目仅有 `DESIGN.md`，实施时将从零创建前端工程，并保留 `DESIGN.md` 作为视觉规范来源。

```
/Users/daveshen/Documents/Project/bulter-web/
├── DESIGN.md                                  # [REFERENCE] Airbnb-inspired 视觉规范。实现时提取颜色、字号、圆角、阴影、卡片和响应式规则。
├── package.json                               # [NEW] 项目依赖、脚本、测试命令和开发命令。
├── index.html                                 # [NEW] Vite 入口 HTML。
├── vite.config.ts                             # [NEW] Vite 配置，包含 React 与路径别名。
├── tsconfig.json                              # [NEW] TypeScript 基础配置。
├── tailwind.config.ts                         # [NEW] Tailwind 主题 token，映射 DESIGN.md 色彩、圆角、阴影。
├── postcss.config.js                          # [NEW] Tailwind PostCSS 配置。
├── components.json                            # [NEW] shadcn/ui 配置。
├── src/
│   ├── main.tsx                               # [NEW] React 应用入口，挂载 App。
│   ├── app/
│   │   ├── App.tsx                            # [NEW] 应用根组件，挂载 provider 与 router。
│   │   ├── router.tsx                         # [NEW] 页面路由定义，包含私有工作台与公开分享页。
│   │   └── providers.tsx                      # [NEW] QueryClient、主题、toast 等全局 provider。
│   ├── styles/
│   │   ├── globals.css                        # [NEW] 全局样式、Tailwind layers、基础字体与 body 背景。
│   │   └── tokens.css                         # [NEW] DESIGN.md 对应 CSS variables，如色彩、阴影、圆角。
│   ├── lib/
│   │   ├── api-client.ts                      # [NEW] API client 抽象，统一错误处理、mock/backend 切换。
│   │   ├── realtime-client.ts                 # [NEW] 对话和调度事件实时通道抽象。
│   │   ├── google-maps.ts                     # [NEW] Google Maps deep link 生成工具。
│   │   ├── privacy.ts                         # [NEW] route 脱敏字段校验与前端防御工具。
│   │   └── utils.ts                           # [NEW] className、格式化、通用工具。
│   ├── components/
│   │   ├── ui/button.tsx                      # [NEW] shadcn button，应用品牌 CTA 与 focus 样式。
│   │   ├── ui/card.tsx                        # [NEW] shadcn card，应用 20px 圆角和三层阴影。
│   │   ├── ui/dialog.tsx                      # [NEW] modal 基础组件，用于导入、调度、分享。
│   │   ├── ui/input.tsx                       # [NEW] 输入框基础组件。
│   │   ├── ui/textarea.tsx                    # [NEW] 多行输入，用于 bulk links、AI 指令、规则。
│   │   ├── ui/badge.tsx                       # [NEW] 状态 badge 基础组件。
│   │   ├── layout/AppShell.tsx                # [NEW] 主应用壳，包含顶部导航和页面容器。
│   │   ├── layout/TopNav.tsx                  # [NEW] Plans、Conversations、AI PA、Settings 导航。
│   │   ├── listing/ListingCard.tsx            # [NEW] 图片优先房源卡片，展示状态、地区、房源摘要。
│   │   ├── listing/ListingDetailPanel.tsx     # [NEW] 右侧详情 panel，显示房源、对方中介、调度和对话。
│   │   ├── listing/ListingStatusBadge.tsx     # [NEW] Imported、Contacting、Confirmed、Needs attention 等状态。
│   │   ├── listing/ListingGroupSection.tsx    # [NEW] 按地区或小区分组展示 listing。
│   │   ├── scheduling/AICommandBar.tsx        # [NEW] 自然语言调度输入与快捷 chips。
│   │   ├── scheduling/AutoSchedulingModal.tsx # [NEW] 启动调度前的 AI 行动预览。
│   │   ├── scheduling/SchedulingProgress.tsx  # [NEW] 显示 contacted、replied、confirmed、attention 等进度。
│   │   ├── scheduling/NeedsAttentionCard.tsx  # [NEW] AI 无法处理时的决策卡片。
│   │   ├── conversations/ConversationLayout.tsx # [NEW] Slack-like 对话中心布局。
│   │   ├── conversations/ConversationThread.tsx # [NEW] 消息流、AI summary、系统事件与回复框。
│   │   ├── conversations/ReplyComposer.tsx    # [NEW] Agent 站内回复输入与发送状态。
│   │   ├── route/RouteTimeline.tsx            # [NEW] Agent 私有 route 时间线。
│   │   ├── route/RouteStopCard.tsx            # [NEW] 单个看房 stop，含 Google Maps 跳转。
│   │   ├── route/RouteShareModal.tsx          # [NEW] 创建客户分享链接并解释隐藏字段。
│   │   └── route/ClientRouteView.tsx          # [NEW] 客户脱敏 route 展示组件。
│   ├── features/
│   │   ├── auth/types.ts                      # [NEW] Agent、CEA、OTP、session 类型。
│   │   ├── auth/api.ts                        # [NEW] CEA lookup、OTP send/verify 接口。
│   │   ├── auth/mock.ts                       # [NEW] Auth mock adapter。
│   │   ├── waba/types.ts                      # [NEW] WABA 绑定状态类型。
│   │   ├── waba/api.ts                        # [NEW] WABA 绑定与验证接口。
│   │   ├── plans/types.ts                     # [NEW] Plan、PlanStatus、ViewingWindow 类型。
│   │   ├── plans/api.ts                       # [NEW] Plan 列表、创建、详情接口。
│   │   ├── listings/types.ts                  # [NEW] Listing、Property、CoAgent、ListingStatus 类型。
│   │   ├── listings/api.ts                    # [NEW] Listing 查询、更新、导入 job 接口。
│   │   ├── ai-pa/types.ts                     # [NEW] AI PA 默认 skill、custom rules、constraints 类型。
│   │   ├── ai-pa/api.ts                       # [NEW] AI PA 设置读取与保存接口。
│   │   ├── scheduling/types.ts                # [NEW] SchedulingRun、AttentionItem、Conflict、NotFittingReason 类型。
│   │   ├── scheduling/api.ts                  # [NEW] 启动调度、查询进度、处理异常接口。
│   │   ├── conversations/types.ts             # [NEW] Conversation、Message、MessageSender、ReadState 类型。
│   │   ├── conversations/api.ts               # [NEW] 会话列表、消息、发送回复、实时订阅接口。
│   │   ├── routes/types.ts                    # [NEW] AgentRoute、ClientRoute、RouteStop、ShareToken 类型。
│   │   └── routes/api.ts                      # [NEW] 生成 route、查询 route、创建分享链接接口。
│   ├── pages/
│   │   ├── onboarding/CeaVerificationPage.tsx # [NEW] CEA 验证页面。
│   │   ├── onboarding/OtpVerificationPage.tsx # [NEW] OTP 验证页面。
│   │   ├── onboarding/WabaConnectPage.tsx     # [NEW] WABA 绑定页面。
│   │   ├── ai-pa/AiPaSettingsPage.tsx         # [NEW] AI PA 规则配置页面。
│   │   ├── plans/PlansListPage.tsx            # [NEW] Viewing plans 列表。
│   │   ├── plans/CreatePlanPage.tsx           # [NEW] 创建 plan 与 viewing window。
│   │   ├── plans/PlanWorkspacePage.tsx        # [NEW] 核心工作台，listing、地图、调度、panel。
│   │   ├── conversations/ConversationsPage.tsx # [NEW] Slack-like 对话中心页面。
│   │   ├── route/AgentRoutePage.tsx           # [NEW] Agent 完整 route 页面。
│   │   └── route/ClientShareRoutePage.tsx     # [NEW] 客户脱敏分享 route 页面。
│   ├── mocks/
│   │   ├── data.ts                            # [NEW] 示例 Agent、plans、listings、conversations、routes。
│   │   └── mock-api.ts                        # [NEW] 汇总 mock services，模拟延迟和错误状态。
│   └── tests/
│       ├── privacy.test.ts                    # [NEW] 客户 route 脱敏字段测试。
│       ├── listing-grouping.test.ts           # [NEW] listing 分组、排序、过滤测试。
│       └── route-flow.test.tsx                # [NEW] 核心 route 展示与分享流程测试。
```

## Key Code Structures

建议定义以下核心领域类型，不在页面中散落后端字段：

- `AgentProfile`：CEA number、验证状态、公开查询手机号、WABA 状态。
- `ViewingPlan`：名称、目标日期、时间窗口、状态、统计数据。
- `Listing`：房源信息、地区、小区、图片、对方中介、调度状态、Google Maps URL。
- `Conversation` 与 `Message`：区分 AI PA、对方中介、Agent、系统事件。
- `SchedulingRun`：AI 指令、进度统计、冲突、needs attention、not fitting listings。
- `AgentRoute` 与 `ClientRoute`：私有 route 包含完整字段，客户 route 仅包含脱敏字段。

## Design Approach

采用 Airbnb-inspired 的 listing-first 工作台设计。整体以纯白画布、房源摄影、温暖卡片阴影和圆角为核心，避免传统 SaaS 后台的冷感表格。主界面围绕 Plan Workspace 展开：顶部导航、AI command bar、横向筛选 pills、listing grid、地图分组、右侧详情 panel。

## Core Screens

1. Onboarding：CEA 验证、OTP、WABA 绑定，以清晰 checklist 表达 setup progress。
2. Plans：以卡片展示 viewing plans，突出日期、listing 数量、确认状态和 needs attention。
3. Plan Workspace：核心页面，支持导入 links、按地区或小区分组、地图查看、AI 调度和 listing panel。
4. Conversations：Slack-like 三栏布局，左侧 plan/channel，中间消息流，右侧上下文摘要与决策。
5. Route：Agent 私有路线和 Client Share 脱敏路线，共用视觉但信息权限不同。

## Interaction

- Listing card hover 使用轻阴影增强，不做位移过大的动效。
- Primary CTA 使用 Rausch Red，critical attention 也使用同一红色，保持品牌克制。
- 对话页顶部固定 AI summary，减少 Agent 阅读完整聊天记录的负担。
- 地图在桌面为 split view，移动端切换为 overlay 或 toggle。
- 所有可点击卡片、按钮和 pills 都需要明确 hover、focus 和 cursor 状态。

## Agent Extensions

- **code-explorer**
- Purpose: 复核项目结构、现有文件和后续实现影响面。
- Expected outcome: 确认当前仅有 `DESIGN.md`，实施从新前端工程开始，并避免遗漏已有约束。

- **ui-ux-pro-max**
- Purpose: 基于房产 AI PA、Airbnb 风格和工作台场景生成并校验设计系统。
- Expected outcome: 输出可落地的页面规范、组件视觉、交互原则和响应式规则。

- **modern-web-app**
- Purpose: 初始化 React + TypeScript + Vite + Tailwind CSS + shadcn/ui 前端项目。
- Expected outcome: 生成可运行、可扩展、符合现代前端实践的工程基础。

- **lucide-icons**
- Purpose: 为导航、状态、地图、对话、调度、分享等 UI 获取一致 SVG 图标。
- Expected outcome: 页面不使用 emoji 图标，图标尺寸、风格和可访问性一致。

- **agent-browser**
- Purpose: 在实现完成后验证关键流程、响应式布局、交互状态和客户脱敏视图。
- Expected outcome: 发现并修复视觉、流程、隐私字段暴露和响应式问题。