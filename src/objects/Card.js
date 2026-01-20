// 卡牌游戏对象

import { CARD_WIDTH, CARD_HEIGHT, COLORS, ANIMATION_DURATION } from '../utils/constants.js';

export default class Card extends Phaser.GameObjects.Container {
  constructor(scene, cardData) {
    super(scene, cardData.position.x, cardData.position.y);

    this.scene = scene;
    this.cardData = cardData;
    this.id = cardData.id;
    this.type = cardData.type;
    this.emoji = cardData.emoji;
    this.layer = cardData.layer;
    this.isClickable = cardData.isClickable;

    // 保存缩放比例
    this.cardScale = cardData.scale || 1;

    // 计算缩放后的尺寸
    this.scaledWidth = CARD_WIDTH * this.cardScale;
    this.scaledHeight = CARD_HEIGHT * this.cardScale;

    // 创建卡牌视觉元素
    this.createVisuals();

    // 设置交互区域（使用缩放后的尺寸）
    this.setSize(this.scaledWidth, this.scaledHeight);
    this.setInteractive({ useHandCursor: true });

    // 设置深度（层级）
    this.setDepth(this.layer * 100 + cardData.gridY * 10 + cardData.gridX);

    // 添加到场景
    scene.add.existing(this);

    // 点击事件
    this.on('pointerdown', this.onClick, this);
    this.on('pointerover', this.onHover, this);
    this.on('pointerout', this.onHoverOut, this);
  }

  createVisuals() {
    const width = this.scaledWidth;
    const height = this.scaledHeight;
    const shadowOffset = 3 * this.cardScale;

    // 卡牌阴影
    this.shadow = this.scene.add.rectangle(shadowOffset, shadowOffset, width, height, COLORS.CARD_SHADOW, 0.3);
    this.shadow.setOrigin(0.5);
    this.add(this.shadow);

    // 卡牌背景
    this.background = this.scene.add.rectangle(0, 0, width, height, COLORS.CARD_BG);
    this.background.setOrigin(0.5);
    this.background.setStrokeStyle(Math.max(1, 2 * this.cardScale), COLORS.CARD_BORDER);
    this.add(this.background);

    // Emoji内容（字体大小随缩放调整）
    const fontSize = Math.floor(48 * this.cardScale);
    this.content = this.scene.add.text(0, 0, this.emoji, {
      fontSize: `${fontSize}px`,
      fontFamily: 'Arial'
    });
    this.content.setOrigin(0.5);
    this.add(this.content);

    // 遮罩层（不可点击时显示）
    this.overlay = this.scene.add.rectangle(0, 0, width, height, 0x000000, 0.3);
    this.overlay.setOrigin(0.5);
    this.overlay.setVisible(!this.isClickable);
    this.add(this.overlay);

    // 调试信息（显示通关顺序）
    const debugFontSize = Math.floor(12 * this.cardScale);
    this.debugText = this.scene.add.text(-width / 2 + 5, -height / 2 + 5, '', {
      fontSize: `${debugFontSize}px`,
      color: '#ff0000',
      fontFamily: 'Arial'
    });
    this.debugText.setVisible(false);
    this.add(this.debugText);
  }

  onClick() {
    if (!this.isClickable || this.cardData.removed) return;

    // 触发场景的卡牌点击事件
    this.scene.events.emit('cardClicked', this);
  }

  onHover() {
    if (!this.isClickable || this.cardData.removed) return;

    // 轻微放大效果
    this.scene.tweens.add({
      targets: this,
      scaleX: 1.05,
      scaleY: 1.05,
      duration: 100
    });
  }

  onHoverOut() {
    // 恢复原始大小
    this.scene.tweens.add({
      targets: this,
      scaleX: 1,
      scaleY: 1,
      duration: 100
    });
  }

  /**
   * 更新可点击状态
   */
  updateClickable(isClickable) {
    this.isClickable = isClickable;
    this.cardData.isClickable = isClickable;
    this.overlay.setVisible(!isClickable);

    if (isClickable) {
      this.setInteractive({ useHandCursor: true });
    } else {
      this.disableInteractive();
      this.setInteractive({ useHandCursor: false });
    }
  }

  /**
   * 飞入槽位动画
   */
  flyToSlot(targetX, targetY, callback) {
    this.setDepth(1000); // 飞行时置顶

    // 槽位中的卡牌稍微缩小
    const slotScale = 0.75;

    this.scene.tweens.add({
      targets: this,
      x: targetX,
      y: targetY,
      scaleX: slotScale,
      scaleY: slotScale,
      duration: ANIMATION_DURATION.CARD_TO_SLOT,
      ease: 'Quad.easeOut',
      onComplete: () => {
        if (callback) callback();
      }
    });
  }

  /**
   * 消除动画
   */
  eliminate(callback) {
    this.scene.tweens.add({
      targets: this,
      alpha: 0,
      scaleX: 0,
      scaleY: 0,
      duration: ANIMATION_DURATION.ELIMINATE,
      ease: 'Back.easeIn',
      onComplete: () => {
        this.destroy();
        if (callback) callback();
      }
    });
  }

  /**
   * 移动到新位置（槽位重排）
   */
  moveTo(targetX, targetY, callback) {
    this.scene.tweens.add({
      targets: this,
      x: targetX,
      y: targetY,
      duration: ANIMATION_DURATION.SLOT_REARRANGE,
      ease: 'Quad.easeOut',
      onComplete: () => {
        if (callback) callback();
      }
    });
  }

  /**
   * 显示调试信息
   */
  showDebug(show) {
    if (show) {
      this.debugText.setText(this.cardData.solutionOrder.toString());
    }
    this.debugText.setVisible(show);
  }

  /**
   * 标记为已移除
   */
  markRemoved() {
    this.cardData.removed = true;
    this.disableInteractive();
  }
}
