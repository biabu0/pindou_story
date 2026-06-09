class CraftScene extends Phaser.Scene {
  constructor() {
    super('CraftScene');
  }

  init(data) {
    this.orderData = data.order || ORDER_TEMPLATES[0];
    this.patternData = PATTERNS[this.orderData.patternId];
    this._submitted = false;
  }

  create() {
    this.cameras.main.setBackgroundColor('#FFF5EE');
    this.cameras.main.fadeIn(250);
    const w = this.scale.width;
    const h = this.scale.height;

    AUDIO.stopMusic();
    AUDIO.playCraftMusic();

    this._createTopBar();
    this._createReference();
    this._createGrid();
    this._createSubmitButton();
    this._createPalette();
    this._createActions();
  }

  _createTopBar() {
    const w = this.scale.width;

    this.add.rectangle(w / 2, 0, w, 90, 0xFFFFFF, 0.95)
      .setOrigin(0.5, 0).setDepth(10);
    this.add.line(w / 2, 90, 0, 0, w, 0, 0xDDDDDD, 0.5)
      .setOrigin(0, 0).setDepth(10);

    this.add.text(20, 50, '← 返回', {
      fontSize: '22px', color: '#9E9E9E', fontFamily: 'Arial'
    }).setOrigin(0, 0.5).setInteractive({ useHandCursor: true }).setDepth(10)
      .on('pointerdown', () => {
        AUDIO.stopMusic(); AUDIO.playButtonClick();
        this.scene.start('OrderScene');
      });

    this.add.text(w / 2, 50, this.orderData.itemName, {
      fontSize: '30px', color: '#5D4037', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5).setDepth(10);
  }

  _createReference() {
    const w = this.scale.width;
    const refY = 110;
    const refCellSize = this.patternData.size === 12 ? 20 : this.patternData.size === 16 ? 15 : this.patternData.size === 24 ? 10 : this.patternData.size === 32 ? 7 : 5;
    const refW = this.patternData.size * refCellSize;
    const refX = w / 2 - refW / 2;

    this.add.text(20, refY - 10, '参考图', {
      fontSize: '16px', color: '#9E9E9E', fontFamily: 'Arial'
    }).setOrigin(0, 0.5);

    const refBg = this.add.graphics();
    refBg.fillStyle(0xFFFFFF, 1);
    refBg.fillRect(refX, refY, refW, refW);

    const grid = this.patternData.grid;
    for (let r = 0; r < this.patternData.size; r++) {
      for (let c = 0; c < this.patternData.size; c++) {
        const cx = refX + c * refCellSize;
        const cy = refY + r * refCellSize;
        const colorId = grid[r] ? grid[r][c] : null;
        refBg.fillStyle(colorId ? getColorHexAny(colorId) : 0xF5F5F5, 1);
        refBg.fillRect(cx, cy, refCellSize, refCellSize);
      }
    }
  }

  _createGrid() {
    const w = this.scale.width;
    const pattern = this.patternData;
    const cellSize = pattern.size === 12 ? 50 : pattern.size === 16 ? 38 : pattern.size === 24 ? 28 : pattern.size === 32 ? 21 : 14;
    const gridW = pattern.size * cellSize;
    const gridX = (w - gridW) / 2;
    const gridY = 175;

    // 木框边框
    const frame = this.add.graphics();
    const pad = 6;
    frame.fillStyle(0xD4A86A, 1);
    frame.fillRoundedRect(gridX - pad, gridY - pad, gridW + pad * 2, gridW + pad * 2, 4);
    frame.fillStyle(0xE0B878, 1);
    frame.fillRoundedRect(gridX - pad + 2, gridY - pad + 2, gridW + pad * 2 - 4, gridW + pad * 2 - 4, 3);

    this.beadGrid = new BeadGrid(this, gridX, gridY, {
      rows: pattern.size,
      cols: pattern.size,
      cellSize: cellSize,
      patternGrid: pattern.grid
    });
  }

  _createSubmitButton() {
    const w = this.scale.width;
    const h = this.scale.height;

    // 大按钮放在网格下方、调色板上方
    const btnY = h - 160;
    const btnW = w - 40;

    // 按钮高光
    const hl = this.add.graphics().setDepth(20);
    hl.fillStyle(0xFFFFFF, 0.2);
    hl.fillRoundedRect(w / 2 - btnW / 2 + 6, btnY - 24, btnW - 12, 24, 10);

    this.submitBtn = this.add.rectangle(w / 2, btnY, btnW, 56, 0xFF6B8A)
      .setInteractive({ useHandCursor: true }).setDepth(20);

    this.add.text(w / 2, btnY, '完成拼豆，开始熨烫 →', {
      fontSize: '24px', color: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5).setDepth(20);

    this.submitBtn.on('pointerdown', () => {
      this._goToIroning();
    });

    this.submitBtn.on('pointerover', () => this.submitBtn.setFillStyle(0xFF8DA1));
    this.submitBtn.on('pointerout', () => this.submitBtn.setFillStyle(0xFF6B8A));
  }

  _createPalette() {
    const w = this.scale.width;
    const h = this.scale.height;
    const gameState = this.registry.get('gameState');

    // 照片模式：只显示照片用到的颜色
    let allColors;
    if (this.orderData.photoColors && this.orderData.photoColors.length > 0) {
      allColors = this.orderData.photoColors;
    } else {
      const ownedColors = gameState ? gameState.ownedColors : getBaseColorIds();
      const pattern = this.patternData;
      const patternColors = new Set();
      for (let r = 0; r < pattern.size; r++) {
        for (let c = 0; c < pattern.size; c++) {
          if (pattern.grid[r] && pattern.grid[r][c]) {
            patternColors.add(pattern.grid[r][c]);
          }
        }
      }
      const paletteColors = sortColorsByHue(
        [...patternColors].filter(c => ownedColors.includes(c))
      );
      const otherColors = sortColorsByHue(
        ownedColors.filter(c => !paletteColors.includes(c))
      );
      allColors = [...paletteColors, ...otherColors];
    }

    this.colorPalette = new ColorPalette(this, w / 2, h - 80, {
      colorIds: allColors,
      onSelect: (colorId) => {
        if (this.beadGrid) this.beadGrid.setSelectedColor(colorId);
      }
    });

    if (allColors.length > 0) {
      this.colorPalette.setSelected(allColors[0]);
      this.beadGrid.setSelectedColor(allColors[0]);
    }
  }

  _createActions() {
    const w = this.scale.width;
    const h = this.scale.height;
    const btnY = h - 35;

    const buttons = [
      { text: ' 撤回', x: 80, action: () => this.beadGrid.undo() },
      { text: ' 清空', x: 210, action: () => this.beadGrid.clearAll() },
      { text: ' 查漏', x: 410, action: () => this.beadGrid.checkMissing() },
      { text: ' 纠错', x: 550, action: () => this.beadGrid.checkWrong() }
    ];

    buttons.forEach(btn => {
      const bg = this.add.rectangle(btn.x, btnY, 110, 36, 0xFFF0E6, 1)
        .setStrokeStyle(1.5, 0xE8D5C4, 1)
        .setInteractive({ useHandCursor: true });

      const txt = this.add.text(btn.x, btnY, btn.text, {
        fontSize: '17px', color: '#8D6E63', fontFamily: 'Arial'
      }).setOrigin(0.5).setInteractive({ useHandCursor: true });

      bg.on('pointerdown', btn.action);
      txt.on('pointerdown', btn.action);

      const hoverIn = () => bg.setFillStyle(0xFFE0D0, 1);
      const hoverOut = () => bg.setFillStyle(0xFFF0E6, 1);
      bg.on('pointerover', hoverIn);
      bg.on('pointerout', hoverOut);
      txt.on('pointerover', hoverIn);
      txt.on('pointerout', hoverOut);
    });
  }

  _goToIroning() {
    if (this._submitted) return;
    this._submitted = true;

    try {
      AUDIO.playSubmit();
      const result = this.beadGrid.compare();
      const beadScore = calculateScore(result, this.orderData.reward);
      this.scene.start('IronScene', {
        order: this.orderData,
        beadScore: beadScore,
        compareResult: result
      });
    } catch (e) {
      console.error(e);
      this._submitted = false;
    }
  }
}
