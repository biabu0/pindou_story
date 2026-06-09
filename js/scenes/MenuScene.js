class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene');
  }

  create() {
    this.cameras.main.setBackgroundColor('#FFF5EE');
    this.cameras.main.fadeIn(300);
    const w = this.scale.width;
    const h = this.scale.height;

    AUDIO.init();
    AUDIO.playMenuMusic();

    let gameState = Storage.load();
    if (!gameState) { gameState = getDefaultGameState(); Storage.save(gameState); }
    gameState.ownedColors = sortColorsByHue(gameState.ownedColors);
    if (!gameState.xp) gameState.xp = 0;
    if (!gameState.activeOwner) gameState.activeOwner = 'cat';
    if (!gameState.ownedOwners) gameState.ownedOwners = ['cat'];
    this.registry.set('gameState', gameState);

    this._drawBackground(w, h);
    this._drawShopHeader(w);
    this._drawLevelBar(w, gameState);
    this._drawOwnerSection(w, h, gameState);
    this._drawButtons(w, h);
    this._drawCornerDecor(w, h);
    this._drawFloatingParticles(w, h);
  }

  _drawBackground(w, h) {
    // 柔光顶部
    const bg = this.add.graphics();
    bg.fillStyle(0xFFE8D6, 0.6);
    bg.fillCircle(w / 2, 0, 400);
    bg.fillStyle(0xFFF0E0, 0.4);
    bg.fillCircle(w / 4, h - 100, 300);
    bg.fillCircle(w * 3 / 4, h - 200, 250);

    // 装饰小点
    const dots = this.add.graphics();
    for (let i = 0; i < 30; i++) {
      const dx = Math.random() * w;
      const dy = 60 + Math.random() * 400;
      const dc = ['#FFB3BA','#FFE0B2','#FFF9C4','#C8E6C9','#BBDEFB','#E1BEE7'][Math.floor(Math.random() * 6)];
      dots.fillStyle(Phaser.Display.Color.HexStringToColor(dc).color, 0.3);
      dots.fillCircle(dx, dy, 2 + Math.random() * 3);
    }
  }

  _drawShopHeader(w) {
    // 店招横幅
    const headerGfx = this.add.graphics();
    headerGfx.fillStyle(0xFFFFFF, 0.85);
    headerGfx.fillRoundedRect(w / 2 - 200, 50, 400, 80, 22);
    headerGfx.lineStyle(2, 0xE8D5C4, 0.5);
    headerGfx.strokeRoundedRect(w / 2 - 200, 50, 400, 80, 22);

    // 小装饰豆子
    headerGfx.fillStyle(0xFF6B8A, 0.3);
    headerGfx.fillCircle(w / 2 - 225, 72, 8);
    headerGfx.fillCircle(w / 2 - 225, 100, 8);
    headerGfx.fillStyle(0xFFB300, 0.3);
    headerGfx.fillCircle(w / 2 + 225, 72, 8);
    headerGfx.fillCircle(w / 2 + 225, 100, 8);

    // 店名
    this.add.text(w / 2, 72, '拼 豆 物 语', {
      fontSize: '44px', color: '#6D4C41', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5);

    // 标语
    this.add.text(w / 2, 115, '用一颗颗豆子，拼出温暖的小世界', {
      fontSize: '16px', color: '#BCAAA4', fontFamily: 'Arial'
    }).setOrigin(0.5);
  }

  _drawLevelBar(w, gameState) {
    const levelConfig = getLevelByXp(gameState.xp || 0);
    const nextConfig = LEVEL_CONFIG.find(l => l.level === levelConfig.level + 1);
    const barW = 280, barH = 8;
    const barX = w / 2 - barW / 2;
    const barY = 170;

    // 等级+称号同行 "Lv.3 · 拼豆同好"
    this.add.text(w / 2, 140, 'Lv.' + levelConfig.level + ' · ' + levelConfig.title, {
      fontSize: '22px', color: '#8D6E63', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5);

    if (nextConfig) {
      this.add.rectangle(w / 2, barY, barW, barH, 0xEEEEEE, 1);
      const ratio = Math.min(1, (gameState.xp - levelConfig.totalXp) / (nextConfig.totalXp - levelConfig.totalXp));
      this.add.rectangle(barX, barY, barW * ratio, barH, 0xFFB300, 1).setOrigin(0, 0.5);

      this.add.text(w / 2, barY + 10, (gameState.xp - levelConfig.totalXp) + ' / ' + (nextConfig.totalXp - levelConfig.totalXp) + ' XP', {
        fontSize: '12px', color: '#BCAAA4', fontFamily: 'Arial'
      }).setOrigin(0.5, 0);
    }
  }

  _drawOwnerSection(w, h, gameState) {
    const owner = getOwnerConfig(gameState.activeOwner);
    const texKey = owner.texture || 'npc_' + owner.id;

    // 背景光环
    const glow = this.add.graphics();
    glow.fillStyle(0xFFE0B2, 0.3);
    glow.fillCircle(w / 2, 300, 100);

    if (this.textures.exists(texKey)) {
      const avatar = this.add.image(w / 2, 280, texKey).setScale(0.9);
      // 轻微浮动
      this.tweens.add({
        targets: avatar, y: avatar.y - 6, duration: 2000,
        yoyo: true, repeat: -1, ease: 'Sine.easeInOut'
      });
    }

    // 店主名牌
    const nameBg = this.add.graphics();
    nameBg.fillStyle(0xFFFFFF, 0.9);
    nameBg.fillRoundedRect(w / 2 - 60, 330, 120, 30, 10);
    nameBg.lineStyle(1, 0xE8D5C4, 0.5);
    nameBg.strokeRoundedRect(w / 2 - 60, 330, 120, 30, 10);
    this.add.text(w / 2, 345, '店长: ' + owner.name, {
      fontSize: '14px', color: '#6D4C41', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5);

    if (owner.ability) {
      this.add.text(w / 2, 365, '能力: ' + owner.desc, {
        fontSize: '11px', color: '#BCAAA4', fontFamily: 'Arial'
      }).setOrigin(0.5);
    }

    // 金币
    if (this.textures.exists('coin')) {
      this.add.image(w / 2 - 35, 405, 'coin').setScale(0.7);
    }
    this.add.text(w / 2 + 5, 405, (gameState.gold || 0).toString(), {
      fontSize: '26px', color: '#FFB300', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0, 0.5);
  }

  _drawButtons(w, h) {
    const btnW = 280, btnH = 60, gap = 20;
    const startY = 480;

    const buttons = [
      { text: '开始营业', color: 0xFF6B8A, scene: 'OrderScene' },
      { text: '作品图鉴', color: 0xFFB300, scene: 'GalleryScene' },
      { text: '店铺商店', color: 0x81C784, scene: null, action: 'shop' },
      { text: '切换店主', color: 0x64B5F6, scene: null, action: 'owner' }
    ];

    buttons.forEach((btn, i) => {
      const by = startY + i * (btnH + gap);
      const bg = this.add.rectangle(w / 2, by, btnW, btnH, btn.color)
        .setInteractive({ useHandCursor: true });

      // 高光
      const hl = this.add.graphics();
      hl.fillStyle(0xFFFFFF, 0.2);
      hl.fillRoundedRect(w / 2 - btnW / 2 + 4, by - btnH / 2 + 3, btnW - 8, btnH / 2 - 2, 8);

      this.add.text(w / 2, by, btn.text, {
        fontSize: '24px', color: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold'
      }).setOrigin(0.5);

      bg.on('pointerdown', () => {
        AUDIO.playButtonClick();
        this.tweens.add({ targets: bg, scaleX: 0.95, scaleY: 0.95, duration: 60, yoyo: true });
        if (btn.scene) {
          this.scene.start(btn.scene);
        } else if (btn.action === 'shop') {
          this._openShop();
        } else if (btn.action === 'owner') {
          this._openOwnerSelect();
        }
      });
      bg.on('pointerover', () => { bg.setAlpha(0.85); this.tweens.add({ targets: bg, scaleX: 1.03, scaleY: 1.03, duration: 100 }); });
      bg.on('pointerout', () => { bg.setAlpha(1); this.tweens.add({ targets: bg, scaleX: 1, scaleY: 1, duration: 100 }); });
    });

    // 照片拼豆按钮
    const photoY = startY + 4 * (btnH + gap);
    const photoBg = this.add.rectangle(w / 2, photoY, btnW, btnH, 0xAB47BC)
      .setInteractive({ useHandCursor: true });

    const hl = this.add.graphics();
    hl.fillStyle(0xFFFFFF, 0.2);
    hl.fillRoundedRect(w / 2 - btnW / 2 + 4, photoY - btnH / 2 + 3, btnW - 8, btnH / 2 - 2, 8);

    this.add.text(w / 2, photoY, '照片拼豆', {
      fontSize: '24px', color: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5);

    photoBg.on('pointerdown', () => { AUDIO.playButtonClick(); this.scene.start('PhotoScene'); });
    photoBg.on('pointerover', () => photoBg.setAlpha(0.85));
    photoBg.on('pointerout', () => photoBg.setAlpha(1));
  }

  _drawCornerDecor(w, h) {
    // 左下角装饰 - 简笔盆栽
    const g = this.add.graphics();
    // 花盆
    g.fillStyle(0xC49A6C, 1);
    g.fillRoundedRect(30, h - 100, 50, 55, 8);
    g.fillStyle(0xB8895A, 1);
    g.fillRoundedRect(28, h - 102, 54, 10, 4);
    // 叶子
    g.fillStyle(0x66BB6A, 1);
    g.fillEllipse(45, h - 130, 35, 16);
    g.fillEllipse(65, h - 125, 30, 14);
    g.fillEllipse(35, h - 115, 28, 13);
    // 小花
    g.fillStyle(0xFF8A80, 1);
    g.fillCircle(55, h - 140, 5);
    g.fillCircle(55, h - 150, 5);

    // 右下角装饰 - 简笔盆栽
    g.fillStyle(0xC49A6C, 1);
    g.fillRoundedRect(w - 80, h - 100, 50, 55, 8);
    g.fillStyle(0xB8895A, 1);
    g.fillRoundedRect(w - 82, h - 102, 54, 10, 4);
    g.fillStyle(0x66BB6A, 1);
    g.fillEllipse(w - 65, h - 130, 30, 16);
    g.fillEllipse(w - 45, h - 120, 32, 15);
    g.fillEllipse(w - 55, h - 110, 25, 12);
    g.fillStyle(0xFFB300, 1);
    g.fillCircle(w - 55, h - 142, 5);
    g.fillCircle(w - 55, h - 152, 5);
  }

  _drawFloatingParticles(w, h) {
    // 彩色小光点飘浮
    for (let i = 0; i < 12; i++) {
      const px = Math.random() * w;
      const py = Math.random() * h;
      const dot = this.add.circle(px, py, 2 + Math.random() * 3, 0xFFB3BA, 0.2);
      this.tweens.add({
        targets: dot,
        y: dot.y - 40 - Math.random() * 60,
        x: dot.x + (Math.random() - 0.5) * 40,
        alpha: 0,
        duration: 3000 + Math.random() * 4000,
        repeat: -1,
        delay: Math.random() * 3000
      });
    }
  }

  _openShop() {
    // 复用之前的商店逻辑
    const gameState = this.registry.get('gameState');
    const w = this.scale.width;
    const h = this.scale.height;

    const overlay = this.add.rectangle(w / 2, h / 2, w, h, 0x000000, 0.5).setInteractive().setDepth(10);
    const panel = this.add.container(w / 2, h / 2).setDepth(11);
    const panelBg = this.add.graphics();
    panelBg.fillStyle(0xFFFFFF, 1);
    panelBg.fillRoundedRect(-180, -280, 360, 560, 20);
    panel.add(panelBg);

    panel.add(this.add.text(0, -250, '店铺商店', {
      fontSize: '28px', color: '#5D4037', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5));

    const items = [
      { name: '粉彩颜色包', desc: '4种柔和马卡龙色', price: 100, colors: ['mint','lavender','peach','cream'], cat: 'pastel' },
      { name: '荧光颜色包', desc: '4种明亮荧光色', price: 200, colors: ['neonPink','lime','aqua','gold'], cat: 'neon' }
    ];

    items.forEach((item, i) => {
      const iy = -180 + i * 230;
      const owned = item.colors.every(c => gameState.ownedColors.includes(c));

      panel.add(this.add.text(-150, iy, item.name, {
        fontSize: '22px', color: '#5D4037', fontFamily: 'Arial', fontStyle: 'bold'
      }).setOrigin(0, 0.5));
      panel.add(this.add.text(-150, iy + 30, item.desc, {
        fontSize: '16px', color: '#9E9E9E', fontFamily: 'Arial'
      }).setOrigin(0, 0.5));

      item.colors.forEach((cid, ci) => {
        const dot = this.add.circle(-130 + ci * 42, iy + 75, 14, getColorHex(cid), 1);
        dot.setStrokeStyle(1.5, 0xDDDDDD, 0.5);
        panel.add(dot);
      });

      if (owned) {
        panel.add(this.add.text(80, iy + 40, '已拥有', {
          fontSize: '16px', color: '#B0BEC5', fontFamily: 'Arial'
        }).setOrigin(0.5));
      } else {
        const canBuy = gameState.gold >= item.price;
        const buyBtn = this.add.rectangle(80, iy + 40, 100, 40, canBuy ? 0xFF6B8A : 0xB0BEC5)
          .setInteractive({ useHandCursor: canBuy });
        panel.add(buyBtn);
        panel.add(this.add.text(80, iy + 40, item.price + ' 金币', {
          fontSize: '16px', color: '#FFFFFF', fontFamily: 'Arial'
        }).setOrigin(0.5));

        buyBtn.on('pointerdown', () => {
          if (canBuy) {
            gameState.gold -= item.price;
            item.colors.forEach(c => { if (!gameState.ownedColors.includes(c)) gameState.ownedColors.push(c); });
            gameState.ownedColors = sortColorsByHue(gameState.ownedColors);
            Storage.save(gameState);
            overlay.destroy(); panel.destroy();
            this._openShop();
          }
        });
      }
    });

    const close = this.add.text(140, -265, '✕', {
      fontSize: '22px', color: '#9E9E9E', fontFamily: 'Arial'
    }).setOrigin(0.5).setInteractive({ useHandCursor: true }).setDepth(12);

    const closePanel = () => { overlay.destroy(); panel.destroy(); close.destroy(); };
    close.on('pointerdown', closePanel);
    overlay.on('pointerdown', closePanel);
  }

  _openOwnerSelect() {
    const gameState = this.registry.get('gameState');
    const w = this.scale.width;
    const h = this.scale.height;

    const overlay = this.add.rectangle(w / 2, h / 2, w, h, 0x000000, 0.5).setInteractive().setDepth(10);
    const panel = this.add.container(w / 2, h / 2).setDepth(11);
    const panelBg = this.add.graphics();
    panelBg.fillStyle(0xFFFFFF, 1);
    panelBg.fillRoundedRect(-w / 2 + 30, -280, w - 60, 560, 20);
    panel.add(panelBg);

    panel.add(this.add.text(0, -250, '切换店主', {
      fontSize: '28px', color: '#5D4037', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5));

    const close = this.add.text(w / 2 + (w - 60) / 2 - 20, h / 2 - 265, '✕', {
      fontSize: '22px', color: '#9E9E9E', fontFamily: 'Arial'
    }).setOrigin(0.5).setInteractive({ useHandCursor: true }).setDepth(12);

    const owners = Object.values(SHOP_OWNERS);
    owners.forEach((owner, i) => {
      const iy = -170 + i * 90;
      const isActive = gameState.activeOwner === owner.id;
      const isOwned = isOwnerUnlocked(owner.id, gameState);

      const texKey = owner.texture || 'npc_' + owner.id;
      if (this.textures.exists(texKey)) {
        panel.add(this.add.image(-180, iy, texKey).setScale(0.35));
      }
      panel.add(this.add.text(-120, iy - 14, owner.name, {
        fontSize: '18px', color: isOwned ? '#5D4037' : '#BDBDBD', fontFamily: 'Arial', fontStyle: 'bold'
      }).setOrigin(0, 0.5));
      panel.add(this.add.text(-120, iy + 10, owner.desc, {
        fontSize: '13px', color: '#9E9E9E', fontFamily: 'Arial'
      }).setOrigin(0, 0.5));

      if (isActive) {
        panel.add(this.add.text(140, iy, '使用中 ✓', {
          fontSize: '16px', color: '#2ECC71', fontFamily: 'Arial'
        }).setOrigin(0.5));
      } else if (isOwned) {
        const btn = this.add.rectangle(140, iy, 80, 36, 0xFF6B8A).setInteractive({ useHandCursor: true });
        panel.add(btn);
        panel.add(this.add.text(140, iy, '使用', {
          fontSize: '16px', color: '#FFFFFF', fontFamily: 'Arial'
        }).setOrigin(0.5));
        btn.on('pointerdown', () => {
          gameState.activeOwner = owner.id;
          Storage.save(gameState);
          overlay.destroy(); panel.destroy(); close.destroy();
          this.scene.restart();
        });
      } else if (gameState.gold >= owner.unlockGold && owner.unlockGold > 0) {
        const buyBtn = this.add.rectangle(140, iy, 80, 30, 0xFFB300).setInteractive({ useHandCursor: true });
        panel.add(buyBtn);
        panel.add(this.add.text(140, iy, owner.unlockGold + 'g', {
          fontSize: '14px', color: '#FFFFFF', fontFamily: 'Arial'
        }).setOrigin(0.5));
        buyBtn.on('pointerdown', () => {
          if (gameState.gold >= owner.unlockGold) {
            gameState.gold -= owner.unlockGold;
            if (!gameState.ownedOwners.includes(owner.id)) gameState.ownedOwners.push(owner.id);
            gameState.activeOwner = owner.id;
            Storage.save(gameState);
            overlay.destroy(); panel.destroy(); close.destroy();
            this.scene.restart();
          }
        });
      } else {
        panel.add(this.add.text(140, iy, 'Lv.' + owner.unlockLevel + ' 解锁', {
          fontSize: '14px', color: '#BDBDBD', fontFamily: 'Arial'
        }).setOrigin(0.5));
      }
    });

    const closePanel = () => { overlay.destroy(); panel.destroy(); close.destroy(); };
    close.on('pointerdown', closePanel);
  }
}
