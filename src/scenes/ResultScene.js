// 结果展示场景

import { GAME_WIDTH, GAME_HEIGHT, COLORS } from '../utils/constants.js';
import { getLevelConfig, LEVELS } from '../config/levels.js';

export default class ResultScene extends Phaser.Scene {
  constructor() {
    super({ key: 'ResultScene' });
  }

  init(data) {
    this.levelId = data.levelId || 1;
    this.isWin = data.isWin || false;
    this.timePlayed = data.timePlayed || 0;
    this.clickCount = data.clickCount || 0;
  }

  create() {
    const levelConfig = getLevelConfig(this.levelId);

    // 背景
    this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x2d3436);

    // 结果标题（竖屏调整位置）
    const titleText = this.isWin ? '🎉 恭喜通关! 🎉' : '😢 游戏失败 😢';
    const titleColor = this.isWin ? '#4CAF50' : '#f44336';

    this.add.text(GAME_WIDTH / 2, 200, titleText, {
      fontSize: '48px',
      color: titleColor,
      fontFamily: 'Arial',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // 关卡信息
    this.add.text(GAME_WIDTH / 2, 280, `关卡 ${this.levelId}: ${levelConfig.name}`, {
      fontSize: '26px',
      color: '#ffffff',
      fontFamily: 'Arial'
    }).setOrigin(0.5);

    // 统计信息
    const statsY = 380;
    const lineHeight = 50;

    this.add.text(GAME_WIDTH / 2, statsY, `用时: ${this.formatTime(this.timePlayed)}`, {
      fontSize: '24px',
      color: '#cccccc',
      fontFamily: 'Arial'
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, statsY + lineHeight, `点击次数: ${this.clickCount}`, {
      fontSize: '24px',
      color: '#cccccc',
      fontFamily: 'Arial'
    }).setOrigin(0.5);

    // 鼓励文字
    const encourageY = 520;
    if (this.isWin) {
      if (this.levelId === LEVELS.length) {
        // 通关全部20关
        this.add.text(GAME_WIDTH / 2, encourageY, '🏆 恭喜你成为真正的羊神！', {
          fontSize: '22px',
          color: '#FFC107',
          fontFamily: 'Arial',
          fontStyle: 'bold'
        }).setOrigin(0.5);
        this.add.text(GAME_WIDTH / 2, encourageY + 35, '全部20关通关！', {
          fontSize: '20px',
          color: '#FFC107',
          fontFamily: 'Arial'
        }).setOrigin(0.5);
      } else {
        this.add.text(GAME_WIDTH / 2, encourageY, `太棒了! 你成功消除了所有卡牌!`, {
          fontSize: '20px',
          color: '#aaaaaa',
          fontFamily: 'Arial'
        }).setOrigin(0.5);
        this.add.text(GAME_WIDTH / 2, encourageY + 35, `(${this.levelId}/${LEVELS.length})`, {
          fontSize: '18px',
          color: '#888888',
          fontFamily: 'Arial'
        }).setOrigin(0.5);
      }
    } else {
      this.add.text(GAME_WIDTH / 2, encourageY, '别灰心，再试一次吧!', {
        fontSize: '20px',
        color: '#aaaaaa',
        fontFamily: 'Arial'
      }).setOrigin(0.5);
    }

    // 按钮（放在鼓励文字下方）
    this.createButtons();
  }

  createButtons() {
    // 竖屏：按钮垂直排列
    const startY = 650;
    const buttonSpacing = 70;

    let buttonIndex = 0;

    // 下一关按钮（仅胜利时显示，放在最上面）
    if (this.isWin && this.levelId < LEVELS.length) {
      this.createButton(
        GAME_WIDTH / 2,
        startY + buttonSpacing * buttonIndex++,
        '➡️ 下一关',
        COLORS.UI_PRIMARY,
        () => this.scene.start('GameScene', { levelId: this.levelId + 1 })
      );
    }

    // 重新开始按钮
    this.createButton(
      GAME_WIDTH / 2,
      startY + buttonSpacing * buttonIndex++,
      '🔄 重新开始',
      COLORS.UI_SECONDARY,
      () => this.scene.start('GameScene', { levelId: this.levelId })
    );

    // 返回菜单按钮
    this.createButton(
      GAME_WIDTH / 2,
      startY + buttonSpacing * buttonIndex++,
      '🏠 返回菜单',
      0x666666,
      () => this.scene.start('MenuScene')
    );
  }

  createButton(x, y, text, color, callback) {
    const button = this.add.rectangle(x, y, 200, 50, color);
    button.setStrokeStyle(2, 0xffffff);
    button.setInteractive({ useHandCursor: true });

    const buttonText = this.add.text(x, y, text, {
      fontSize: '18px',
      color: '#ffffff',
      fontFamily: 'Arial'
    }).setOrigin(0.5);

    button.on('pointerover', () => {
      button.setScale(1.1);
      buttonText.setScale(1.1);
    });

    button.on('pointerout', () => {
      button.setScale(1);
      buttonText.setScale(1);
    });

    button.on('pointerdown', callback);
  }

  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}分${secs}秒`;
  }
}
