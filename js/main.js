const gameConfig = {
  type: Phaser.AUTO,
  width: 750,
  height: 1334,
  parent: 'game-container',
  backgroundColor: '#FFF0F0',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: [BootScene, MenuScene, OrderScene, CraftScene, IronScene, ScoreScene, PhotoScene, GalleryScene]
};

const game = new Phaser.Game(gameConfig);
