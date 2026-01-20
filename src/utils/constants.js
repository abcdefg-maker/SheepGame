// 游戏常量配置

// 游戏尺寸 - 竖屏适配
export const GAME_WIDTH = 720;
export const GAME_HEIGHT = 1280;

// 卡牌基础配置（实际尺寸会根据关卡动态缩放）
export const CARD_WIDTH = 80;
export const CARD_HEIGHT = 100;
export const CARD_SPACING = 10;

// 遮挡检测基础阈值（会根据缩放动态调整）
export const OCCLUSION_THRESHOLD = 60;

// 槽位配置
export const SLOT_MAX = 7;
export const SLOT_WIDTH = 65;
export const SLOT_HEIGHT = 80;
export const SLOT_SPACING = 6;

// 布局区域配置
export const LAYOUT = {
  // 顶部信息栏
  HEADER_HEIGHT: 70,

  // 游戏卡牌区域
  BOARD_TOP: 80,
  BOARD_BOTTOM: 1080,
  BOARD_PADDING: 25,

  // 槽位区域
  SLOT_AREA_TOP: 1100,
  SLOT_AREA_HEIGHT: 160
};

// 缩放配置
export const SCALE_CONFIG = {
  MIN_CARD_SCALE: 0.5,
  MAX_CARD_SCALE: 1.0,
  SAFE_MARGIN: 15
};

// 游戏区域配置（基于新的竖屏尺寸）
export const BOARD_CENTER_X = GAME_WIDTH / 2;
export const BOARD_CENTER_Y = (LAYOUT.BOARD_TOP + LAYOUT.BOARD_BOTTOM) / 2;
export const LAYER_OFFSET = 25;

// 动画配置
export const ANIMATION_DURATION = {
  CARD_TO_SLOT: 200,
  ELIMINATE: 300,
  SLOT_REARRANGE: 150
};

// 颜色配置
export const COLORS = {
  CARD_BG: 0xffffff,
  CARD_BORDER: 0xcccccc,
  CARD_SHADOW: 0x888888,
  CARD_DISABLED: 0xaaaaaa,
  SLOT_BG: 0xeeeeee,
  SLOT_BORDER: 0xdddddd,
  UI_PRIMARY: 0x4CAF50,
  UI_SECONDARY: 0x2196F3,
  UI_DANGER: 0xf44336
};

// 卡牌类型配置（使用Emoji）
export const CARD_TYPES = [
  { type: 'apple', emoji: '🍎' },
  { type: 'orange', emoji: '🍊' },
  { type: 'lemon', emoji: '🍋' },
  { type: 'grape', emoji: '🍇' },
  { type: 'watermelon', emoji: '🍉' },
  { type: 'strawberry', emoji: '🍓' },
  { type: 'cherry', emoji: '🍒' },
  { type: 'peach', emoji: '🍑' },
  { type: 'pineapple', emoji: '🍍' },
  { type: 'banana', emoji: '🍌' },
  { type: 'pear', emoji: '🍐' },
  { type: 'kiwi', emoji: '🥝' }
];
