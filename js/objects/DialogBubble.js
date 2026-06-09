class DialogBubble {
  /**
   * @param {Phaser.Scene} scene
   * @param {number} x - 气泡尖角指向的 x
   * @param {number} y - 气泡尖角指向的 y
   * @param {string} text - 对话内容
   * @param {Object} [config]
   */
  constructor(scene, x, y, text, config) {
    this.scene = scene;
    config = config || {};

    const maxWidth = config.maxWidth || 400;
    const padding = config.padding || 16;
    const fontSize = config.fontSize || 20;

    // 计算文字尺寸
    const textObj = scene.add.text(0, 0, text, {
      fontSize: fontSize + 'px',
      color: '#5D4037',
      fontFamily: 'Arial',
      wordWrap: { width: maxWidth - padding * 2 }
    }).setOrigin(0, 0);

    const textW = Math.min(textObj.width, maxWidth - padding * 2);
    const textH = textObj.height;
    textObj.destroy();

    const bubbleW = textW + padding * 2;
    const bubbleH = textH + padding * 2;
    const bubbleX = x;
    const bubbleY = y - bubbleH - 20;

    this.container = scene.add.container(0, 0);

    // 气泡主体
    const bg = scene.add.graphics();
    bg.fillStyle(0xFFFFFF, 0.95);
    bg.fillRoundedRect(bubbleX - bubbleW / 2, bubbleY, bubbleW, bubbleH, 16);
    bg.lineStyle(1.5, 0xE8D5C4, 1);
    bg.strokeRoundedRect(bubbleX - bubbleW / 2, bubbleY, bubbleW, bubbleH, 16);

    // 尖角
    bg.fillStyle(0xFFFFFF, 0.95);
    bg.fillTriangle(
      x - 10, bubbleY + bubbleH,
      x + 10, bubbleY + bubbleH,
      x, bubbleY + bubbleH + 10
    );
    bg.lineStyle(1.5, 0xE8D5C4, 1);
    bg.beginPath();
    bg.moveTo(x - 10, bubbleY + bubbleH);
    bg.lineTo(x, bubbleY + bubbleH + 10);
    bg.lineTo(x + 10, bubbleY + bubbleH);
    bg.strokePath();

    this.container.add(bg);

    // 文字
    const displayText = scene.add.text(bubbleX - textW / 2, bubbleY + padding, text, {
      fontSize: fontSize + 'px',
      color: '#5D4037',
      fontFamily: 'Arial',
      wordWrap: { width: textW }
    });
    this.container.add(displayText);

    // 入场动画
    this.container.setAlpha(0);
    this.container.y += 10;
    scene.tweens.add({
      targets: this.container,
      alpha: 1,
      y: this.container.y - 10,
      duration: 300,
      ease: 'Back.easeOut'
    });
  }

  destroy() {
    this.container.destroy();
  }
}
