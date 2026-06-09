# CLAUDE.md - 拼豆物语项目指引

## 项目简介
这是一个抖音小游戏项目"**拼豆物语**"（PinDou Story）。玩家经营拼豆工坊，按动物顾客的订单在网格上放置彩色拼豆完成作品。HTML5 游戏，使用 Phaser 3.60，纯静态文件，零构建工具。

## 标准文档路径

在开始任何开发工作前，先阅读对应的标准文档：

| 文档 | 路径 | 何时查看 |
|------|------|---------|
| 项目需求 | [docs/requirements.md](docs/requirements.md) | 不清楚功能预期时 |
| 技术规范 | [docs/tech-specs.md](docs/tech-specs.md) | 不确定技术选型/架构/编码规范时 |
| 设计规范 | [docs/design-specs.md](docs/design-specs.md) | 涉及UI/颜色/布局/视觉时 |
| 实施步骤 | [docs/implementation-steps.md](docs/implementation-steps.md) | 需要知道当前第几步、下一步做什么 |

## 开发日志

每天开始工作时，先查看 [devlog/](devlog/) 中最新日期的日志，了解当前进度和昨日待办。
每天结束工作时，更新或创建当日日志文件 `devlog/YYYY-MM-DD.md`，记录：
- 今日完成事项
- 遇到的问题和解决方案
- 明日待办
- 当前各步骤完成状态

## 工作方式

### 核心原则
1. **每次只做一个步骤**，验证通过后再进入下一步
2. **每步验证不通过不继续**，回退修复直到验证通过
3. **不一口气写全部代码**，分步推进确保每步稳定
4. **优先使用 `Edit` 工具修改文件**，而非重写整个文件
5. **创建新文件前确认父目录已存在**

### 开发流程
1. 查看 `docs/implementation-steps.md` 确认当前步骤
2. 阅读该步骤的"目标"和"验证标准"
3. 逐个创建/修改文件
4. 对照验证标准逐项检查
5. 验证通过后更新 devlog

### 技术要点
- 设计分辨率 750×1334，`Phaser.Scale.FIT` 自适应
- 所有纹理在 BootScene 中用 `graphics.generateTexture()` 代码生成
- 场景间用 `scene.start(key, data)` 传数据
- localStorage 键名 `pindou_save`，JSON 格式
- 不需要 Node.js/npm/webpack，浏览器直接打开 index.html 测试

### 文件命名
- 场景文件：`PascalCase.js`（如 `BootScene.js`）
- 数据/工具：`lowercase.js`（如 `colors.js`）
- 组件类：`PascalCase.js`（如 `BeadGrid.js`）

### 编码约束
- 不要引入外部依赖（Phaser CDN除外）
- 不要使用 TypeScript、React、Vue 等框架
- 不要引入构建工具（webpack/vite/rollup）
- 不要写解释性注释，只在设计决策不明显时写"为什么"
- 新功能只增加代码，不删除已有稳定功能
