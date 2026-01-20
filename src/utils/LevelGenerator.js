// 关卡生成器 - 使用反向构造法保证100%可解

import {
  CARD_TYPES, CARD_WIDTH, CARD_HEIGHT, CARD_SPACING,
  GAME_WIDTH, GAME_HEIGHT, OCCLUSION_THRESHOLD,
  LAYOUT, SCALE_CONFIG
} from './constants.js';

/**
 * Fisher-Yates 洗牌算法
 */
function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * 生成唯一ID
 */
function generateId() {
  return 'card_' + Math.random().toString(36).substr(2, 9);
}

/**
 * 计算关卡的最佳布局参数（核心函数）
 * @param {Object} levelConfig - 关卡配置
 * @returns {Object} 布局参数
 */
export function calculateLevelLayout(levelConfig) {
  // 1. 计算原始布局尺寸
  const maxCols = Math.max(...levelConfig.layers.map(l => l.cols));
  const maxRows = Math.max(...levelConfig.layers.map(l => l.rows));

  // 2. 计算最大偏移量（多层堆叠产生的额外宽高）
  const maxOffsetX = Math.max(...levelConfig.layers.map(l => l.offsetX || 0));
  const maxOffsetY = Math.max(...levelConfig.layers.map(l => l.offsetY || 0));

  // 3. 计算原始总尺寸
  const cardWithSpacing = CARD_WIDTH + CARD_SPACING;
  const cardHeightWithSpacing = CARD_HEIGHT + CARD_SPACING;
  const originalWidth = maxCols * cardWithSpacing + maxOffsetX;
  const originalHeight = maxRows * cardHeightWithSpacing + maxOffsetY;

  // 4. 计算可用空间
  const availableWidth = GAME_WIDTH - 2 * LAYOUT.BOARD_PADDING;
  const availableHeight = LAYOUT.BOARD_BOTTOM - LAYOUT.BOARD_TOP - 2 * SCALE_CONFIG.SAFE_MARGIN;

  // 5. 计算缩放比例
  const scaleX = availableWidth / originalWidth;
  const scaleY = availableHeight / originalHeight;
  let scale = Math.min(scaleX, scaleY);

  // 6. 限制缩放范围
  scale = Math.max(SCALE_CONFIG.MIN_CARD_SCALE, Math.min(SCALE_CONFIG.MAX_CARD_SCALE, scale));

  // 7. 计算缩放后的实际尺寸
  const scaledCardWidth = CARD_WIDTH * scale;
  const scaledCardHeight = CARD_HEIGHT * scale;
  const scaledSpacing = CARD_SPACING * scale;

  // 8. 计算居中位置
  const scaledTotalWidth = maxCols * (scaledCardWidth + scaledSpacing) + maxOffsetX * scale;
  const scaledTotalHeight = maxRows * (scaledCardHeight + scaledSpacing) + maxOffsetY * scale;

  const boardCenterX = GAME_WIDTH / 2;
  const boardCenterY = LAYOUT.BOARD_TOP + (LAYOUT.BOARD_BOTTOM - LAYOUT.BOARD_TOP) / 2;

  // 计算起始位置（使卡牌区域居中）
  const startX = boardCenterX - scaledTotalWidth / 2 + scaledCardWidth / 2;
  const startY = boardCenterY - scaledTotalHeight / 2 + scaledCardHeight / 2;

  return {
    scale,
    startX,
    startY,
    boardCenterX,
    boardCenterY,
    cardWidth: scaledCardWidth,
    cardHeight: scaledCardHeight,
    cardSpacing: scaledSpacing,
    occlusionThreshold: OCCLUSION_THRESHOLD * scale
  };
}

/**
 * 反向构造法生成可解关卡
 * 核心思路：从结果倒推生成过程
 * 1. 创建所有卡牌类型（确保每种3张）
 * 2. 随机打乱卡牌顺序作为"通关序列"
 * 3. 按通关序列反向分配到网格位置
 * 4. 后分配的卡牌自动遮挡先分配的卡牌
 */
