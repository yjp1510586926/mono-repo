# 版本管理策略说明

## 问题:A 引用 B,B 更新后 A 会自动发版吗?

### 当前配置

项目使用 **Changesets** 进行版本管理,配置文件在 `.changeset/config.json`。

关键配置项:`updateInternalDependencies`

## 三种策略

### 1. 自动发布 patch 版本 (推荐)

```json
{
  "updateInternalDependencies": "patch"
}
```

**行为:**

- B 包发布新版本时,所有依赖 B 的包(如 A)会自动发布一个 **patch** 版本
- 例如:B 从 1.0.0 → 1.1.0,A 会从 1.0.0 → 1.0.1

**适用场景:**

- 组件库项目(当前配置)
- 希望依赖包始终使用最新版本
- 自动化程度高

### 2. 自动发布 minor 版本

```json
{
  "updateInternalDependencies": "minor"
}
```

**行为:**

- B 包发布新版本时,所有依赖 B 的包会自动发布一个 **minor** 版本
- 例如:B 从 1.0.0 → 1.1.0,A 会从 1.0.0 → 1.1.0

**适用场景:**

- 依赖更新被视为功能更新
- 需要更明显的版本变化

### 3. 不自动发版

```json
{
  "updateInternalDependencies": false
}
```

**行为:**

- B 包发布新版本时,A 包**不会自动发版**
- 需要手动为 A 创建 changeset 才能发布

**适用场景:**

- 需要严格控制每个包的发布
- 依赖更新不一定需要立即发布

## 实际示例

### 场景:@yjp/storybook 依赖 @yjp/components

```json
// apps/storybook/package.json
{
  "dependencies": {
    "@yjp/components": "workspace:*"
  }
}
```

### 使用 `updateInternalDependencies: "patch"` (当前配置)

1. **@yjp/components 发布新版本:**

   ```bash
   pnpm changeset
   # 选择 @yjp/components, patch
   pnpm version-packages
   # @yjp/components: 0.1.0 → 0.1.1
   # @yjp/storybook: 0.1.0 → 0.1.1 (自动)
   ```

2. **发布:**
   ```bash
   pnpm release
   # 两个包都会发布
   ```

### 使用 `updateInternalDependencies: false`

1. **@yjp/components 发布新版本:**

   ```bash
   pnpm changeset
   # 选择 @yjp/components, patch
   pnpm version-packages
   # @yjp/components: 0.1.0 → 0.1.1
   # @yjp/storybook: 不变 (0.1.0)
   ```

2. **如果想发布 storybook,需要手动创建 changeset:**
   ```bash
   pnpm changeset
   # 选择 @yjp/storybook, patch
   pnpm version-packages
   # @yjp/storybook: 0.1.0 → 0.1.1
   ```

## 版本发布工作流

### 完整流程

```bash
# 1. 开发完成后,创建 changeset
pnpm changeset
# 选择要发布的包和版本类型(major/minor/patch)

# 2. 更新版本号
pnpm version-packages
# 会自动更新 package.json 和 CHANGELOG.md

# 3. 提交更改
git add .
git commit -m "chore: release"

# 4. 发布到 npm
pnpm release
```

### Changeset 类型说明

- **major**: 破坏性更新 (1.0.0 → 2.0.0)
- **minor**: 新功能 (1.0.0 → 1.1.0)
- **patch**: Bug 修复 (1.0.0 → 1.0.1)

## 推荐配置

对于组件库项目,推荐使用 **`"updateInternalDependencies": "patch"`**:

✅ 优点:

- 自动化程度高,减少手动操作
- 确保依赖包始终使用最新版本
- 适合快速迭代的组件库

⚠️ 注意:

- 会产生较多的版本号
- 需要确保 B 包的更新不会破坏 A 包

## 修改配置

编辑 `.changeset/config.json`:

```json
{
  "updateInternalDependencies": "patch" // 改为 "minor" 或 false
}
```

修改后立即生效,下次运行 `pnpm version-packages` 时会使用新策略。
