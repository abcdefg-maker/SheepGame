# 羊了个羊 (Sheep Game)

一款基于 Phaser 3 开发的三消益智游戏，灵感来源于经典的「羊了个羊」。

![Game Preview](https://img.shields.io/badge/Game-Phaser%203-blue) ![License](https://img.shields.io/badge/License-MIT-green)

## 游戏特色

- **20个精心设计的关卡** - 从新手村到羊神终章，难度层层递进
- **100%可解算法** - 采用反向构造法生成关卡，保证每关都有解
- **动态缩放系统** - 自动适配各种屏幕尺寸，完美支持手机竖屏
- **流畅的动画效果** - 卡牌飞入、三消特效、悬停反馈

## 游戏玩法

1. 点击**未被遮挡**的卡牌，将其收入底部槽位
2. 当槽位中有**3张相同**的卡牌时，自动消除
3. 消除所有卡牌即为胜利
4. 槽位满7张且无法消除则游戏失败

> 按 `D` 键可显示调试信息（通关顺序）

## 技术栈

- **游戏引擎**: [Phaser 3](https://phaser.io/) (v3.70.0)
- **构建工具**: [Vite](https://vitejs.dev/) (v5.0)
- **语言**: JavaScript (ES6+)

## 快速开始

```bash
# 克隆仓库
git clone https://github.com/YOUR_USERNAME/sheep-game.git
cd sheep-game

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 项目结构

```
sheep-game/
├── src/
│   ├── main.js              # 游戏入口
│   ├── config/
│   │   └── levels.js        # 20关关卡配置
│   ├── scenes/
│   │   ├── BootScene.js     # 启动场景
│   │   ├── MenuScene.js     # 主菜单
│   │   ├── GameScene.js     # 游戏核心场景
│   │   └── ResultScene.js   # 结果展示
│   ├── objects/
│   │   ├── Card.js          # 卡牌对象
│   │   └── SlotManager.js   # 槽位管理器
│   ├── utils/
│   │   ├── constants.js     # 游戏常量
│   │   ├── LevelGenerator.js # 关卡生成器
│   │   └── OcclusionDetector.js # 遮挡检测
│   └── styles/
│       └── main.css         # 样式文件
├── index.html
├── package.json
└── vite.config.js
```

## 关卡难度

| 难度 | 关卡 | 卡牌数 | 层数 | 特点 |
|------|------|--------|------|------|
| 简单 | 1-4  | 24-54  | 2-3层 | 入门练习 |
| 中等 | 5-10 | 60-81  | 3层   | 逐步提升 |
| 困难 | 11-15| 84-108 | 4层   | 考验耐心 |
| 专家 | 16-19| 108-120| 5层   | 极限挑战 |
| 大师 | 20   | 120    | 5层   | 8×8底层 |

## 核心算法

### 反向构造法（保证可解）

```
1. 创建卡牌池（每种类型3张）
2. 随机打乱作为"通关序列"
3. 按序列反向分配到网格位置
4. 后分配的卡牌自动遮挡先分配的卡牌
```

### 动态缩放系统

```
缩放比例 = min(可用宽度/原始宽度, 可用高度/原始高度)
限制范围: 0.5 ~ 1.0
遮挡阈值 = 60 × scale
```

## 屏幕适配

- **设计分辨率**: 720 × 1280 (竖屏)
- **缩放模式**: Phaser.Scale.FIT
- **自动居中**: Phaser.Scale.CENTER_BOTH

## License

MIT License