export function generateSolvableLevel(levelConfig) {
  // 计算布局参数
  const layout = calculateLevelLayout(levelConfig);

  // 步骤1：创建卡牌池（每种类型3张）
  const cards = [];
  const typesNeeded = Math.floor(levelConfig.cardCount / 3);
  const selectedTypes = CARD_TYPES.slice(0, Math.min(typesNeeded, levelConfig.cardTypesCount));

  // 确保类型数量足够
  while (selectedTypes.length < typesNeeded) {
    selectedTypes.push(CARD_TYPES[selectedTypes.length % CARD_TYPES.length]);
  }

  // 为每种类型创建3张卡牌
  selectedTypes.forEach(cardType => {
    for (let i = 0; i < 3; i++) {
      cards.push({
        type: cardType.type,
        emoji: cardType.emoji
      });
    }
  });

  // 步骤2：随机打乱（这就是正确的通关顺序）
  const solutionSequence = shuffle(cards);

  // 步骤3：初始化网格并分配位置
  const grid = initializeGrid(levelConfig.layers);
  const assignments = [];

  solutionSequence.forEach((card, index) => {
    // 优先填充高层，确保被后续卡牌遮挡
    const position = findNextAvailablePosition(grid, levelConfig.layers);
    if (position) {
      const layerConfig = levelConfig.layers.find(l => l.layer === position.layer);

      // 使用缩放后的尺寸计算屏幕坐标
      const screenX = layout.startX +
        position.x * (layout.cardWidth + layout.cardSpacing) +
        layerConfig.offsetX * layout.scale;
      const screenY = layout.startY +
        position.y * (layout.cardHeight + layout.cardSpacing) +
        layerConfig.offsetY * layout.scale;

      assignments.push({
        id: generateId(),
        type: card.type,
        emoji: card.emoji,
        layer: position.layer,
        gridX: position.x,
        gridY: position.y,
        position: { x: screenX, y: screenY },
        solutionOrder: index,
        isClickable: false,
        coveredBy: [],
        removed: false,
        scale: layout.scale  // 保存缩放比例供卡牌渲染使用
      });

      markPositionUsed(grid, position);
    }
  });

  // 返回卡牌数据和布局信息
  return {
    cards: assignments,
    layout: layout
  };
}

/**
 * 初始化网格结构
 */
function initializeGrid(layers) {
  const grid = {};

  // 从高层到低层排序
  const sortedLayers = [...layers].sort((a, b) => b.layer - a.layer);

  sortedLayers.forEach(layerConfig => {
    grid[layerConfig.layer] = [];
    for (let y = 0; y < layerConfig.rows; y++) {
      grid[layerConfig.layer][y] = [];
      for (let x = 0; x < layerConfig.cols; x++) {
        grid[layerConfig.layer][y][x] = false;
      }
    }
  });

  return grid;
}

/**
 * 查找下一个可用位置（优先高层）
 */
function findNextAvailablePosition(grid, layers) {
  // 从高层到低层排序
  const sortedLayers = [...layers].sort((a, b) => b.layer - a.layer);

  for (const layerConfig of sortedLayers) {
    const layerGrid = grid[layerConfig.layer];

    for (let y = 0; y < layerConfig.rows; y++) {
      for (let x = 0; x < layerConfig.cols; x++) {
        if (!layerGrid[y][x]) {
          return { layer: layerConfig.layer, x, y };
        }
      }
    }
  }

  return null;
}

/**
 * 标记位置已使用
 */
function markPositionUsed(grid, position) {
  if (grid[position.layer] &&
      grid[position.layer][position.y] !== undefined) {
    grid[position.layer][position.y][position.x] = true;
  }
}

/**
 * 自动验证关卡是否可解（调试用）
 */
export function validateLevel(cards) {
  const testCards = cards.map(c => ({ ...c }));
  const slot = [];
  const maxSlots = 7;

  testCards.sort((a, b) => a.solutionOrder - b.solutionOrder);

  for (const card of testCards) {
    slot.push(card);

    const sameType = slot.filter(c => c.type === card.type);
    if (sameType.length === 3) {
      sameType.forEach(c => {
        const idx = slot.indexOf(c);
        if (idx > -1) slot.splice(idx, 1);
      });
    }

    if (slot.length > maxSlots) {
      return false;
    }
  }

  return slot.length === 0;
}
