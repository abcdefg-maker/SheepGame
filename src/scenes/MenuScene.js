// 主菜单场景

import { GAME_WIDTH, GAME_HEIGHT, COLORS } from '../utils/constants.js';
import { LEVELS } from '../config/levels.js';

export default class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }

  create() {
    // 背景
    this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x2d3436);

    // 游戏标题
    this.add.text(GAME_WIDTH / 2, 60, '🐑 羊了个羊 🐑', {
      fontSize: '42px',
      color: '#ffffff',
      fontFamily: 'Arial',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // 副标题
    this.add.text(GAME_WIDTH / 2, 115, '三消益智游戏 · 20关挑战', {
      fontSize: '18px',
      color: '#aaaaaa',
      fontFamily: 'Arial'
    }).setOrigin(0.5);

    // 创建关卡网格按钮
    this.createLevelGrid();

    // 底部说明（竖屏分两行显示）
    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT - 60, '玩法：点击未被遮挡的卡牌，凑齐三张相同的即可消除', {
      fontSize: '14px',
      color: '#666666',
      fontFamily: 'Arial'
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT - 35, '按 D 键显示调试信息', {
      fontSize: '12px',
      color: '#555555',
      fontFamily: 'Arial'
    }).setOrigin(0.5);
  }

  createLevelGrid() {
    const cols = 4;  // 竖屏：4列
    const rows = 5;  // 竖屏：5行
    const buttonWidth = 160;
    const buttonHeight = 180;
    const spacingX = 12;
    const spacingY = 12;

    const totalWidth = cols * buttonWidth + (cols - 1) * spacingX;
    const totalHeight = rows * buttonHeight + (rows - 1) * spacingY;
    const startX = (GAME_WIDTH - totalWidth) / 2 + buttonWidth / 2;
    const startY = 170;

    LEVELS.forEach((level, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      const x = startX + col * (buttonWidth + spacingX);
      const y = startY + row * (buttonHeight + spacingY);
      this.createLevelButton(level, x, y, buttonWidth, buttonHeight);
    });
  }

  createLevelButton(level, x, y, width, height) {
    // 按钮容器
    const container = this.add.container(x, y);

    // 按钮背景
    const button = this.add.rectangle(0, 0, width, height, this.getDifficultyColor(level.difficulty));
    button.setStrokeStyle(2, 0xffffff);
    button.setInteractive({ useHandCursor: true });
    container.add(button);

    // 关卡编号
    const levelNum = this.add.text(-width/2 + 10, -height/2 + 8, `${level.id}`, {
      fontSize: '14px',
      color: '#ffffff',
      fontFamily: 'Arial',
      fontStyle: 'bold'
    });
    container.add(levelNum);

    // 难度标签
    const diffLabel = this.getDifficultyLabel(level.difficulty);
    const diffText = this.add.text(width/2 - 10, -height/2 + 8, diffLabel, {
      fontSize: '12px',
      color: '#ffffff',
      fontFamily: 'Arial'
    }).setOrigin(1, 0);
    container.add(diffText);

    // 关卡名称
    const nameText = this.add.text(0, -15, level.name, {
      fontSize: '20px',
      color: '#ffffff',
      fontFamily: 'Arial',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    container.add(nameText);

    // 卡牌数量
    const cardText = this.add.text(0, 15, `${level.cardCount} 张`, {
      fontSize: '16px',
      color: '#eeeeee',
      fontFamily: 'Arial'
    }).setOrigin(0.5);
    container.add(cardText);

    // 层数信息
    const layerText = this.add.text(0, 38, `${level.layers.length} 层`, {
      fontSize: '14px',
      color: '#cccccc',
      fontFamily: 'Arial'
    }).setOrigin(0.5);
    container.add(layerText);

    // 交互效果
    button.on('pointerover', () => {
      container.setScale(1.05);
      button.setFillStyle(this.getDifficultyColor(level.difficulty, true));
    });

    button.on('pointerout', () => {
      container.setScale(1);
      button.setFillStyle(this.getDifficultyColor(level.difficulty));
    });

    button.on('pointerdown', () => {
      this.startLevel(level.id);
    });
  }

  getDifficultyColor(difficulty, hover = false) {
    const colors = {
      easy: hover ? 0x66BB6A : 0x4CAF50,
      medium: hover ? 0x42A5F5 : 0x2196F3,
      hard: hover ? 0xEF5350 : 0xf44336,
      expert: hover ? 0xBA68C8 : 0x9C27B0,
      master: hover ? 0xFFD54F : 0xFFC107
    };
    return colors[difficulty] || colors.easy;
  }

  getDifficultyLabel(difficulty) {
    const labels = {
      easy: '简单',
      medium: '中等',
      hard: '困难',
      expert: '专家',
      master: '大师'
    };
    return labels[difficulty] || '未知';
  }

  startLevel(levelId) {
    this.scene.start('GameScene', { levelId });
  }
}
