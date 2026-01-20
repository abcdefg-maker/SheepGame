// 美术资源配置

export const ASSET_THEMES = {
  // Emoji主题（默认，无需加载图片）
  emojis: {
    name: "Emoji主题",
    useEmoji: true,
    cards: [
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
    ]
  },

  // 水果图片主题（预留，需要图片资源）
  fruits: {
    name: "水果主题",
    useEmoji: false,
    cards: [
      { type: 'apple', asset: 'assets/cards/fruits/apple.png' },
      { type: 'orange', asset: 'assets/cards/fruits/orange.png' },
      { type: 'lemon', asset: 'assets/cards/fruits/lemon.png' },
      { type: 'grape', asset: 'assets/cards/fruits/grape.png' },
      { type: 'watermelon', asset: 'assets/cards/fruits/watermelon.png' },
      { type: 'strawberry', asset: 'assets/cards/fruits/strawberry.png' },
      { type: 'cherry', asset: 'assets/cards/fruits/cherry.png' },
      { type: 'peach', asset: 'assets/cards/fruits/peach.png' },
      { type: 'pineapple', asset: 'assets/cards/fruits/pineapple.png' },
      { type: 'banana', asset: 'assets/cards/fruits/banana.png' },
      { type: 'pear', asset: 'assets/cards/fruits/pear.png' },
      { type: 'kiwi', asset: 'assets/cards/fruits/kiwi.png' }
    ]
  }
};

// 当前使用的主题
export let currentTheme = 'emojis';

// 设置主题
export function setTheme(themeName) {
  if (ASSET_THEMES[themeName]) {
    currentTheme = themeName;
    return true;
  }
  return false;
}

// 获取当前主题配置
export function getCurrentTheme() {
  return ASSET_THEMES[currentTheme];
}

// 获取卡牌资源配置
export function getCardAssetConfig(cardType) {
  const theme = getCurrentTheme();
  return theme.cards.find(c => c.type === cardType);
}
