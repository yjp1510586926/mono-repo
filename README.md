# YJP UI 组件库

基于 **pnpm + Turborepo + Storybook** 的企业级私有组件库 Monorepo 项目。

## 🚀 快速开始

### 安装依赖

```bash
pnpm install
```

### 启动 Storybook

```bash
pnpm storybook
```

访问 http://localhost:6006 查看组件文档和交互式示例。

### 构建所有包

```bash
pnpm build
```

## 📦 项目结构

```
yjp-mono-repo/
├── packages/              # 组件包目录
│   ├── components/       # 核心组件库 (@yjp/components)
│   │   ├── src/
│   │   │   ├── Button/  # Button 组件示例
│   │   │   └── index.ts
│   │   ├── vite.config.ts
│   │   └── package.json
│   └── utils/           # 工具函数库 (@yjp/utils)
│       ├── src/
│       │   ├── classNames.ts
│       │   ├── formatDate.ts
│       │   └── index.ts
│       ├── tsup.config.ts
│       └── package.json
├── apps/                 # 应用目录
│   └── storybook/       # Storybook 文档和演示
│       ├── .storybook/  # Storybook 配置
│       ├── stories/     # Stories 文件
│       └── package.json
├── configs/             # 共享配置(预留)
├── pnpm-workspace.yaml  # pnpm workspace 配置
├── turbo.json           # Turborepo 配置
├── tsconfig.json        # TypeScript 基础配置
└── package.json         # 根配置
```

## 📝 可用命令

```bash
# 开发
pnpm storybook        # 启动 Storybook (端口 6006)
pnpm dev              # 启动所有包的开发模式

# 构建
pnpm build            # 构建所有包
pnpm storybook:build  # 构建 Storybook 静态站点

# 代码质量
pnpm format           # 格式化代码
pnpm lint             # 运行 lint

# 版本管理
pnpm changeset        # 创建 changeset
pnpm version-packages # 更新版本
pnpm release          # 发布到 npm
```

### 内部依赖自动更新

当前配置:**B 包更新时,依赖 B 的 A 包会自动发布 patch 版本**

例如:

- `@yjp/components` 从 0.1.0 → 0.1.1
- `@yjp/storybook` 会自动从 0.1.0 → 0.1.1

**修改策略:**
编辑 `.changeset/config.json` 中的 `updateInternalDependencies`:

- `"patch"`: 自动发布 patch 版本 (推荐)
- `"minor"`: 自动发布 minor 版本
- `false`: 不自动发版,需手动创建 changeset

详见 [版本管理文档](./docs/VERSION_MANAGEMENT.md)

````

## 🎨 开发新组件

### 1. 创建组件

在 `packages/components/src/` 创建新组件:

```tsx
// packages/components/src/Input/index.tsx
import React from 'react';
import './Input.css';

export interface InputProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}

export const Input: React.FC<InputProps> = ({ value, onChange, placeholder }) => {
  return (
    <input className="yjp-input" value={value} onChange={onChange} placeholder={placeholder} />
  );
};
````

### 2. 导出组件

在 `packages/components/src/index.ts` 添加:

```tsx
export { Input } from './Input';
export type { InputProps } from './Input';
```

### 3. 创建 Story

在 `apps/storybook/stories/` 创建:

```tsx
// apps/storybook/stories/Input.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '@yjp/components';

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Please input...',
  },
};
```

### 4. 预览

```bash
pnpm storybook
```

## 📚 核心包说明

### @yjp/components

核心组件库,包含所有 UI 组件。

- 基于 React 18
- TypeScript 支持
- 使用 Vite 构建
- 支持 ESM 和 CJS 双格式

### @yjp/utils

工具函数库,提供常用的工具方法。

- 完整的 TypeScript 类型定义
- 支持 Tree-shaking
- 使用 tsup 构建

## 🔧 技术栈

- **包管理**: pnpm workspace
- **构建系统**: Turborepo
- **版本管理**: Changesets
- **组件构建**: Vite
- **文档**: Storybook 7.x
- **类型检查**: TypeScript
- **代码规范**: Prettier + Commitlint

## 🔐 私有发布

### 使用 Verdaccio

```bash
# 1. 安装 Verdaccio
npm install -g verdaccio

# 2. 启动 Verdaccio
verdaccio

# 3. 配置 registry
npm set registry http://localhost:4873/

# 4. 发布
pnpm release
```

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'feat: add some amazing feature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 提交 Pull Request

## 📄 License

MIT
