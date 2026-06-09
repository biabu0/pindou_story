class ScoreScene extends Phaser.Scene {
  constructor() {
    super('ScoreScene');
  }

  init(data) {
    this.orderData = data.order || ORDER_TEMPLATES[0];
    this.scoreData = data.score || { stars: 0, goldEarned: 0, accuracy: 0, commentIndex: 3 };
  }

  create() {
    this.cameras.main.setBackgroundColor('#FFF5EE');
    const w = this.scale.width;
    const h = this.scale.height;

    AUDIO.stopMusic();
    AUDIO.playScoreMusic(this.scoreData.stars);

    // 顶部分隔线
    this.add.rectangle(w / 2, 0, w, 6, 0xFF6B8A).setOrigin(0.5, 0);

    // 背景装饰
    const bgDots = this.add.graphics();
    for (let i = 0; i < 20; i++) {
      const dx = Math.random() * w, dy = Math.random() * h;
      bgDots.fillStyle(0xFFB3BA, 0.1);
      bgDots.fillCircle(dx, dy, 3 + Math.random() * 5);
    }

    const comment = this.orderData.praise[this.scoreData.commentIndex];
    const npcKey = 'npc_' + this.orderData.customerId;

    // 标题
    this.add.text(w / 2, 50, '作品完成！', {
      fontSize: '28px', color: '#6D4C41', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5);

    // NPC + 对话气泡（气泡在上，NPC在下）
    this.time.delayedCall(300, () => {
      new DialogBubble(this, w / 2, 160, comment, { maxWidth: 380 });
    });

    if (this.textures.exists(npcKey)) {
      const npc = this.add.image(w / 2, 260, npcKey).setScale(0.75).setAlpha(0);
      this.tweens.add({ targets: npc, alpha: 1, y: 250, duration: 400, ease: 'Back.easeOut', delay: 500 });
    }

    // 星级动画
    this.time.delayedCall(1000, () => this._showStars(w));

    // 评分详情
    this.time.delayedCall(2000, () => {
      const detailBg = this.add.graphics();
      detailBg.fillStyle(0xFFFFFF, 0.9);
      detailBg.fillRoundedRect(w / 2 - 130, 340, 260, 100, 16);
      detailBg.lineStyle(1.5, 0xE8D5C4, 0.6);
      detailBg.strokeRoundedRect(w / 2 - 130, 340, 260, 100, 16);

      this.add.text(w / 2, 360, '准确率: ' + this.scoreData.accuracy + '%', {
        fontSize: '22px', color: '#6D4C41', fontFamily: 'Arial'
      }).setOrigin(0.5);

      AUDIO.playCoin();
      const prefix = this.scoreData.goldEarned >= 0 ? '+' : '';
      const goldColor = this.scoreData.goldEarned >= 0 ? '#FFB300' : '#E74C3C';
      const goldText = this.add.text(w / 2, 405, '获得金币: ' + prefix + this.scoreData.goldEarned, {
        fontSize: '24px', color: goldColor, fontFamily: 'Arial', fontStyle: 'bold'
      }).setOrigin(0.5);
      this.tweens.add({ targets: goldText, scaleX: 1.1, scaleY: 1.1, duration: 200, yoyo: true, repeat: 1 });
    });

    // 撒花粒子（3星）
    if (this.scoreData.stars >= 3) {
      this.time.delayedCall(1200, () => this._confetti(w, h));
    }

    // 按钮
    this.time.delayedCall(2500, () => {
      const btnY = h - 80;
      const hl = this.add.graphics();
      hl.fillStyle(0xFFFFFF, 0.2);
      hl.fillRoundedRect(w / 2 - 134, btnY - 26, 268, 24, 10);

      const btn = this.add.rectangle(w / 2, btnY, 280, 60, 0xFF6B8A).setInteractive({ useHandCursor: true });
      this.add.text(w / 2, btnY, '返回店铺', {
        fontSize: '24px', color: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold'
      }).setOrigin(0.5);

      btn.setScale(0);
      this.tweens.add({ targets: btn, scaleX: 1, scaleY: 1, duration: 300, ease: 'Back.easeOut' });
      btn.on('pointerdown', () => { AUDIO.playButtonClick(); this.scene.start('OrderScene'); });
    });
  }

  _showStars(w) {
    const stars = this.scoreData.stars;
    const total = 3;
    const startX = w / 2 - (total - 1) * 45;

    for (let i = 0; i < total; i++) {
      const filled = i < stars;
      const key = filled ? 'star_filled' : 'star_empty';
      if (!this.textures.exists(key)) continue;

      const star = this.add.image(startX + i * 90, 310, key).setScale(0).setAlpha(0);

      this.tweens.add({
        targets: star,
        scaleX: 1.8, scaleY: 1.8, alpha: 1,
        duration: 350, delay: i * 300,
        ease: 'Back.easeOut',
        onComplete: () => {
          this.tweens.add({ targets: star, scaleX: 1.3, scaleY: 1.3, duration: 150 });
          if (filled) {
            this.tweens.add({
              targets: star,
              angle: { from: -8, to: 8 },
              duration: 600, yoyo: true, repeat: 2, ease: 'Sine.easeInOut'
            });
          }
        }
      });
    }
  }

  _confetti(w, h) {
    const colors = [0xFF6B8A, 0xFFB300, 0x2ECC71, 0x3498DB, 0xE1BEE7, 0xFF9800];
    for (let i = 0; i < 30; i++) {
      const x = Math.random() * w;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const piece = this.add.rectangle(x, -10, 8, 8, color, 0.8).setAngle(Math.random() * 360);
      this.tweens.add({
        targets: piece,
        y: h + 10,
        x: x + (Math.random() - 0.5) * 200,
        angle: piece.angle + Math.random() * 720,
        alpha: 0,
        duration: 2000 + Math.random() * 2000,
        delay: Math.random() * 500,
        ease: 'Power1'
      });
    }
  }
}
