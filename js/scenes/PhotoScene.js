class PhotoScene extends Phaser.Scene {
  constructor() {
    super('PhotoScene');
  }

  create() {
    this.cameras.main.setBackgroundColor('#FFF5EE');
    const w = this.scale.width;
    const h = this.scale.height;

    this.photoImage = null;
    this.photoCanvas = null;
    this.generatedPattern = null;
    this.gridSize = 24;

    // 标题
    this.add.text(w / 2, 40, '照片拼豆', {
      fontSize: '30px', color: '#6D4C41', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5, 0);

    this.add.text(20, 20, '← 返回', {
      fontSize: '20px', color: '#8D6E63', fontFamily: 'Arial'
    }).setOrigin(0, 0).setInteractive({ useHandCursor: true })
      .on('pointerdown', () => { AUDIO.playButtonClick(); this.scene.start('MenuScene'); });

    this.add.text(w / 2, 80, '上传照片，自动生成拼豆图纸', {
      fontSize: '16px', color: '#BCAAA4', fontFamily: 'Arial'
    }).setOrigin(0.5, 0);

    // 尺寸选择
    this._createSizeSelector(w);
    // 上传按钮
    this._createUploadButton(w);
    // 预览区域
    this.statusText = this.add.text(w / 2, 500, '请选择一张照片', {
      fontSize: '18px', color: '#BCAAA4', fontFamily: 'Arial'
    }).setOrigin(0.5);
  }

  _createSizeSelector(w) {
    this.add.text(w / 2, 125, '选择底板大小：', {
      fontSize: '18px', color: '#6D4C41', fontFamily: 'Arial'
    }).setOrigin(0.5, 0);

    const sizes = [
      { label: '16×16', value: 16, x: w / 2 - 160 },
      { label: '24×24', value: 24, x: w / 2 - 55 },
      { label: '32×32', value: 32, x: w / 2 + 50 },
      { label: '48×48', value: 48, x: w / 2 + 155 }
    ];

    this.sizeBtns = [];
    sizes.forEach(s => {
      const bg = this.add.rectangle(s.x, 165, 95, 38, s.value === 24 ? 0xFF6B8A : 0xFFFFFF)
        .setStrokeStyle(1.5, 0xDDDDDD).setInteractive({ useHandCursor: true });
      const txt = this.add.text(s.x, 165, s.label, {
        fontSize: '16px', color: s.value === 16 ? '#FFFFFF' : '#888888', fontFamily: 'Arial'
      }).setOrigin(0.5);

      bg.on('pointerdown', () => {
        AUDIO.playButtonClick();
        this.gridSize = s.value;
        this.sizeBtns.forEach(b => {
          b.bg.setFillStyle(b.value === s.value ? 0xFF6B8A : 0xFFFFFF);
          b.txt.setColor(b.value === s.value ? '#FFFFFF' : '#888888');
        });
        if (this.photoImage) this._generatePattern();
      });

      this.sizeBtns.push({ bg, txt, value: s.value });
    });
  }

  _createUploadButton(w) {
    const btn = this.add.rectangle(w / 2, 220, 240, 56, 0xFF6B8A).setInteractive({ useHandCursor: true });
    this.add.text(w / 2, 220, '📷 选择照片', {
      fontSize: '22px', color: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5);

    btn.on('pointerdown', () => {
      AUDIO.playButtonClick();
      window._douyinChooseImage((result) => {
        // 抖音返回临时路径，浏览器返回base64
        if (result.startsWith('data:')) {
          const img = new Image();
          img.onload = () => { this.photoImage = img; this._generatePattern(); };
          img.src = result;
        } else {
          // 抖音文件路径
          const img = new Image();
          img.onload = () => { this.photoImage = img; this._generatePattern(); };
          img.src = result;
        }
      });
    });
    btn.on('pointerover', () => btn.setFillStyle(0xFF8DA1));
    btn.on('pointerout', () => btn.setFillStyle(0xFF6B8A));
  }

  _generatePattern() {
    const size = this.gridSize;
    // 创建离屏canvas缩放图片
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(this.photoImage, 0, 0, size, size);
    this.photoCanvas = canvas;

    // 提取像素并映射到拼豆颜色
    const imageData = ctx.getImageData(0, 0, size, size);
    const grid = [];

    for (let r = 0; r < size; r++) {
      grid[r] = [];
      for (let c = 0; c < size; c++) {
        const idx = (r * size + c) * 4;
        const pr = imageData.data[idx];
        const pg = imageData.data[idx + 1];
        const pb = imageData.data[idx + 2];
        const pa = imageData.data[idx + 3];

        if (pa < 50) {
          grid[r][c] = null;
        } else {
          grid[r][c] = this._findClosestColor(pr, pg, pb);
        }
      }
    }

    // 收集用到的颜色并生成纹理
    const usedColors = new Set();
    for (let r = 0; r < size; r++)
      for (let c = 0; c < size; c++)
        if (grid[r][c]) usedColors.add(grid[r][c]);

    usedColors.forEach(cid => generateBeadTextureForColor(this, cid));

    this.generatedPattern = { name: '我的照片', size: size, grid: grid };
    this.usedColorIds = [...usedColors];
    this._drawPreview();
  }

  _findClosestColor(r, g, b) {
    return findClosestExtendedColor(r, g, b);
  }

  _drawPreview() {
    // 彻底清除旧预览
    if (this.previewGfx) { this.previewGfx.destroy(); this.previewGfx = null; }
    if (this.startBtn) { this.startBtn.destroy(); this.startTxt.destroy(); this.startBtn = null; }
    if (this.previewBg) { this.previewBg.destroy(); this.previewBg = null; }

    const w = this.scale.width;
    const pattern = this.generatedPattern;
    const maxPreview = Math.min(320, w - 60);
    const previewCell = Math.max(3, Math.floor(maxPreview / pattern.size));
    const previewW = pattern.size * previewCell;
    const px = w / 2 - previewW / 2;
    const py = 280;

    // 白色背景
    this.previewBg = this.add.rectangle(w / 2, py + previewW / 2, previewW + 12, previewW + 12, 0xFFFFFF)
      .setStrokeStyle(2, 0xE8D5C4, 0.6);

    this.previewGfx = this.add.graphics();

    for (let r = 0; r < pattern.size; r++) {
      for (let c = 0; c < pattern.size; c++) {
        const colorId = pattern.grid[r][c];
        if (colorId) {
          this.previewGfx.fillStyle(getColorHexAny(colorId), 1);
          this.previewGfx.fillCircle(
            px + c * previewCell + previewCell / 2,
            py + r * previewCell + previewCell / 2,
            previewCell / 2 - 1
          );
        }
      }
    }

    this.statusText.setText('图纸已生成！点击下方按钮开始制作');

    // 开始制作按钮
    const btnY = py + previewW + 50;
    this.startBtn = this.add.rectangle(w / 2, btnY, 260, 56, 0xFF6B8A).setInteractive({ useHandCursor: true });
    this.startTxt = this.add.text(w / 2, btnY, '开始制作', {
      fontSize: '22px', color: '#FFFFFF', fontFamily: 'Arial', fontStyle: 'bold'
    }).setOrigin(0.5);

    this.startBtn.on('pointerdown', () => {
      AUDIO.playButtonClick();
      const fakeOrder = {
        id: 'order_photo',
        customerId: 'rabbit',
        customerName: '自定义',
        itemName: '我的照片',
        difficulty: this.gridSize <= 16 ? 1 : this.gridSize <= 24 ? 2 : 3,
        patternId: '_photo_',
        reward: this.gridSize <= 12 ? 30 : this.gridSize <= 16 ? 60 : 120,
        dialogue: ['这是我自己设计的图案！'],
        praise: ['独一无二的作品！', '真有创意！', '还不错～', '还需要练习...'],
        photoColors: this.usedColorIds
      };
      // 临时注册图案
      PATTERNS['_photo_'] = this.generatedPattern;
      this.scene.start('CraftScene', { order: fakeOrder });
    });
  }
}
