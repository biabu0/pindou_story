# 拼豆物语 - 技术规范

## 技术栈

| 项目 | 选型 | 版本 |
|------|------|------|
| 游戏框架 | Phaser.js | 3.60.0 |
| 引入方式 | CDN | `<script>` 标签 |
| 开发语言 | JavaScript | ES6 (无 TypeScript) |
| 构建工具 | 无 | 纯静态文件 |
| 数据存储 | localStorage | 浏览器原生 |
| 目标平台 | 抖音小游戏 / 浏览器 | - |

## 项目结构

```
PinDou/
├── index.html              # 入口，加载Phaser CDN + 所有JS
├── css/style.css           # body样式（全屏无滚动）
├── js/
│   ├── main.js             # Phaser配置 + GameState + 场景注册
│   ├── scenes/             # 5个场景（Boot/Menu/Order/Craft/Score）
│   ├── data/               # 数据定义（颜色/图案/订单）
│   ├── objects/            # 游戏组件（BeadGrid/ColorPalette/DialogBubble）
│   └── utils/              # 工具（storage/scoring）
└── docs/                   # 项目文档
```

## 场景架构

```
BootScene → MenuScene → OrderScene → CraftScene → ScoreScene
                ↑                                      |
                |______________________________________|
```

场景间通过 `scene.start(key, data)` 传递数据。

## GameState 数据结构

```javascript
GameState = {
  gold: 200,                          // 金币
  ownedColors: ['red','orange',...],  // 已解锁颜色ID列表
  completedOrderIds: [],              // 今日已完成订单ID
  dailySeed: 42,                      // 每日随机种子
  lastPlayedDate: '2026-06-04',       // 上次游玩日期
  stats: {
    totalCompleted: 0,                // 总完成订单数
    totalEarned: 0,                   // 总金币收入
    bestAccuracy: 0                   // 最高准确率
  }
}
```

## 核心类接口

### BeadGrid(scene, x, y, config)
- `config.rows` / `config.cols` - 网格行列数
- `config.cellSize` - 格子像素大小
- `config.patternGrid` - 参考图案（2D数组）
- `placeBead(row, col, colorId)` - 放置豆子
- `removeBead(row, col)` - 移除豆子
- `undo()` - 撤回上一步
- `clearAll()` - 清空全部
- `checkMissing()` - 查漏闪烁
- `compare()` - 与图案比对，返回准确率等
- `getPlayerGrid()` - 获取玩家当前网格数据

### ColorPalette(scene, x, y, config)
- `config.colors` - 可用颜色列表
- `config.selectedColor` - 当前选中颜色
- `onColorSelected(callback)` - 颜色选择回调

## 存档系统

- **存储键**：`pindou_save`
- **格式**：JSON 序列化 GameState
- **触发时机**：金币变化、订单完成、颜色购买、场景切换
- **加载时机**：游戏启动时（BootScene）
- **日更检测**：比较 `lastPlayedDate` 与当天日期

## 编码规范

### 变量命名
- 文件名：PascalCase（BeadGrid.js）/ camelCase（colors.js）
- 类名：PascalCase（BeadGrid、ColorPalette）
- 函数/变量：camelCase（placeBead、playerGrid）
- 常量：UPPER_SNAKE_CASE（MAX_COLORS）

### 文件组织
- 每个文件只做一件事
- 数据文件纯数据，不含逻辑
- 对象类可实例化，不含场景依赖

### 注释原则
- 不写解释"做了什么"的注释
- 只在设计决策不明显时写"为什么"注释
