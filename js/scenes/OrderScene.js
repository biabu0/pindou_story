class OrderScene extends Phaser.Scene {
  constructor() {
    super('OrderScene');
  }

  create() {
    this.cameras.main.setBackgroundColor('#FFF5EE');
    const w = this.scale.width;
    const h = this.scale.height;
    const gameState = this.registry.get('gameState');

    // 初始化每日订单池（5个）
    this._initDailyPool(gameState);

    // 顶部栏
    this._drawTopBar(gameState);
    // 墙面
    this._drawWall();
    // 店主
    this._drawOwner(gameState);
    // 吧台
    this._drawBarCounter();
    // 订单卡片
    this._drawOrderCards(gameState);
  }

  _initDailyPool(gameState) {
    // 如果池子是空的或需要刷新，生成5个订单
    if (!gameState.dailyOrderPool || gameState.dailyOrderPool.length === 0) {
      const owner = getOwnerConfig(gameState.activeOwner || 'cat');
      const orderCount = (owner.ability === 'extraOrder') ? 6 : 5;
      const playerLevel = getLevelByXp(gameState.xp || 0).level;
      const pool = getTodaysOrders(gameState.dailySeed, orderCount, playerLevel);
      gameState.dailyOrderPool = pool.map(o => o.id);
      gameState.completedOrderIds = [];
      gameState.dailyShownCount = 0;
      gameState.dailyGoldEarned = 0;
    }
  }

  _drawTopBar(gameState) {
    const w = this.scale.width;
    this.add.rectangle(w / 2, 0, w, 80, 0xFFFFFF, 0.9).setOrigin(0.5, 0).setDepth(10);
    this.add.line(w / 2, 80, 0, 0, w, 0, 0xE8D5C4, 0.6).setOrigin(0, 0).setDepth(10);

    this.add.text(24, 42, '← 返回', {
      fontSize: '20px', color: '#8D6E63', fontFamily: 'Arial'
    }).setOrigin(0, 0.5).setInteractive({ useHandCursor: true }).setDepth(10)
      .on('pointerdown', () => { AUDIO.playButtonClick(); this.scene.start('MenuScene'); });

    if (this.textures.exists('coin')) {
      this.add.image(w / 2 - 30, 42, 'coin').setScale(0.6).setDepth(10);
    }
    this.add.text(w / 2 + 5, 42, (gameState.gold || 0).toString(), {
      fontSize: '22px', color: '#FFB300', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0, 0.5).setDepth(10);

    const gd = gameState.gameDate || { year: 1026, month: 10, day: 1 };
    const dateStr = gd.year + '年' + gd.month + '月' + gd.day + '日';
    this.add.text(w - 24, 42, dateStr, {
      fontSize: '16px', color: '#8D6E63', fontFamily: 'Arial'
    }).setOrigin(1, 0.5).setDepth(10);
  }

  _drawWall() {
    const w = this.scale.width;
    const wallBg = this.add.graphics();
    wallBg.fillStyle(0xFFE8D6, 1);
    wallBg.fillRect(0, 80, w, 380);
    for (let i = 0; i < 6; i++) {
      wallBg.lineStyle(1, 0xF0D4B8, 0.4);
      wallBg.beginPath();
      wallBg.moveTo(0, 80 + i * 65);
      wallBg.lineTo(w, 80 + i * 65);
      wallBg.strokePath();
    }

    const signX = w / 2, signY = 130;
    const signBg = this.add.graphics();
    signBg.fillStyle(0x8B6914, 1);
    signBg.fillRoundedRect(signX - 130, signY - 30, 260, 50, 12);
    signBg.fillStyle(0xA0782A, 1);
    signBg.fillRoundedRect(signX - 124, signY - 26, 248, 42, 9);
    this.add.text(signX, signY - 5, '拼 豆 物 语', {
      fontSize: '28px', color: '#FFE8C0', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5);

    this._drawBeadJars(w / 2 - 200, 200);
    this._drawBeadJars(w / 2 - 70, 185);
    this._drawBeadJars(w / 2 + 70, 200);
    this._drawBeadJars(w / 2 + 200, 185);
  }

  _drawBeadJars(x, y) {
    const g = this.add.graphics();
    g.fillStyle(0xFFFFFF, 0.35);
    g.fillRoundedRect(x - 22, y - 10, 44, 55, 14);
    g.lineStyle(1.5, 0xCCBBAA, 0.5);
    g.strokeRoundedRect(x - 22, y - 10, 44, 55, 14);
    g.fillStyle(0xDDCCBB, 0.6);
    g.fillRoundedRect(x - 16, y - 18, 32, 14, 4);
    const beadColors = ['red','orange','yellow','green','cyan','blue','purple','pink'];
    for (let i = 0; i < 10; i++) {
      g.fillStyle(getColorHex(beadColors[Math.floor(Math.random() * 8)]), 0.8);
      g.fillCircle(x - 16 + Math.random() * 32, y + 5 + Math.random() * 35, 3.5);
    }
    g.fillStyle(0xFFFFFF, 0.25);
    g.fillRect(x - 16, y - 2, 8, 30);
  }

  _drawOwner(gameState) {
    const w = this.scale.width;
    const owner = getOwnerConfig(gameState ? gameState.activeOwner : 'cat');
    const texKey = owner.texture || 'npc_' + owner.id;
    if (this.textures.exists(texKey)) {
      this.add.image(w / 2, 385, texKey).setScale(0.85);
      const nameBg = this.add.graphics();
      nameBg.fillStyle(0xFFF0E0, 0.9);
      nameBg.fillRoundedRect(w / 2 - 50, 430, 100, 28, 10);
      this.add.text(w / 2, 444, owner.name, {
        fontSize: '16px', color: '#5D4037', fontFamily: 'Arial', fontStyle: 'bold'
      }).setOrigin(0.5);
    }
  }

  _drawBarCounter() {
    const w = this.scale.width;
    const barY = 465;
    const g = this.add.graphics();
    g.fillStyle(0xC49A6C, 1);
    g.fillRoundedRect(10, barY, w - 20, 45, 8);
    g.fillStyle(0xD4A86A, 1);
    g.fillRoundedRect(5, barY - 5, w - 10, 16, 6);
    g.fillStyle(0xE0B878, 1);
    g.fillRoundedRect(8, barY - 3, w - 16, 8, 4);
    g.lineStyle(1, 0xB8895A, 0.2);
    for (let i = 0; i < 4; i++) {
      g.beginPath();
      g.moveTo(40 + i * 180, barY + 5);
      g.lineTo(160 + i * 180, barY + 5);
      g.strokePath();
    }
  }

  _drawOrderCards(gameState) {
    const w = this.scale.width;
    const h = this.scale.height;
    const pool = gameState.dailyOrderPool || [];
    const completed = gameState.completedOrderIds || [];

    // 取未完成的订单，最多显示3个
    const remaining = pool.filter(id => !completed.includes(id));
    const visible = remaining.slice(0, 3);

    if (pool.length > 0 && remaining.length === 0) {
      // 所有订单完成 → 每日总结
      this.time.delayedCall(300, () => this._showDailySummary(gameState));
      return;
    }

    const cardW = w - 40;
    const cardH = 120;
    const gap = 10;
    const startY = 540;

    visible.forEach((orderId, i) => {
      const order = getOrderById(orderId);
      if (!order) return;
      const cy = startY + i * (cardH + gap) + cardH / 2;
      this._createOrderCard(20, cy, cardW, cardH, order, gameState);
    });

  }

  _createOrderCard(x, y, w, h, order, gameState) {
    const container = this.add.container(x, y);
    const bg = this.add.graphics();
    // 卡片阴影
    bg.fillStyle(0x000000, 0.06);
    bg.fillRoundedRect(2, -h / 2 + 3, w, h, 16);
    // 卡片主体
    bg.fillStyle(0xFFFFFF, 1);
    bg.fillRoundedRect(0, -h / 2, w, h, 16);
    bg.lineStyle(2, 0xFFCDD2, 0.7);
    bg.strokeRoundedRect(0, -h / 2, w, h, 16);
    container.add(bg);

    const npcKey = 'npc_' + order.customerId;
    if (this.textures.exists(npcKey)) {
      container.add(this.add.image(65, -5, npcKey).setScale(0.5));
    }

    container.add(this.add.text(105, -35, order.customerName, {
      fontSize: '18px', color: '#5D4037', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0, 0.5));

    const diffLabel = ['', '简单', '普通', '困难'][order.difficulty];
    const diffColor = ['', '#4CAF50', '#FF9800', '#E74C3C'][order.difficulty];
    container.add(this.add.text(105, -14, diffLabel, {
      fontSize: '15px', color: diffColor, fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0, 0.5));

    // 对话气泡
    const bubbleW = w - 270;
    const bubbleX = 85, bubbleY = 15;
    const bubbleGfx = this.add.graphics();
    bubbleGfx.fillStyle(0xFFF5F0, 1);
    bubbleGfx.fillRoundedRect(bubbleX, bubbleY - 10, bubbleW, 40, 10);
    bubbleGfx.lineStyle(1, 0xE8D5C4, 0.5);
    bubbleGfx.strokeRoundedRect(bubbleX, bubbleY - 10, bubbleW, 40, 10);
    bubbleGfx.fillStyle(0xFFF5F0, 1);
    bubbleGfx.fillTriangle(bubbleX + 10, bubbleY - 10, bubbleX + 20, bubbleY - 22, bubbleX + 30, bubbleY - 10);
    container.add(bubbleGfx);

    container.add(this.add.text(bubbleX + 12, bubbleY + 10, order.dialogue[0], {
      fontSize: '15px', color: '#8D6E63', fontFamily: 'Arial',
      wordWrap: { width: bubbleW - 24 }
    }).setOrigin(0, 0.5));

    if (this.textures.exists('coin')) {
      container.add(this.add.image(w - 130, -15, 'coin').setScale(0.5));
    }
    container.add(this.add.text(w - 110, -15, '+' + order.reward, {
      fontSize: '20px', color: '#FFB300', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0, 0.5));

    // 接单按钮
    const btnX = w - 60, btnY = 25;
    const btnBg = this.add.rectangle(btnX, btnY, 85, 38, 0xFF6B8A)
      .setInteractive({ useHandCursor: true });
    const btnTxt = this.add.text(btnX, btnY, '接单', {
      fontSize: '18px', color: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5);

    btnBg.on('pointerdown', () => {
      AUDIO.playButtonClick();
      this.scene.start('CraftScene', { order: order });
    });
    btnBg.on('pointerover', () => btnBg.setFillStyle(0xFF8DA1));
    btnBg.on('pointerout', () => btnBg.setFillStyle(0xFF6B8A));

    container.add(btnBg);
    container.add(btnTxt);
  }

  _showDailySummary(gameState) {
    const w = this.scale.width;
    const h = this.scale.height;
    const earned = gameState.dailyGoldEarned || 0;
    const total = (gameState.dailyOrderPool || []).length;

    const overlay = this.add.rectangle(w / 2, h / 2, w, h, 0x000000, 0.5).setDepth(50);
    const panel = this.add.container(w / 2, h / 2).setDepth(51);

    const bg = this.add.graphics();
    bg.fillStyle(0xFFF8E1, 1);
    bg.fillRoundedRect(-170, -150, 340, 300, 18);
    bg.lineStyle(2, 0xFFB300, 0.6);
    bg.strokeRoundedRect(-170, -150, 340, 300, 18);
    panel.add(bg);

    panel.add(this.add.text(0, -120, '今日营业结束！', {
      fontSize: '26px', color: '#5D4037', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5));

    panel.add(this.add.text(0, -70, '完成 ' + total + ' 个订单', {
      fontSize: '20px', color: '#5D4037', fontFamily: 'Arial'
    }).setOrigin(0.5));

    panel.add(this.add.text(0, -30, '今日收入: +' + earned + ' 金币', {
      fontSize: '22px', color: '#FFB300', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5));

    // 评价
    const evalText = earned >= 300 ? '太棒了！完美的一天！🌟' :
                     earned >= 200 ? '做得不错！明天继续加油！' :
                     earned >= 100 ? '还行，还有进步空间～' : '今天有点惨淡...明天努力！';
    panel.add(this.add.text(0, 30, evalText, {
      fontSize: '18px', color: '#8D6E63', fontFamily: 'Arial'
    }).setOrigin(0.5));

    // 推进日期
    const gd = gameState.gameDate || { year: 1026, month: 10, day: 1 };
    gd.day++;
    const daysInMonth = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (gd.day > daysInMonth[gd.month]) {
      gd.day = 1;
      gd.month++;
      if (gd.month > 12) { gd.month = 1; gd.year++; }
    }

    // 重置今日
    gameState.dailyOrderPool = [];
    gameState.completedOrderIds = [];
    gameState.dailyGoldEarned = 0;
    gameState.dailySeed = Math.floor(Math.random() * 100000);
    Storage.save(gameState);

    const nextStr = gd.year + '年' + gd.month + '月' + gd.day + '日';
    panel.add(this.add.text(0, 80, '下一天: ' + nextStr, {
      fontSize: '16px', color: '#B0A090', fontFamily: 'Arial'
    }).setOrigin(0.5));

    const btnBg = this.add.rectangle(0, 125, 160, 44, 0xFF6B8A).setInteractive({ useHandCursor: true });
    const btnTxt = this.add.text(0, 125, '开始新的一天', {
      fontSize: '18px', color: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5);
    panel.add(btnBg);
    panel.add(btnTxt);

    btnBg.on('pointerdown', () => {
      AUDIO.playButtonClick();
      this.scene.restart();
    });
  }
}
