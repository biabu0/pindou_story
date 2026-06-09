class IronScene extends Phaser.Scene {
  constructor() {
    super('IronScene');
  }

  init(data) {
    this.orderData = data.order;
    this.beadScore = data.beadScore;
    this.compareResult = data.compareResult;
  }

  create() {
    this.cameras.main.setBackgroundColor('#FFF5EE');
    const w = this.scale.width;
    const h = this.scale.height;

    this.ironProgress = 0;
    this.ironing = false;
    this.ironDone = false;

    const gameState = this.registry.get('gameState');
    const owner = getOwnerConfig(gameState ? gameState.activeOwner : 'cat');

    let baseSpeed = 0.32;
    if (owner.ability === 'ironSlowDown') baseSpeed *= (1 - owner.abilityValue);
    this.ironSpeed = baseSpeed;

    // 完美区间随机在50%-80%之间（区间宽度5%）
    const randomCenter = 0.50 + Math.random() * 0.30;
    let perfectMin = randomCenter - 0.025;
    let perfectMax = randomCenter + 0.025;
    if (owner.ability === 'ironPerfectExpand') {
      perfectMin = Math.max(0.30, perfectMin - owner.abilityValue);
      perfectMax = Math.min(0.85, perfectMax + owner.abilityValue);
    }
    this.perfectMin = perfectMin;
    this.perfectMax = perfectMax;
    this.ownerConfig = owner;

    // 顶部分隔
    this.add.rectangle(w / 2, 0, w, 6, 0xFFB300).setOrigin(0.5, 0);

    // 标题
    this.add.text(w / 2, 40, '熨烫中...', {
      fontSize: '30px', color: '#6D4C41', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5, 0);

    // 店主能力提示
    if (owner.ability === 'ironSlowDown' || owner.ability === 'ironPerfectExpand') {
      const abiBg = this.add.graphics();
      abiBg.fillStyle(0xE8F5E9, 0.8);
      abiBg.fillRoundedRect(w / 2 - 140, 75, 280, 28, 10);
      this.add.text(w / 2, 89, '✨ ' + owner.name + '能力生效中', {
        fontSize: '14px', color: '#66BB6A', fontFamily: 'Arial'
      }).setOrigin(0.5);
    }

    // 提示
    this.hintText = this.add.text(w / 2, 130, '在绿色区域停止熨烫！', {
      fontSize: '20px', color: '#8D6E63', fontFamily: 'Arial'
    }).setOrigin(0.5, 0);

    // 作品预览
    this._drawWorkPreview();

    // 温度条
    const barW = w - 100;
    const barH = 48;
    const barX = (w - barW) / 2;
    const barY = h / 2 + 50;

    // 背景渐变模拟
    const barBg = this.add.graphics();
    barBg.fillStyle(0xEEEEEE, 1);
    barBg.fillRoundedRect(barX, barY - barH / 2, barW, barH, 12);

    // 颜色分区背景
    const coldW = barW * this.perfectMin;
    const perfectW = barW * (this.perfectMax - this.perfectMin);
    const hotW = barW * (1 - this.perfectMax);

    barBg.fillStyle(0x90CAF9, 0.4);
    barBg.fillRect(barX, barY - barH / 2, coldW, barH);

    barBg.fillStyle(0x66BB6A, 0.5);
    barBg.fillRect(barX + coldW, barY - barH / 2, perfectW, barH);

    barBg.fillStyle(0xEF5350, 0.3);
    barBg.fillRect(barX + coldW + perfectW, barY - barH / 2, hotW, barH);

    // 动态完美区标签
    this.add.text(barX + coldW + perfectW / 2, barY - barH / 2 - 8, '最佳温度', {
      fontSize: '13px', color: '#43A047', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5);

    // 边框
    barBg.lineStyle(2, 0xDDDDDD, 1);
    barBg.strokeRoundedRect(barX, barY - barH / 2, barW, barH, 12);

    // 填充条
    this.ironBar = this.add.rectangle(barX, barY, 0, barH - 6, 0x3498DB, 1).setOrigin(0, 0.5);

    // 熨斗图标
    this.ironIcon = this.add.text(barX, barY - 36, '🔥', {
      fontSize: '30px'
    }).setOrigin(0.5);

    this.progressText = this.add.text(w / 2, barY + barH / 2 + 16, '0%', {
      fontSize: '16px', color: '#888888', fontFamily: 'Arial'
    }).setOrigin(0.5, 0);

    // 按钮
    const btnY = h - 140;
    // 按钮高光
    const btnHl = this.add.graphics();
    btnHl.fillStyle(0xFFFFFF, 0.2);
    btnHl.fillRoundedRect(w / 2 - 114, btnY - 28, 228, 26, 10);

    this.actionBtn = this.add.rectangle(w / 2, btnY, 240, 64, 0xFF6B8A).setInteractive({ useHandCursor: true });
    this.actionBtnText = this.add.text(w / 2, btnY, '开始熨烫', {
      fontSize: '26px', color: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5);

    this.actionBtn.on('pointerdown', () => {
      if (!this.ironing && !this.ironDone) this._startIroning();
      else if (this.ironing) this._stopIroning();
    });

    // 跳过
    this.add.text(w / 2, h - 80, '跳过熨烫', {
      fontSize: '16px', color: '#BCAAA4', fontFamily: 'Arial'
    }).setOrigin(0.5).setInteractive({ useHandCursor: true })
      .on('pointerdown', () => this._finish(0.65));
  }

  _drawWorkPreview() {
    const w = this.scale.width, h = this.scale.height;
    const pattern = PATTERNS[this.orderData.patternId];
    if (!pattern) return;

    const previewCell = 8;
    const previewW = pattern.size * previewCell;
    const startX = w / 2 - previewW / 2;
    const startY = h / 2 - 120;

    const gfx = this.add.graphics();
    gfx.fillStyle(0xFFFFFF, 1);
    gfx.fillRoundedRect(startX - 6, startY - 6, previewW + 12, previewW + 12, 6);
    gfx.lineStyle(1.5, 0xE8D5C4, 0.6);
    gfx.strokeRoundedRect(startX - 6, startY - 6, previewW + 12, previewW + 12, 6);

    for (let r = 0; r < pattern.size; r++) {
      for (let c = 0; c < pattern.size; c++) {
        const colorId = pattern.grid[r] ? pattern.grid[r][c] : null;
        gfx.fillStyle(colorId ? getColorHex(colorId) : 0xF5F5F5, 1);
        gfx.fillRect(startX + c * previewCell, startY + r * previewCell, previewCell, previewCell);
      }
    }
  }

  _startIroning() {
    this.ironing = true;
    this.actionBtn.setFillStyle(0xFF8A80);
    this.actionBtnText.setText('停  止');
    this.hintText.setText('在最佳温度区域停止！');
    this.hintText.setColor('#FF6B8A');

    this.ironTimer = this.time.addEvent({
      delay: 50,
      callback: () => {
        this.ironProgress += this.ironSpeed * 0.05;
        if (this.ironProgress >= 1.0) { this.ironProgress = 1.0; this._stopIroning(); }
        this._updateIronBar();
      },
      loop: true
    });
  }

  _stopIroning() {
    this.ironing = false;
    this.ironDone = true;
    if (this.ironTimer) this.ironTimer.remove();

    let ironQuality;
    if (this.ironProgress >= this.perfectMin && this.ironProgress <= this.perfectMax) {
      ironQuality = 1.0;
    } else if (this.ironProgress < this.perfectMin / 2) {
      ironQuality = 0.3;
    } else if (this.ironProgress < this.perfectMin) {
      ironQuality = 0.5;
    } else if (this.ironProgress <= this.perfectMax + 0.20) {
      ironQuality = 0.5;
    } else {
      ironQuality = 0.2;
    }

    this.actionBtn.setFillStyle(0xB0BEC5);
    this.actionBtn.disableInteractive();
    this.actionBtnText.setText('已完成');
    this.hintText.setText(this._ironComment(ironQuality));
    this.hintText.setColor('#6D4C41');

    // 蒸汽效果
    if (ironQuality >= 1.0) {
      this._steamEffect();
    } else if (ironQuality <= 0.2) {
      this._smokeEffect();
    }

    this.time.delayedCall(1500, () => this._finish(ironQuality));
  }

  _ironComment(q) {
    if (q >= 1.0) return '完美熨烫！✨';
    if (q >= 0.5) return '还行，勉强可以～';
    if (q >= 0.3) return '有点不太够...';
    return '烤焦了！！💨';
  }

  _steamEffect() {
    const w = this.scale.width, h = this.scale.height;
    for (let i = 0; i < 8; i++) {
      const sx = w / 2 + (Math.random() - 0.5) * 200;
      const steam = this.add.circle(sx, h / 2, 0, 0xFFFFFF, 0.4);
      this.tweens.add({
        targets: steam, y: steam.y - 80, scaleX: 3, scaleY: 3, alpha: 0,
        duration: 1000, delay: i * 100, ease: 'Power1'
      });
    }
  }

  _smokeEffect() {
    const w = this.scale.width, h = this.scale.height;
    for (let i = 0; i < 6; i++) {
      const sx = w / 2 + (Math.random() - 0.5) * 150;
      const smoke = this.add.circle(sx, h / 2, 0, 0x666666, 0.4);
      this.tweens.add({
        targets: smoke, y: smoke.y - 60, scaleX: 3, scaleY: 3, alpha: 0,
        duration: 800, delay: i * 80, ease: 'Power1'
      });
    }
  }

  _updateIronBar() {
    const w = this.scale.width;
    const barW = w - 100;
    const barX = (w - barW) / 2;
    const percent = Math.min(1, this.ironProgress);

    this.ironBar.setScale(percent, 1);

    let color;
    if (percent < this.perfectMin - 0.05) color = 0x42A5F5;
    else if (percent < this.perfectMin) color = 0x66BB6A;
    else if (percent <= this.perfectMax) color = 0x43A047;
    else if (percent < this.perfectMax + 0.15) color = 0xFF9800;
    else color = 0xE53935;
    this.ironBar.setFillStyle(color, 1);

    this.ironIcon.x = barX + barW * percent;
    this.progressText.setText(Math.floor(percent * 100) + '%');
  }

  _finish(ironQuality) {
    AUDIO.playSubmit();

    let finalGold = Math.floor(this.beadScore.goldEarned * ironQuality);
    const finalStars = ironQuality >= 1.0 ? this.beadScore.stars
      : ironQuality >= 0.5 ? Math.max(0, this.beadScore.stars - 1) : 0;

    // 失败惩罚：0星时扣除订单奖励的30%
    if (finalStars === 0) {
      finalGold = -Math.ceil(this.orderData.reward * 0.3);
    }

    const orderId = this.orderData.id;
    const gameState = this.registry.get('gameState');

    if (gameState) {
      if (this.ownerConfig.ability === 'goldBonus') {
        finalGold += Math.floor(finalGold * this.ownerConfig.abilityValue);
      }

      const xpEarned = calculateXp(this.orderData.difficulty, finalStars);
      const oldLevel = getLevelByXp(gameState.xp || 0).level;
      gameState.xp = (gameState.xp || 0) + xpEarned;
      const newLevel = getLevelByXp(gameState.xp).level;

      if (newLevel > oldLevel) this._showLevelUp(newLevel);
      this._checkOwnerUnlocks(gameState, newLevel);

      gameState.gold += finalGold;
      gameState.dailyGoldEarned = (gameState.dailyGoldEarned || 0) + finalGold;
      gameState.completedOrderIds.push(orderId);
      gameState.stats.totalCompleted++;
      gameState.stats.totalEarned += finalGold;
      if (this.beadScore.accuracy > gameState.stats.bestAccuracy) {
        gameState.stats.bestAccuracy = this.beadScore.accuracy;
      }

      const patternId = this.orderData.patternId;
      if (!gameState.gallery) gameState.gallery = {};
      const prev = gameState.gallery[patternId];
      if (prev) {
        prev.timesCompleted++;
        if (finalStars > prev.bestStars) prev.bestStars = finalStars;
        if (this.beadScore.accuracy > prev.bestAccuracy) prev.bestAccuracy = this.beadScore.accuracy;
      } else {
        gameState.gallery[patternId] = {
          timesCompleted: 1, bestStars: finalStars, bestAccuracy: this.beadScore.accuracy
        };
      }

      if (!gameState.customerRelations) gameState.customerRelations = {};
      const customerId = this.orderData.customerId;
      const prevCount = gameState.customerRelations[customerId] || 0;
      gameState.customerRelations[customerId] = prevCount + 1;
      if ((prevCount + 1) % 3 === 0) {
        this._showThankYouLetter(this.orderData.customerName, prevCount + 1);
      }

      Storage.save(gameState);
    }

    let commentIndex = this.beadScore.commentIndex;
    if (ironQuality < 0.3) commentIndex = 3;
    else if (ironQuality < 0.5) commentIndex = Math.min(3, commentIndex + 1);

    this.scene.start('ScoreScene', {
      order: this.orderData,
      score: { stars: finalStars, goldEarned: finalGold, accuracy: this.beadScore.accuracy, commentIndex }
    });
  }

  _showLevelUp(newLevel) {
    const w = this.scale.width, h = this.scale.height;
    const config = getLevelConfig(newLevel);
    const overlay = this.add.rectangle(w / 2, h / 2, w, h, 0x000000, 0.5).setDepth(50);
    const panel = this.add.container(w / 2, h / 2).setDepth(51);
    const bg = this.add.graphics();
    bg.fillStyle(0xFFFFFF, 1);
    bg.fillRoundedRect(-170, -90, 340, 180, 16);
    panel.add(bg);
    panel.add(this.add.text(0, -50, '升级啦！', {
      fontSize: '28px', color: '#FFB300', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5));
    panel.add(this.add.text(0, -5, 'Lv.' + newLevel + '  ' + config.title, {
      fontSize: '26px', color: '#5D4037', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5));
    panel.add(this.add.text(0, 40, '新内容已解锁！', {
      fontSize: '18px', color: '#2ECC71', fontFamily: 'Arial'
    }).setOrigin(0.5));
    this.time.delayedCall(2500, () => { overlay.destroy(); panel.destroy(); });
  }

  _checkOwnerUnlocks(gameState, newLevel) {
    if (!gameState.ownedOwners) gameState.ownedOwners = ['cat'];
    Object.values(SHOP_OWNERS).forEach(owner => {
      if (owner.unlockLevel <= newLevel && !gameState.ownedOwners.includes(owner.id)) {
        gameState.ownedOwners.push(owner.id);
      }
    });
  }

  _showThankYouLetter(customerName, count) {
    const w = this.scale.width, h = this.scale.height;
    const overlay = this.add.rectangle(w / 2, h / 2, w, h, 0x000000, 0.5).setDepth(50);
    const panel = this.add.container(w / 2, h / 2).setDepth(51);
    const bg = this.add.graphics();
    bg.fillStyle(0xFFF8E1, 1);
    bg.fillRoundedRect(-160, -130, 320, 260, 16);
    bg.lineStyle(2, 0xFFB300, 0.6);
    bg.strokeRoundedRect(-160, -130, 320, 260, 16);
    panel.add(bg);
    panel.add(this.add.text(0, -100, '感 谢 信', {
      fontSize: '26px', color: '#FFB300', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5));
    panel.add(this.add.text(0, -50, '亲爱的店主：', {
      fontSize: '18px', color: '#5D4037', fontFamily: 'Arial'
    }).setOrigin(0.5));
    panel.add(this.add.text(0, -10, '感谢你一直以来的精心制作！\n' + customerName + '已经是第' + count + '次光顾了！', {
      fontSize: '17px', color: '#5D4037', fontFamily: 'Arial', align: 'center'
    }).setOrigin(0.5));

    const bonus = 100;
    const gs = this.registry.get('gameState');
    if (gs) { gs.gold += bonus; Storage.save(gs); }

    if (this.textures.exists('coin')) panel.add(this.add.image(-30, 50, 'coin').setScale(0.7));
    panel.add(this.add.text(10, 50, '+' + bonus + ' 感谢金币', {
      fontSize: '20px', color: '#FFB300', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0, 0.5));
    panel.add(this.add.text(0, 100, '点击继续', {
      fontSize: '16px', color: '#9E9E9E', fontFamily: 'Arial'
    }).setOrigin(0.5));
    overlay.on('pointerdown', () => { overlay.destroy(); panel.destroy(); });
  }
}
