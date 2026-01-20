// 游戏核心场景

import { GAME_WIDTH, GAME_HEIGHT, COLORS, LAYOUT } from '../utils/constants.js';
import { getLevelConfig } from '../config/levels.js';
import { generateSolvableLevel } from '../utils/LevelGenerator.js';
import { calculateOcclusion, updateOcclusionAfterRemoval } from '../utils/OcclusionDetector.js';
import Card from '../objects/Card.js';
import SlotManager from '../objects/SlotManager.js';

export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  init(data) {
    this.levelId = data.levelId || 1;
    this.debugMode = false;
    this.clickCount = 0;
    this.startTime = 0;
  }

  create() {
    // 1. 加载关卡配置
    this.levelConfig = getLevelConfig(this.levelId);

    // 2. 生成可解卡牌布局（需要在UI之前，因为UI需要显示卡牌数量）
    const levelResult = generateSolvableLevel(this.levelConfig);
    this.cardsData = levelResult.cards;
    this.levelLayout = levelResult.layout;

    // 3. 计算遮挡关系（使用动态阈值）
    calculateOcclusion(this.cardsData, this.levelLayout.occlusionThreshold);

    // 4. 创建UI
    this.createUI();

    // 5. 创建卡牌精灵
    this.createCardSprites();

    // 6. 初始化槽位管理器
    this.slotManager = new SlotManager(this, this.levelConfig.slotCount);

    // 7. 绑定事件
    this.setupEvents();

    // 8. 记录开始时间
    this.startTime = Date.now();
  }

  createUI() {
    // 背景
    this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x2d3436);

    // 顶部信息栏
    const headerY = LAYOUT.HEADER_HEIGHT / 2;
    this.add.rectangle(GAME_WIDTH / 2, headerY, GAME_WIDTH, LAYOUT.HEADER_HEIGHT, 0x1a1a2e);

    // 关卡名称（左侧）
    this.add.text(15, headerY, `${this.levelConfig.id}: ${this.levelConfig.name}`, {
      fontSize: '20px',
      color: '#ffffff',
      fontFamily: 'Arial'
    }).setOrigin(0, 0.5);

    // 卡牌计数（中间）
    this.cardCountText = this.add.text(GAME_WIDTH / 2, headerY, '', {
      fontSize: '18px',
      color: '#ffffff',
      fontFamily: 'Arial'
    }).setOrigin(0.5, 0.5);

    // 返回按钮（右侧）
    const backBtn = this.add.text(GAME_WIDTH - 15, headerY, '返回', {
      fontSize: '18px',
      color: '#ffffff',
      fontFamily: 'Arial',
      backgroundColor: '#666666',
      padding: { x: 12, y: 6 }
    }).setOrigin(1, 0.5);
    backBtn.setInteractive({ useHandCursor: true });
    backBtn.on('pointerdown', () => this.scene.start('MenuScene'));
    backBtn.on('pointerover', () => backBtn.setStyle({ backgroundColor: '#888888' }));
    backBtn.on('pointerout', () => backBtn.setStyle({ backgroundColor: '#666666' }));

    // 更新卡牌计数
    this.updateCardCount();
  }

  createCardSprites() {
    this.cards = [];

    this.cardsData.forEach(cardData => {
      const card = new Card(this, cardData);
      this.cards.push(card);
    });

    // 初始更新卡牌可点击状态
    this.updateCardsClickable();
  }

  setupEvents() {
    // 监听卡牌点击事件
    this.events.on('cardClicked', this.onCardClick, this);

    // 键盘事件（调试模式）
    this.input.keyboard.on('keydown-D', () => {
      this.debugMode = !this.debugMode;
      this.cards.forEach(card => {
        if (!card.cardData.removed) {
          card.showDebug(this.debugMode);
        }
      });
    });

    // R键重新开始
    this.input.keyboard.on('keydown-R', () => {
      this.scene.restart({ levelId: this.levelId });
    });
  }

  onCardClick(card) {
    if (!card.isClickable || card.cardData.removed) return;

    this.clickCount++;

    // 1. 卡牌标记为已移除
    card.markRemoved();

    // 2. 获取槽位目标位置
    const slotPos = this.slotManager.getNextSlotPosition();
    if (!slotPos) {
      // 槽位已满，游戏失败
      this.gameOver(false);
      return;
    }

    // 3. 卡牌飞入槽位
    card.flyToSlot(slotPos.x, slotPos.y, () => {
      // 4. 添加到槽位管理器
      const result = this.slotManager.addCard(card);

      if (result.action === 'ELIMINATE') {
        // 5. 三消动画
        this.playEliminateAnimation(result.cards, () => {
          // 检查胜利
          this.checkWinCondition();
        });
      } else {
        // 检查是否槽位满且没有消除
        if (this.slotManager.isFull()) {
          this.gameOver(false);
          return;
        }
      }
    });

    // 6. 更新遮挡关系（使用动态阈值）
    updateOcclusionAfterRemoval(this.cardsData, card.id, this.levelLayout.occlusionThreshold);

    // 7. 更新其他卡牌的可点击状态
    this.updateCardsClickable();

    // 8. 更新卡牌计数
    this.updateCardCount();
  }

  playEliminateAnimation(cards, callback) {
    let completed = 0;

    cards.forEach(card => {
      card.eliminate(() => {
        completed++;
        if (completed === cards.length) {
          this.slotManager.removeCards(cards);
          if (callback) callback();
        }
      });
    });
  }

  updateCardsClickable() {
    this.cards.forEach(card => {
      if (!card.cardData.removed) {
        const cardData = this.cardsData.find(c => c.id === card.id);
        if (cardData) {
          card.updateClickable(cardData.isClickable);
        }
      }
    });
  }

  updateCardCount() {
    const remaining = this.cardsData.filter(c => !c.removed).length;
    this.cardCountText.setText(`剩余: ${remaining} / ${this.levelConfig.cardCount}`);
  }

  checkWinCondition() {
    const remaining = this.cardsData.filter(c => !c.removed).length;
    if (remaining === 0 && this.slotManager.isEmpty()) {
      this.gameOver(true);
    }
  }

  gameOver(isWin) {
    const endTime = Date.now();
    const timePlayed = Math.floor((endTime - this.startTime) / 1000);

    this.scene.start('ResultScene', {
      levelId: this.levelId,
      isWin,
      timePlayed,
      clickCount: this.clickCount
    });
  }
}
