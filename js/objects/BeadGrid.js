class BeadGrid {
  constructor(scene, x, y, config) {
    this.scene = scene;
    this.x = x;
    this.y = y;
    this.rows = config.rows;
    this.cols = config.cols;
    this.cellSize = config.cellSize;
    this.patternGrid = config.patternGrid || null;
    this.selectedColor = config.defaultColor || null;

    this.playerGrid = [];
    this.beadSprites = [];
    this.history = [];
    this.container = scene.add.container(x, y);

    this._initGrid();
    this._drawBackground();
  }

  _initGrid() {
    for (let r = 0; r < this.rows; r++) {
      this.playerGrid[r] = new Array(this.cols).fill(null);
      this.beadSprites[r] = new Array(this.cols).fill(null);
    }
  }

  _drawBackground() {
    const w = this.cols * this.cellSize;
    const h = this.rows * this.cellSize;
    const bg = this.scene.add.graphics();

    bg.fillStyle(0xE8E8E8, 1);
    bg.fillRect(0, 0, w, h);

    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const cx = c * this.cellSize;
        const cy = r * this.cellSize;
        const shade = (r + c) % 2 === 0 ? 0xF5F5F5 : 0xEFEFEF;
        bg.fillStyle(shade, 1);
        bg.fillRect(cx, cy, this.cellSize, this.cellSize);

        if (this.patternGrid && this.patternGrid[r] && this.patternGrid[r][c]) {
          const colorHex = getColorHexAny(this.patternGrid[r][c]);
          bg.fillStyle(colorHex, 0.25);
          bg.fillCircle(cx + this.cellSize / 2, cy + this.cellSize / 2, this.cellSize / 2 - 2);
        }
      }
    }

    bg.lineStyle(1, 0xDDDDDD, 1);
    for (let r = 0; r <= this.rows; r++) {
      bg.beginPath();
      bg.moveTo(0, r * this.cellSize);
      bg.lineTo(w, r * this.cellSize);
      bg.strokePath();
    }
    for (let c = 0; c <= this.cols; c++) {
      bg.beginPath();
      bg.moveTo(c * this.cellSize, 0);
      bg.lineTo(c * this.cellSize, h);
      bg.strokePath();
    }

    this.container.add(bg);

    const hitArea = this.scene.add.rectangle(w / 2, h / 2, w, h, 0xFFFFFF, 0)
      .setInteractive();
    this.container.add(hitArea);

    let isDown = false;
    let lastPainted = null;

    hitArea.on('pointerdown', (pointer) => {
      isDown = true;
      lastPainted = null;
      const { row, col } = this._pointerToCell(pointer);
      if (row >= 0 && col >= 0) {
        // 起点有豆子→擦除模式，空格→填充模式
        this._dragMode = this.playerGrid[row][col] ? 'erase' : 'paint';
        this._onCellDrag(row, col);
        lastPainted = row + ',' + col;
      }
    });

    hitArea.on('pointermove', (pointer) => {
      if (!isDown) return;
      const { row, col } = this._pointerToCell(pointer);
      if (row >= 0 && col >= 0) {
        const key = row + ',' + col;
        if (key !== lastPainted) {
          this._onCellDrag(row, col);
          lastPainted = key;
        }
      }
    });

    const onPointerUp = () => {
      isDown = false;
      lastPainted = null;
    };
    this.scene.input.on('pointerup', onPointerUp);

    // 场景关闭时清理监听器，防止残留
    this.scene.events.on('shutdown', () => {
      this.scene.input.off('pointerup', onPointerUp);
    });
  }

  _pointerToCell(pointer) {
    const localX = pointer.x - this.container.x;
    const localY = pointer.y - this.container.y;
    return {
      col: Math.floor(localX / this.cellSize),
      row: Math.floor(localY / this.cellSize)
    };
  }

  _onCellDrag(row, col) {
    if (!this.selectedColor) return;
    const prev = this.playerGrid[row][col];

    if (this._dragMode === 'erase') {
      if (prev === null) return;
      this.history.push({ row, col, prevColor: prev });
      this._placeBead(row, col, null);
    } else {
      if (prev === this.selectedColor) return;
      this.history.push({ row, col, prevColor: prev });
      this._placeBead(row, col, this.selectedColor);
    }
  }

  _onCellClick(row, col) {
    if (!this.selectedColor) return;

    const prev = this.playerGrid[row][col];

    // 点击相同颜色 → 移除豆子（撤销放置）
    if (prev === this.selectedColor) {
      this.history.push({ row, col, prevColor: prev });
      this._placeBead(row, col, null);
      return;
    }

    this.history.push({ row, col, prevColor: prev });
    this._placeBead(row, col, this.selectedColor);
  }

  _placeBead(row, col, colorId) {
    this.playerGrid[row][col] = colorId;

    if (this.beadSprites[row][col]) {
      this.beadSprites[row][col].destroy();
      this.beadSprites[row][col] = null;
    }

    if (colorId === null) {
      AUDIO.playBeadRemove();
      return;
    }

    AUDIO.playBeadPlace();

    const beadKey = 'bead_' + colorId;
    const cx = col * this.cellSize + this.cellSize / 2;
    const cy = row * this.cellSize + this.cellSize / 2;
    const scale = this.cellSize / 32;

    if (this.scene.textures.exists(beadKey)) {
      const sprite = this.scene.add.image(cx, cy, beadKey);
      sprite.setScale(scale);
      this.container.add(sprite);
      this.beadSprites[row][col] = sprite;

      sprite.setScale(0);
      this.scene.tweens.add({
        targets: sprite,
        scaleX: scale,
        scaleY: scale,
        duration: 120,
        ease: 'Back.easeOut'
      });
    }
  }

  setSelectedColor(colorId) {
    this.selectedColor = colorId;
  }

  undo() {
    if (this.history.length === 0) return;
    const action = this.history.pop();
    this._placeBead(action.row, action.col, action.prevColor);
  }

  clearAll() {
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        if (this.playerGrid[r][c] !== null) {
          this.history.push({ row: r, col: c, prevColor: this.playerGrid[r][c] });
          this._placeBead(r, c, null);
        }
      }
    }
  }

  checkMissing() {
    if (!this.patternGrid) return;
    const indicators = [];

    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        if (this.patternGrid[r][c] && !this.playerGrid[r][c]) {
          const cx = c * this.cellSize + this.cellSize / 2;
          const cy = r * this.cellSize + this.cellSize / 2;
          const indicator = this.scene.add.rectangle(cx, cy, this.cellSize - 4, this.cellSize - 4, 0xFF4444, 0.5);
          this.container.add(indicator);
          indicators.push(indicator);
        }
      }
    }

    if (indicators.length > 0) {
      AUDIO.playCheckHint();
      this._flashAndDestroy(indicators);
    }
  }

  checkWrong() {
    if (!this.patternGrid) return;
    const indicators = [];

    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const target = this.patternGrid[r][c];
        const player = this.playerGrid[r][c];

        // 放了豆子但颜色不对，或者不该放豆子的地方放了
        if (player && target && player !== target) {
          const cx = c * this.cellSize + this.cellSize / 2;
          const cy = r * this.cellSize + this.cellSize / 2;
          const indicator = this.scene.add.rectangle(cx, cy, this.cellSize - 4, this.cellSize - 4, 0xFF4444, 0.5);
          this.container.add(indicator);
          indicators.push(indicator);
        } else if (player && !target) {
          const cx = c * this.cellSize + this.cellSize / 2;
          const cy = r * this.cellSize + this.cellSize / 2;
          const indicator = this.scene.add.rectangle(cx, cy, this.cellSize - 4, this.cellSize - 4, 0xFFAA00, 0.5);
          this.container.add(indicator);
          indicators.push(indicator);
        }
      }
    }

    if (indicators.length > 0) {
      AUDIO.playCheckHint();
      this._flashAndDestroy(indicators);
    }
  }

  _flashAndDestroy(items) {
    // 先闪两次
    this.scene.tweens.add({
      targets: items,
      alpha: 0.2,
      duration: 300,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        this.scene.tweens.add({
          targets: items,
          alpha: 0,
          duration: 600,
          onComplete: () => {
            items.forEach(c => c.destroy());
          }
        });
      }
    });
  }

  compare() {
    if (!this.patternGrid) {
      return { totalCells: 0, correctCells: 0, accuracy: 0 };
    }
    return compareGrids(this.playerGrid, this.patternGrid);
  }

  getPlayerGrid() {
    return this.playerGrid;
  }

  destroy() {
    this.container.destroy();
  }
}
