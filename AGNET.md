# AI海龟汤游戏开发指令

## 项目概述
使用 React + TypeScript + Tailwind CSS 开发的 AI 海龟汤游戏网站，聚焦核心游戏体验与交互流畅性，兼顾代码可维护性与跨端适配性。

## 开发规范
- 强制使用 TypeScript 编码，完善所有变量、函数、组件的类型定义，杜绝滥用 any 类型，保障类型安全
- 统一采用函数式组件 + React Hooks 开发模式，禁止使用 class 组件
- 样式开发完全基于 Tailwind CSS 实现，禁止编写原生 CSS/SCSS；特殊场景需扩展样式时，通过 @layer 扩展 Tailwind 工具类
- 组件设计遵循单一职责原则，保证高复用性；关键逻辑、复杂组件需添加中文注释，清晰说明功能、入参、出参

## 代码风格
- 组件名：严格使用 PascalCase 命名法（如 GameCard、StoryEditor）
- 函数名/方法名：使用 camelCase 命名法（如 fetchStoryData、handleAnswerSubmit）
- 常量：使用 UPPER_SNAKE_CASE 命名法（如 API_BASE_URL、MAX_STORY_LENGTH）
- 类型定义：以 T 开头命名（如 TStory、TPlayerInfo）；interface 用于对象结构定义，type 用于联合/交叉类型等场景
- 文件命名：组件文件与组件名保持一致（PascalCase），工具函数文件使用 camelCase

## 设计要求
- 整体风格：神秘悬疑，背景色统一使用 bg-slate-900
- 强调色：金色系 text-amber-400（按钮、高亮文本、交互反馈等场景使用）
- 通用样式：所有容器/组件统一使用 rounded-lg 圆角、shadow-lg 阴影
- 响应式：适配移动端（<640px）、平板（640px-1024px）、桌面端（>1024px），优先使用 Flex/Grid 布局

## 注意事项
- 代码简洁易维护，避免过度设计，优先实现核心游戏功能
- AI API Key 禁止硬编码，需通过 .env 环境变量注入，且 .env 文件加入 .gitignore
- 所有 API 请求需做异常捕获，敏感数据传输采用 HTTPS 加密
- 对用户输入内容做长度、格式校验，防止恶意输入导致程序异常

## 测试要求
- 核心功能开发完成后，手动测试完整流程（故事创建、AI 回答、游戏结算等）
- 验证主流浏览器（Chrome、Firefox、Safari）及移动端设备的显示与交互兼容性
- 测试 AI 回答准确性、数据存储/读取正确性，覆盖空输入、超长文本等边界场景