// 遮挡检测系统

import { OCCLUSION_THRESHOLD } from './constants.js';

/**
 * 计算两点之间的距离
 */
function calculateDistance(pos1, pos2) {
  return Math.sqrt(
    Math.pow(pos1.x - pos2.x, 2) +
    Math.pow(pos1.y - pos2.y, 2)
  );
}

/**
 * 判断一张卡牌是否被另一张遮挡
 * @param {Object} lower - 底层卡牌
 * @param {Object} upper - 上层卡牌
 * @param {number} threshold - 遮挡检测阈值
 */
function isOccluded(lower, upper, threshold) {
  // 条件1：upper必须在更高层
  if (upper.layer <= lower.layer) return false;

  // 条件2：upper未被移除
  if (upper.removed) return false;

  // 条件3：坐标距离在阈值内
  const distance = calculateDistance(lower.position, upper.position);
  return distance < threshold;
}

/**
 * 计算所有卡牌的遮挡关系
 * 每次卡牌移除后需要重新调用
 * @param {Array} cards - 卡牌数组
 * @param {number} threshold - 遮挡检测阈值（可选，默认使用常量值）
 */
export function calculateOcclusion(cards, threshold = OCCLUSION_THRESHOLD) {
  // 重置所有卡牌的遮挡状态
  cards.forEach(card => {
    card.coveredBy = [];
    card.isClickable = false;
  });

  // 获取未移除的卡牌
  const activeCards = cards.filter(c => !c.removed);

  // 遍历所有卡牌对，检测遮挡关系
  for (let i = 0; i < activeCards.length; i++) {
    const lower = activeCards[i];

    for (let j = 0; j < activeCards.length; j++) {
      if (i === j) continue;

      const upper = activeCards[j];

      if (isOccluded(lower, upper, threshold)) {
        lower.coveredBy.push(upper.id);
      }
    }
  }

  // 更新可点击状态
  activeCards.forEach(card => {
    card.isClickable = card.coveredBy.length === 0;
  });

  return cards;
}

/**
 * 移除卡牌后更新遮挡关系
 * @param {Array} cards - 卡牌数组
 * @param {string} removedCardId - 移除的卡牌ID
 * @param {number} threshold - 遮挡检测阈值（可选）
 */
export function updateOcclusionAfterRemoval(cards, removedCardId, threshold) {
  // 标记卡牌为已移除
  const removedCard = cards.find(c => c.id === removedCardId);
  if (removedCard) {
    removedCard.removed = true;
  }

  // 重新计算遮挡关系
  return calculateOcclusion(cards, threshold);
}

/**
 * 获取所有可点击的卡牌
 */
export function getClickableCards(cards) {
  return cards.filter(c => !c.removed && c.isClickable);
}

/**
 * 检查是否还有可点击的卡牌
 */
export function hasClickableCards(cards) {
  return getClickableCards(cards).length > 0;
}
