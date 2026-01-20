// 槽位管理器

import { SLOT_MAX, SLOT_WIDTH, SLOT_HEIGHT, SLOT_SPACING, GAME_WIDTH, COLORS, ANIMATION_DURATION, LAYOUT } from '../utils/constants.js';

export default class SlotManager {
  constructor(scene, maxSlots = SLOT_MAX) {
    this.scene = scene;
    this.maxSlots = maxSlots;
    this.slots = [];
    this.slotPositions = [];
    this.slotBgs = [];

    this.createSlotUI();
  }

  /**
   * 创建槽位UI
   */
  createSlotUI() {
    // 使用新的布局常量定位槽位到底部
    const slotY = LAYOUT.SLOT_AREA_TOP + LAYOUT.SLOT_AREA_HEIGHT / 2;

    // 计算槽位起始X坐标（居中）
    const totalWidth = this.maxSlots * SLOT_WIDTH + (this.maxSlots - 1) * SLOT_SPACING;
    const startX = (GAME_WIDTH - totalWidth) / 2 + SLOT_WIDTH / 2;

    // 创建槽位背景
    for (let i = 0; i < this.maxSlots; i++) {
      const x = startX + i * (SLOT_WIDTH + SLOT_SPACING);
      const y = slotY;

      // 保存槽位位置
      this.slotPositions.push({ x, y });

      // 创建槽位背景
      const slotBg = this.scene.add.rectangle(x, y, SLOT_WIDTH, SLOT_HEIGHT, COLORS.SLOT_BG);
      slotBg.setStrokeStyle(2, COLORS.SLOT_BORDER);
      slotBg.setDepth(500);
      this.slotBgs.push(slotBg);
    }

    // 创建槽位区域底部背景
    const bgWidth = totalWidth + 30;
    const bgHeight = SLOT_HEIGHT + 20;
    const bgX = GAME_WIDTH / 2;
    const bgY = slotY;

    this.slotAreaBg = this.scene.add.rectangle(bgX, bgY, bgWidth, bgHeight, 0x333333, 0.8);
    this.slotAreaBg.setDepth(499);
  }

  /**
   * 添加卡牌到槽位
   */
  addCard(card) {
    if (this.slots.length >= this.maxSlots) {
      return { success: false, reason: 'SLOT_FULL' };
    }

    // 找到插入位置（相同类型的卡牌放在一起）
    let insertIndex = this.slots.length;
    for (let i = 0; i < this.slots.length; i++) {
      if (this.slots[i].type === card.type) {
        for (let j = i; j < this.slots.length; j++) {
          if (this.slots[j].type !== card.type) {
            insertIndex = j;
            break;
          }
          insertIndex = j + 1;
        }
        break;
      }
    }

    this.slots.splice(insertIndex, 0, card);
    this.rearrangeSlots();

    const matchResult = this.checkMatch(card.type);
    if (matchResult.matched) {
      return { success: true, action: 'ELIMINATE', cards: matchResult.cards };
    }

    return { success: true, action: 'ADD' };
  }

  /**
   * 检查是否有三张相同类型的卡牌
   */
  checkMatch(type) {
    const sameTypeCards = this.slots.filter(c => c.type === type);
    if (sameTypeCards.length >= 3) {
      return { matched: true, cards: sameTypeCards.slice(0, 3) };
    }
    return { matched: false };
  }

  /**
   * 移除卡牌（三消后）
   */
  removeCards(cards) {
    cards.forEach(card => {
      const index = this.slots.indexOf(card);
      if (index > -1) {
        this.slots.splice(index, 1);
      }
    });
    this.rearrangeSlots();
  }

  /**
   * 重新排列槽位中的卡牌
   */
  rearrangeSlots() {
    this.slots.forEach((card, index) => {
      const targetPos = this.slotPositions[index];
      card.moveTo(targetPos.x, targetPos.y);
      card.setDepth(501 + index);
    });
  }

  /**
   * 获取新卡牌应该移动到的位置
   */
  getNextSlotPosition() {
    if (this.slots.length >= this.maxSlots) {
      return null;
    }
    return this.slotPositions[this.slots.length];
  }

  isFull() {
    return this.slots.length >= this.maxSlots;
  }

  isEmpty() {
    return this.slots.length === 0;
  }

  getCount() {
    return this.slots.length;
  }

  clear() {
    this.slots = [];
  }

  destroy() {
    this.slotBgs.forEach(bg => bg.destroy());
    if (this.slotAreaBg) this.slotAreaBg.destroy();
  }
}
