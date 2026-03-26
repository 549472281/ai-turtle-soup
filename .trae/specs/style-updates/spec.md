# AI海龟汤游戏 - 样式更新产品需求文档

## Overview
- **Summary**: 更新AI海龟汤游戏的CSS样式，添加自定义的霓虹发光效果、按钮样式、难度标签样式和分类标签样式，提升游戏的视觉效果和用户体验。
- **Purpose**: 改善游戏的视觉设计，使其更符合神秘悬疑的海龟汤游戏风格，提供更好的用户体验。
- **Target Users**: 海龟汤游戏的玩家。

## Goals
- 更新全局样式，添加基础重置和背景设置
- 添加霓虹发光边框和按钮样式
- 优化难度标签样式
- 添加分类标签样式
- 确保样式在所有页面和组件中一致应用

## Non-Goals (Out of Scope)
- 不修改游戏的核心逻辑和功能
- 不添加新的游戏玩法或功能
- 不修改现有的路由结构

## Background & Context
- 项目使用React + TypeScript + Vite + Tailwind CSS
- 现有样式已经实现了基础功能，但需要进一步美化和统一
- 目标是创建符合海龟汤游戏神秘悬疑风格的视觉效果

## Functional Requirements
- **FR-1**: 更新全局样式，包括基础重置、背景色和文字颜色
- **FR-2**: 添加霓虹发光边框样式
- **FR-3**: 添加霓虹按钮样式
- **FR-4**: 优化难度标签样式，区分不同难度级别
- **FR-5**: 添加分类标签样式

## Non-Functional Requirements
- **NFR-1**: 样式应该响应式，在不同屏幕尺寸上都能正常显示
- **NFR-2**: 样式应该符合Tailwind CSS的最佳实践
- **NFR-3**: 样式应该保持一致的设计语言，符合海龟汤游戏的神秘悬疑风格

## Constraints
- **Technical**: 使用Tailwind CSS 4.0.0，需要确保样式与现有代码兼容
- **Dependencies**: 依赖于现有的项目结构和组件

## Assumptions
- 项目已经正确配置了Tailwind CSS
- 现有组件结构保持不变
- 样式更新不会破坏现有功能

## Acceptance Criteria

### AC-1: 全局样式更新
- **Given**: 打开游戏页面
- **When**: 加载游戏
- **Then**: 页面应该使用新的全局样式，包括背景色和文字颜色
- **Verification**: `human-judgment`

### AC-2: 霓虹发光边框效果
- **Given**: 应用了neon-border类的元素
- **When**: 页面加载时
- **Then**: 元素应该显示霓虹发光边框效果
- **Verification**: `human-judgment`

### AC-3: 霓虹按钮样式
- **Given**: 应用了neon-btn类的按钮
- **When**: 页面加载时
- **Then**: 按钮应该显示霓虹样式，并且在悬停时有过渡效果
- **Verification**: `human-judgment`

### AC-4: 难度标签样式
- **Given**: 应用了difficulty-easy、difficulty-medium或difficulty-hard类的标签
- **When**: 页面加载时
- **Then**: 标签应该显示对应难度的颜色和样式
- **Verification**: `human-judgment`

### AC-5: 分类标签样式
- **Given**: 应用了tag类的标签
- **When**: 页面加载时
- **Then**: 标签应该显示统一的分类标签样式
- **Verification**: `human-judgment`

## Open Questions
- [ ] 这些样式是否需要应用到所有组件？
- [ ] 是否需要添加其他自定义样式？