class ColorPalette {
  constructor(scene, x, y, config) {
    this.scene = scene;
    this.x = x;
    this.y = y;
    this.colorIds = config.colorIds || [];
    this.onSelect = config.onSelect || (() => {});
    this.selectedColor = null;
    this.colorCircles = [];

    this.DOT = 36;
    this.GAP = 10;
    this.STEP = this.DOT + this.GAP;
    this.VISIBLE_W = 560;
    this.scrollX = 0;
    this.maxScroll = 0;

    this.container = scene.add.container(x, y);
    this._build();
  }

  _build() {
    const totalW = this.colorIds.length * this.STEP - this.GAP;
    this.maxScroll = Math.max(0, totalW - this.VISIBLE_W);
    const needScroll = this.maxScroll > 0;

    // 遮罩（可视区域）
    const maskGfx = this.scene.make.graphics({ add: false });
    maskGfx.fillStyle(0xFFFFFF, 1);
    maskGfx.fillRect(
      this.x - this.VISIBLE_W / 2,
      this.y - 30,
      this.VISIBLE_W,
      60
    );
    const mask = maskGfx.createGeometryMask();

    // 可滚动的内层容器
    this.innerContainer = this.scene.add.container(0, 0);
    this.innerContainer.setMask(mask);
    this.container.add(this.innerContainer);

    // 颜色圆点 — 从可视区域左边缘开始排列
    const startX = -this.VISIBLE_W / 2 + this.DOT / 2;

    this.colorIds.forEach((colorId, i) => {
      const cx = startX + i * this.STEP;
      const colorHex = getColorHexAny(colorId);

      // 阴影
      const shadow = this.scene.add.circle(cx + 1, 1, this.DOT / 2, 0x000000, 0.15);
      this.innerContainer.add(shadow);

      // 主圆点
      const circle = this.scene.add.circle(cx, 0, this.DOT / 2, colorHex, 1);
      circle.setInteractive({ useHandCursor: true });
      this.innerContainer.add(circle);
      this.colorCircles.push({ circle, colorId, baseX: cx });

      // 高光
      const highlight = this.scene.add.circle(cx - 4, -4, this.DOT / 6, 0xFFFFFF, 0.3);
      this.innerContainer.add(highlight);

      circle.on('pointerdown', () => {
        this.setSelected(colorId);
        this.onSelect(colorId);
      });

      circle.on('pointerover', () => {
        this.scene.tweens.add({
          targets: circle,
          scaleX: 1.15, scaleY: 1.15,
          duration: 100
        });
      });

      circle.on('pointerout', () => {
        if (this.selectedColor !== colorId) {
          this.scene.tweens.add({
            targets: circle,
            scaleX: 1, scaleY: 1,
            duration: 100
          });
        }
      });
    });

    // 左右箭头按钮
    if (needScroll) {
      this._createArrows();
      this._addSwipeSupport();
    }
  }

  _createArrows() {
    const arrowY = 0;
    const arrowX = this.VISIBLE_W / 2 + 28;

    // 右箭头
    const rightBg = this.scene.add.circle(arrowX, arrowY, 16, 0xFFFFFF, 0.85)
      .setStrokeStyle(1.5, 0xCCCCCC, 1)
      .setInteractive({ useHandCursor: true });
    this.container.add(rightBg);

    const rightTxt = this.scene.add.text(arrowX, arrowY, '▶', {
      fontSize: '14px', color: '#888888', fontFamily: 'Arial'
    }).setOrigin(0.5);
    this.container.add(rightTxt);

    rightBg.on('pointerdown', () => this._scrollBy(-3));

    // 左箭头
    const leftX = -this.VISIBLE_W / 2 - 28;
    const leftBg = this.scene.add.circle(leftX, arrowY, 16, 0xFFFFFF, 0.85)
      .setStrokeStyle(1.5, 0xCCCCCC, 1)
      .setInteractive({ useHandCursor: true });
    this.container.add(leftBg);

    const leftTxt = this.scene.add.text(leftX, arrowY, '◀', {
      fontSize: '14px', color: '#888888', fontFamily: 'Arial'
    }).setOrigin(0.5);
    this.container.add(leftTxt);

    leftBg.on('pointerdown', () => this._scrollBy(3));
  }

  _addSwipeSupport() {
    let dragStartX = 0;
    let dragStartScroll = 0;
    let dragging = false;

    const hitArea = this.scene.add.rectangle(0, 0, this.VISIBLE_W, 56, 0xFFFFFF, 0)
      .setInteractive();
    // 放在内层容器之前，确保颜色圆点在 hitArea 上层接收点击
    this.container.addAt(hitArea, 0);

    hitArea.on('pointerdown', (pointer) => {
      dragStartX = pointer.x;
      dragStartScroll = this.scrollX;
      dragging = true;
    });

    this.scene.input.on('pointermove', (pointer) => {
      if (!dragging) return;
      const dx = pointer.x - dragStartX;
      this._setScroll(dragStartScroll + dx, false);
    });

    this.scene.input.on('pointerup', () => {
      dragging = false;
    });
  }

  _scrollBy(steps) {
    const target = this.scrollX + steps * this.STEP;
    this._setScroll(target, true);
  }

  _setScroll(targetX, animate) {
    this.scrollX = Phaser.Math.Clamp(targetX, -this.maxScroll, 0);

    if (animate) {
      this.scene.tweens.add({
        targets: this.innerContainer,
        x: this.scrollX,
        duration: 200,
        ease: 'Power2'
      });
    } else {
      this.innerContainer.x = this.scrollX;
    }
  }

  setSelected(colorId) {
    if (this.selectedColor) {
      const old = this._findCircle(this.selectedColor);
      if (old) {
        this.scene.tweens.add({
          targets: old,
          scaleX: 1, scaleY: 1,
          duration: 100
        });
      }
    }

    this.selectedColor = colorId;

    const circle = this._findCircle(colorId);
    if (circle) {
      this.scene.tweens.add({
        targets: circle,
        scaleX: 1.25, scaleY: 1.25,
        duration: 100
      });
    }
  }

  getSelected() {
    return this.selectedColor;
  }

  _findCircle(colorId) {
    const entry = this.colorCircles.find(c => c.colorId === colorId);
    return entry ? entry.circle : null;
  }

  destroy() {
    this.container.destroy();
  }
}
