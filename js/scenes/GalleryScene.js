class GalleryScene extends Phaser.Scene {
  constructor() {
    super('GalleryScene');
  }

  create() {
    this.cameras.main.setBackgroundColor('#FFF8EC');
    const w = this.scale.width;
    const h = this.scale.height;

    const gameState = this.registry.get('gameState');
    this.gallery = gameState.gallery || {};
    this.allPatterns = Object.entries(PATTERNS);
    this.playablePatterns = this.allPatterns.filter(([id, p]) =>
      p.grid[0] && p.grid[0].some(c => c !== null)
    );
    this.filter = 'all'; // all | completed | uncompleted | hidden

    // 标题
    this.add.text(w / 2, 40, '作品图鉴', {
      fontSize: '34px', color: '#5D4037', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5, 0).setDepth(5);

    this.add.text(20, 20, '← 返回', {
      fontSize: '22px', color: '#9E9E9E', fontFamily: 'Arial'
    }).setOrigin(0, 0).setInteractive({ useHandCursor: true }).setDepth(5)
      .on('pointerdown', () => { AUDIO.playButtonClick(); this.scene.start('MenuScene'); });

    // 筛选菜单
    this._createFilterBar();

    // 可滚动内容容器
    this.scrollContainer = this.add.container(0, 0).setDepth(1);
    this.scrollY = 0;
    this.cardCols = 3;
    this.cardW = 220; this.cardH = 170; this.gapX = 15; this.gapY = 12;

    // 绘制卡片
    this._renderCards();

    // 滚动交互 - 使用场景级事件更可靠
    let dragY = 0, startScroll = 0, dragging = false;

    this.input.on('pointerdown', (pointer) => {
      dragY = pointer.y;
      startScroll = this.scrollY;
      dragging = true;
    });

    this.input.on('pointermove', (pointer) => {
      if (!dragging) return;
      const dy = pointer.y - dragY;
      if (Math.abs(dy) > 5) {
        this.scrollY = Phaser.Math.Clamp(startScroll + dy, -this.maxScroll, 0);
        this.scrollContainer.y = this.scrollY;
      }
    });

    this.input.on('pointerup', () => { dragging = false; });
  }

  _createFilterBar() {
    const w = this.scale.width;
    const filters = [
      { key: 'all', label: '全部' },
      { key: 'completed', label: '已完成' },
      { key: 'uncompleted', label: '未完成' },
      { key: 'hidden', label: '隐藏' }
    ];
    const btnW = 140, btnH = 38, gap = 14;
    const totalW = filters.length * btnW + (filters.length - 1) * gap;
    const startX = (w - totalW) / 2 + btnW / 2;
    const btnY = 112;

    this.filterBtns = [];

    filters.forEach((f, i) => {
      const cx = startX + i * (btnW + gap);
      const isActive = this.filter === f.key;
      const isDisabled = f.key === 'hidden';

      const bg = this.add.rectangle(cx, btnY, btnW, btnH, isActive ? 0xFF6B8A : 0xFFF0E6)
        .setStrokeStyle(1.5, isActive ? 0xFF6B8A : 0xE8D5C4)
        .setInteractive({ useHandCursor: !isDisabled }).setDepth(5);

      const txt = this.add.text(cx, btnY, f.label, {
        fontSize: '15px',
        color: isDisabled ? '#D0C8C0' : isActive ? '#FFFFFF' : '#8D6E63',
        fontFamily: 'Arial'
      }).setOrigin(0.5).setDepth(5);

      if (!isDisabled) {
        bg.on('pointerdown', () => {
          AUDIO.playButtonClick();
          this.filter = f.key;
          this._renderCards();
          this.filterBtns.forEach(b => {
            b.bg.setFillStyle(b.key === f.key ? 0xFF6B8A : 0xFFF0E6);
            b.bg.setStrokeStyle(1.5, b.key === f.key ? 0xFF6B8A : 0xE8D5C4);
            b.txt.setColor(b.key === f.key ? '#FFFFFF' : '#8D6E63');
          });
        });
      }

      this.filterBtns.push({ key: f.key, bg, txt });
    });
  }

  _renderCards() {
    // 清除旧卡片
    this.scrollContainer.removeAll(true);

    const w = this.scale.width;
    const h = this.scale.height;

    // 筛选图案
    let patterns;
    if (this.filter === 'completed') {
      patterns = this.playablePatterns.filter(([id]) => this.gallery[id]);
    } else if (this.filter === 'uncompleted') {
      patterns = this.playablePatterns.filter(([id]) => !this.gallery[id]);
    } else if (this.filter === 'hidden') {
      patterns = this.allPatterns.filter(([id, p]) =>
        !p.grid[0] || p.grid[0].every(c => c === null)
      );
    } else {
      patterns = this.playablePatterns;
    }

    const startX = (w - (this.cardCols * this.cardW + (this.cardCols - 1) * this.gapX)) / 2 + this.cardW / 2;
    const totalH = Math.ceil(patterns.length / this.cardCols) * (this.cardH + this.gapY) + 160;
    this.maxScroll = Math.max(0, totalH - h + 60);

    if (patterns.length === 0) {
      const emptyText = this.filter === 'hidden' ? '隐藏图鉴暂未开放' : '暂无作品';
      this.add.text(w / 2, h / 2, emptyText, {
        fontSize: '22px', color: '#BDBDBD', fontFamily: 'Arial'
      }).setOrigin(0.5).setDepth(2);
      return;
    }

    patterns.forEach(([patternId, pattern], i) => {
      const col = i % this.cardCols;
      const row = Math.floor(i / this.cardCols);
      const cx = startX + col * (this.cardW + this.gapX);
      const cy = 160 + row * (this.cardH + this.gapY) + this.cardH / 2;
      const record = this.gallery[patternId];
      this._createCard(cx, cy, this.cardW, this.cardH, patternId, pattern, record);
    });
  }

  _createCard(x, y, w, h, patternId, pattern, record) {
    const isUnlocked = !!record;
    const isEmpty = !pattern.grid[0] || pattern.grid[0].every(c => c === null);

    const bg = this.add.graphics();
    // 阴影
    bg.fillStyle(0x000000, 0.06);
    bg.fillRoundedRect(x - w / 2 + 2, y - h / 2 + 3, w, h, 10);
    // 主体
    bg.fillStyle(isUnlocked ? 0xFFFFFF : 0xEEEEEE, 1);
    bg.fillRoundedRect(x - w / 2, y - h / 2, w, h, 10);
    bg.lineStyle(1.5, isUnlocked ? 0xE8D5C4 : 0xDDDDDD, 1);
    bg.strokeRoundedRect(x - w / 2, y - h / 2, w, h, 10);
    this.scrollContainer.add(bg);

    const previewCell = isEmpty ? 8 : Math.max(3, Math.floor(Math.min(80, w - 20) / pattern.size));
    const previewW = pattern.size * previewCell;
    const px = x - previewW / 2;
    const py = y - h / 2 + 12;
    const gfx = this.add.graphics();

    if (isEmpty) {
      gfx.fillStyle(0xDDDDDD, 1);
      gfx.fillRect(px, py, previewW, previewW);
      gfx.fillStyle(0xBBBBBB, 1);
      gfx.fillRect(px + previewW / 2 - 15, py + previewW / 2 - 4, 30, 8);
    } else if (isUnlocked) {
      for (let r = 0; r < pattern.size; r++) {
        for (let c = 0; c < pattern.size; c++) {
          const colorId = pattern.grid[r] ? pattern.grid[r][c] : null;
          gfx.fillStyle(colorId ? getColorHex(colorId) : 0xF5F5F5, 1);
          gfx.fillRect(px + c * previewCell, py + r * previewCell, previewCell, previewCell);
        }
      }
    } else {
      for (let r = 0; r < pattern.size; r++) {
        for (let c = 0; c < pattern.size; c++) {
          const colorId = pattern.grid[r] ? pattern.grid[r][c] : null;
          gfx.fillStyle(colorId ? 0xCCCCCC : 0xEEEEEE, 1);
          gfx.fillRect(px + c * previewCell, py + r * previewCell, previewCell, previewCell);
        }
      }
    }
    this.scrollContainer.add(gfx);

    const nameY = py + previewW + 10;
    this.scrollContainer.add(this.add.text(x, nameY, isEmpty ? '???' : pattern.name, {
      fontSize: '16px', color: isUnlocked ? '#5D4037' : '#BDBDBD',
      fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5, 0));

    const subY = nameY + 22;
    if (isUnlocked) {
      const stars = '★'.repeat(record.bestStars) + '☆'.repeat(3 - record.bestStars);
      this.scrollContainer.add(this.add.text(x, subY, stars, {
        fontSize: '13px', color: '#FFB300', fontFamily: 'Arial'
      }).setOrigin(0.5, 0));
    } else if (isEmpty) {
      this.scrollContainer.add(this.add.text(x, subY, '敬请期待', {
        fontSize: '12px', color: '#CCCCCC', fontFamily: 'Arial'
      }).setOrigin(0.5, 0));
    } else {
      this.scrollContainer.add(this.add.text(x, subY, '未解锁', {
        fontSize: '12px', color: '#CCCCCC', fontFamily: 'Arial'
      }).setOrigin(0.5, 0));
    }
  }
}
