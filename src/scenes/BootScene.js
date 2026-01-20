// 启动场景 - 资源加载

import { GAME_WIDTH, GAME_HEIGHT } from '../utils/constants.js';

export default class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload() {
    // 显示加载进度
    this.createLoadingUI();

    // 由于使用Emoji作为默认主题，不需要加载图片资源
    // 如果要支持图片主题，可以在这里加载
    // this.loadCardAssets();
    // this.loadUIAssets();
    // this.loadAudioAssets();
  }

  createLoadingUI() {
    const centerX = GAME_WIDTH / 2;
    const centerY = GAME_HEIGHT / 2;

    // 标题
    this.add.text(centerX, centerY - 100, '🐑 羊了个羊 🐑', {
      fontSize: '48px',
      color: '#ffffff',
      fontFamily: 'Arial'
    }).setOrigin(0.5);

    // 加载文字
    this.loadingText = this.add.text(centerX, centerY + 50, '加载中...', {
      fontSize: '24px',
      color: '#ffffff',
      fontFamily: 'Arial'
    }).setOrigin(0.5);

    // 进度条背景
    const progressBg = this.add.rectangle(centerX, centerY + 100, 400, 30, 0x333333);
    progressBg.setOrigin(0.5);

    // 进度条
    this.progressBar = this.add.rectangle(centerX - 195, centerY + 100, 0, 20, 0x4CAF50);
    this.progressBar.setOrigin(0, 0.5);

    // 监听加载进度
    this.load.on('progress', (value) => {
      this.progressBar.width = 390 * value;
    });

    this.load.on('complete', () => {
      this.loadingText.setText('加载完成!');
    });
  }

  loadCardAssets() {
    // 预留：加载图片卡牌资源
    // const cardTypes = ['apple', 'orange', 'lemon', ...];
    // cardTypes.forEach(type => {
    //   this.load.image(type, `assets/cards/fruits/${type}.png`);
    // });
  }

  loadUIAssets() {
    // 预留：加载UI资源
    // this.load.image('bg', 'assets/ui/background.png');
    // this.load.image('button', 'assets/ui/button.png');
  }

  loadAudioAssets() {
    // 预留：加载音效
    // this.load.audio('click', 'assets/audio/click.mp3');
    // this.load.audio('eliminate', 'assets/audio/eliminate.mp3');
  }

  create() {
    // 短暂延迟后进入菜单场景
    this.time.delayedCall(500, () => {
      this.scene.start('MenuScene');
    });
  }
}
