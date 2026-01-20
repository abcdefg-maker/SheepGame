// 关卡配置
// 注意：cardCount 必须是3的倍数，且能用 ≤12 种卡牌实现（每种3/6/9/12张）

export const LEVELS = [
  // ========== 简单难度 (关卡 1-4) ==========
  {
    id: 1,
    name: "新手村",
    difficulty: "easy",
    cardCount: 24,           // 8种 × 3张
    cardTypesCount: 8,
    layers: [
      { layer: 0, rows: 4, cols: 4, offsetX: 0, offsetY: 0 },      // 16张
      { layer: 1, rows: 2, cols: 4, offsetX: 40, offsetY: 40 }     // 8张
    ],
    slotCount: 7,
    tips: "点击未被遮挡的卡牌，凑齐三张相同的即可消除"
  },

  {
    id: 2,
    name: "果园漫步",
    difficulty: "easy",
    cardCount: 36,           // 12种 × 3张
    cardTypesCount: 12,
    layers: [
      { layer: 0, rows: 4, cols: 4, offsetX: 0, offsetY: 0 },      // 16张
      { layer: 1, rows: 4, cols: 4, offsetX: 30, offsetY: 30 },    // 16张
      { layer: 2, rows: 2, cols: 2, offsetX: 60, offsetY: 60 }     // 4张
    ],
    slotCount: 7,
    tips: "三层堆叠，需要更仔细地规划点击顺序"
  },

  {
    id: 3,
    name: "水果派对",
    difficulty: "easy",
    cardCount: 48,           // 8种 × 6张
    cardTypesCount: 8,
    layers: [
      { layer: 0, rows: 5, cols: 5, offsetX: 0, offsetY: 0 },      // 25张
      { layer: 1, rows: 4, cols: 4, offsetX: 25, offsetY: 25 },    // 16张
      { layer: 2, rows: 3, cols: 3, offsetX: 50, offsetY: 50 }     // 9张
    ],
    slotCount: 7,
    tips: "卡牌数量增加，注意观察遮挡关系"
  },

  {
    id: 4,
    name: "果园初探",
    difficulty: "easy",
    cardCount: 54,           // 9种 × 6张
    cardTypesCount: 9,
    layers: [
      { layer: 0, rows: 5, cols: 5, offsetX: 0, offsetY: 0 },      // 25张
      { layer: 1, rows: 5, cols: 4, offsetX: 30, offsetY: 30 },    // 20张
      { layer: 2, rows: 3, cols: 3, offsetX: 55, offsetY: 55 }     // 9张
    ],
    slotCount: 7,
    tips: "三层结构开始变复杂，注意观察遮挡关系！"
  },

  // ========== 中等难度 (关卡 5-10) ==========
  {
    id: 5,
    name: "水果大亨",
    difficulty: "medium",
    cardCount: 60,           // 10种 × 6张
    cardTypesCount: 10,
    layers: [
      { layer: 0, rows: 5, cols: 5, offsetX: 0, offsetY: 0 },      // 25张
      { layer: 1, rows: 5, cols: 4, offsetX: 28, offsetY: 28 },    // 20张
      { layer: 2, rows: 4, cols: 4, offsetX: 52, offsetY: 52 }     // 16张
    ],
    slotCount: 7,
    tips: "卡牌种类增多，需要更好的记忆力"
  },

  {
    id: 6,
    name: "果蔬乐园",
    difficulty: "medium",
    cardCount: 66,           // 11种 × 6张
    cardTypesCount: 11,
    layers: [
      { layer: 0, rows: 6, cols: 5, offsetX: 0, offsetY: 0 },      // 30张
      { layer: 1, rows: 5, cols: 4, offsetX: 25, offsetY: 25 },    // 20张
      { layer: 2, rows: 4, cols: 4, offsetX: 50, offsetY: 50 }     // 16张
    ],
    slotCount: 7,
    tips: "底层扩大，遮挡变得更复杂"
  },

  {
    id: 7,
    name: "缤纷果篮",
    difficulty: "medium",
    cardCount: 72,           // 12种 × 6张
    cardTypesCount: 12,
    layers: [
      { layer: 0, rows: 6, cols: 6, offsetX: 0, offsetY: 0 },      // 36张
      { layer: 1, rows: 5, cols: 4, offsetX: 28, offsetY: 28 },    // 20张
      { layer: 2, rows: 4, cols: 4, offsetX: 52, offsetY: 52 }     // 16张
    ],
    slotCount: 7,
    tips: "全部12种水果登场！"
  },

  {
    id: 8,
    name: "果蔬迷宫",
    difficulty: "medium",
    cardCount: 78,           // 6种×9张 + 4种×6张 = 54+24
    cardTypesCount: 10,
    layers: [
      { layer: 0, rows: 6, cols: 6, offsetX: 0, offsetY: 0 },      // 36张
      { layer: 1, rows: 5, cols: 5, offsetX: 25, offsetY: 25 },    // 25张
      { layer: 2, rows: 4, cols: 4, offsetX: 48, offsetY: 48 }     // 16张
      // 总计77张，实际用78张
    ],
    slotCount: 7,
    tips: "四层结构即将来临，先适应密集布局"
  },

  {
    id: 9,
    name: "水果风暴",
    difficulty: "medium",
    cardCount: 81,           // 9种 × 9张
    cardTypesCount: 9,
    layers: [
      { layer: 0, rows: 6, cols: 6, offsetX: 0, offsetY: 0 },      // 36张
      { layer: 1, rows: 5, cols: 5, offsetX: 22, offsetY: 22 },    // 25张
      { layer: 2, rows: 4, cols: 4, offsetX: 44, offsetY: 44 },    // 16张
      { layer: 3, rows: 2, cols: 2, offsetX: 60, offsetY: 60 }     // 4张
    ],
    slotCount: 7,
    tips: "四层堆叠开始！顶层偏移增大"
  },

  {
    id: 10,
    name: "丰收季节",
    difficulty: "medium",
    cardCount: 84,           // 4种×9张 + 8种×6张 = 36+48
    cardTypesCount: 12,
    layers: [
      { layer: 0, rows: 6, cols: 6, offsetX: 0, offsetY: 0 },      // 36张
      { layer: 1, rows: 5, cols: 5, offsetX: 22, offsetY: 22 },    // 25张
      { layer: 2, rows: 4, cols: 4, offsetX: 44, offsetY: 44 },    // 16张
      { layer: 3, rows: 3, cols: 3, offsetX: 60, offsetY: 60 }     // 9张
    ],
    slotCount: 7,
    tips: "挑战真正开始，槽位管理至关重要"
  },

  // ========== 困难难度 (关卡 11-15) ==========
  {
    id: 11,
    name: "混沌果园",
    difficulty: "hard",
    cardCount: 90,           // 10种 × 9张
    cardTypesCount: 10,
    layers: [
      { layer: 0, rows: 6, cols: 6, offsetX: 0, offsetY: 0 },      // 36张
      { layer: 1, rows: 5, cols: 5, offsetX: 20, offsetY: 20 },    // 25张
      { layer: 2, rows: 5, cols: 4, offsetX: 40, offsetY: 40 },    // 20张
      { layer: 3, rows: 3, cols: 3, offsetX: 58, offsetY: 58 }     // 9张
    ],
    slotCount: 7,
    tips: "90张卡牌的挑战，需要极强的规划能力"
  },

  {
    id: 12,
    name: "狂野堆叠",
    difficulty: "hard",
    cardCount: 96,           // 8种×9张 + 4种×6张 = 72+24
    cardTypesCount: 12,
    layers: [
      { layer: 0, rows: 7, cols: 6, offsetX: 0, offsetY: 0 },      // 42张
      { layer: 1, rows: 5, cols: 5, offsetX: 22, offsetY: 22 },    // 25张
      { layer: 2, rows: 5, cols: 4, offsetX: 42, offsetY: 42 },    // 20张
      { layer: 3, rows: 3, cols: 3, offsetX: 60, offsetY: 60 }     // 9张
    ],
    slotCount: 7,
    tips: "底层扩展到7行，视野变得拥挤"
  },

  {
    id: 13,
    name: "噩梦序章",
    difficulty: "hard",
    cardCount: 99,           // 11种 × 9张
    cardTypesCount: 11,
    layers: [
      { layer: 0, rows: 7, cols: 6, offsetX: 0, offsetY: 0 },      // 42张
      { layer: 1, rows: 6, cols: 5, offsetX: 20, offsetY: 20 },    // 30张
      { layer: 2, rows: 4, cols: 4, offsetX: 40, offsetY: 40 },    // 16张
      { layer: 3, rows: 3, cols: 4, offsetX: 58, offsetY: 58 }     // 12张
    ],
    slotCount: 7,
    tips: "接近100张，每一步都要三思"
  },

  {
    id: 14,
    name: "深渊凝视",
    difficulty: "hard",
    cardCount: 102,          // 10种×9张 + 2种×6张 = 90+12
    cardTypesCount: 12,
    layers: [
      { layer: 0, rows: 7, cols: 6, offsetX: 0, offsetY: 0 },      // 42张
      { layer: 1, rows: 6, cols: 5, offsetX: 20, offsetY: 20 },    // 30张
      { layer: 2, rows: 5, cols: 4, offsetX: 40, offsetY: 40 },    // 20张
      { layer: 3, rows: 3, cols: 4, offsetX: 58, offsetY: 58 }     // 12张
    ],
    slotCount: 7,
    tips: "超过100张！错误几乎不可挽回"
  },

  {
    id: 15,
    name: "噩梦堆栈",
    difficulty: "hard",
    cardCount: 108,          // 12种 × 9张
    cardTypesCount: 12,
    layers: [
      { layer: 0, rows: 7, cols: 7, offsetX: 0, offsetY: 0 },      // 49张
      { layer: 1, rows: 6, cols: 5, offsetX: 20, offsetY: 20 },    // 30张
      { layer: 2, rows: 5, cols: 4, offsetX: 40, offsetY: 40 },    // 20张
      { layer: 3, rows: 3, cols: 3, offsetX: 58, offsetY: 58 }     // 9张
    ],
    slotCount: 7,
    tips: "五层即将开启的前夜"
  },

  // ========== 专家难度 (关卡 16-19) ==========
  {
    id: 16,
    name: "地狱之门",
    difficulty: "expert",
    cardCount: 108,          // 12种 × 9张
    cardTypesCount: 12,
    layers: [
      { layer: 0, rows: 7, cols: 6, offsetX: 0, offsetY: 0 },      // 42张
      { layer: 1, rows: 6, cols: 5, offsetX: 18, offsetY: 18 },    // 30张
      { layer: 2, rows: 5, cols: 4, offsetX: 36, offsetY: 36 },    // 20张
      { layer: 3, rows: 4, cols: 3, offsetX: 52, offsetY: 52 },    // 12张
      { layer: 4, rows: 2, cols: 2, offsetX: 65, offsetY: 65 }     // 4张
    ],
    slotCount: 7,
    tips: "五层结构！层层遮挡，步步惊心"
  },

  {
    id: 17,
    name: "炼狱试炼",
    difficulty: "expert",
    cardCount: 108,          // 12种 × 9张
    cardTypesCount: 12,
    layers: [
      { layer: 0, rows: 7, cols: 7, offsetX: 0, offsetY: 0 },      // 49张
      { layer: 1, rows: 6, cols: 5, offsetX: 18, offsetY: 18 },    // 30张
      { layer: 2, rows: 4, cols: 4, offsetX: 36, offsetY: 36 },    // 16张
      { layer: 3, rows: 3, cols: 3, offsetX: 52, offsetY: 52 },    // 9张
      { layer: 4, rows: 2, cols: 2, offsetX: 66, offsetY: 66 }     // 4张
    ],
    slotCount: 7,
    tips: "7×7底层的压迫感"
  },

  {
    id: 18,
    name: "终极挑战",
    difficulty: "expert",
    cardCount: 120,          // 8种×12张 + 4种×6张 = 96+24
    cardTypesCount: 12,
    layers: [
      { layer: 0, rows: 8, cols: 7, offsetX: 0, offsetY: 0 },      // 56张
      { layer: 1, rows: 6, cols: 6, offsetX: 18, offsetY: 18 },    // 36张
      { layer: 2, rows: 5, cols: 4, offsetX: 36, offsetY: 36 },    // 20张
      { layer: 3, rows: 3, cols: 3, offsetX: 52, offsetY: 52 },    // 9张
      { layer: 4, rows: 2, cols: 2, offsetX: 66, offsetY: 66 }     // 4张
    ],
    slotCount: 7,
    tips: "120张卡牌！准备好了吗？"
  },

  {
    id: 19,
    name: "羊神降临",
    difficulty: "expert",
    cardCount: 120,          // 8种×12张 + 4种×6张 = 96+24
    cardTypesCount: 12,
    layers: [
      { layer: 0, rows: 8, cols: 7, offsetX: 0, offsetY: 0 },      // 56张
      { layer: 1, rows: 6, cols: 6, offsetX: 16, offsetY: 16 },    // 36张
      { layer: 2, rows: 5, cols: 5, offsetX: 32, offsetY: 32 },    // 25张
      { layer: 3, rows: 3, cols: 3, offsetX: 48, offsetY: 48 },    // 9张
      { layer: 4, rows: 2, cols: 2, offsetX: 62, offsetY: 62 }     // 4张
    ],
    slotCount: 7,
    tips: "倒数第二关，胜利在望！"
  },

  // ========== 大师难度 (关卡 20) ==========
  {
    id: 20,
    name: "羊神终章",
    difficulty: "master",
    cardCount: 120,          // 8种×12张 + 4种×6张 = 96+24
    cardTypesCount: 12,
    layers: [
      { layer: 0, rows: 8, cols: 8, offsetX: 0, offsetY: 0 },      // 64张
      { layer: 1, rows: 6, cols: 6, offsetX: 15, offsetY: 15 },    // 36张
      { layer: 2, rows: 4, cols: 4, offsetX: 30, offsetY: 30 },    // 16张
      { layer: 3, rows: 3, cols: 2, offsetX: 45, offsetY: 45 },    // 6张
      { layer: 4, rows: 2, cols: 2, offsetX: 58, offsetY: 58 }     // 4张
    ],
    slotCount: 7,
    tips: "8×8底层，五层堆叠，真正的羊神才能通关！"
  }
];

// 获取关卡配置
export function getLevelConfig(levelId) {
  return LEVELS.find(l => l.id === levelId) || LEVELS[0];
}
