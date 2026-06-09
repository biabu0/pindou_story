class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  create() {
    const { width, height } = this.scale;
    this.cameras.main.setBackgroundColor('#FFF0F0');

    const statusText = this.add.text(width / 2, height / 2, '加载中...', {
      fontSize: '28px',
      color: '#5D4037',
      fontFamily: 'Arial'
    }).setOrigin(0.5);

    this.time.delayedCall(100, () => {
      this.generateBeadTextures();
      statusText.setText('正在准备角色...');
      this.generateNpcTextures();
      statusText.setText('正在准备工具...');
      this.generateUiTextures();
      statusText.setText('准备好了！');
      this.time.delayedCall(200, () => {
        this.scene.start('MenuScene');
      });
    });
  }

  generateBeadTextures() {
    const beadSize = 32;
    // 生成所有颜色（基础+扩展）的豆子纹理
    const colors = COLOR_LIST;

    colors.forEach(c => {
      const g = this.make.graphics({ add: false });

      // 阴影
      g.fillStyle(0x000000, 0.1);
      g.fillCircle(beadSize / 2 + 1, beadSize / 2 + 1, beadSize / 2 - 1);

      // 主体
      g.fillStyle(c.hex, 1);
      g.fillCircle(beadSize / 2, beadSize / 2, beadSize / 2 - 1);

      // 高光（左上方浅色椭圆）
      const lighter = Phaser.Display.Color.IntegerToColor(c.hex);
      lighter.lighten(30);
      g.fillStyle(lighter.color, 0.5);
      g.fillCircle(beadSize / 2 - 4, beadSize / 2 - 4, beadSize / 4);

      g.generateTexture('bead_' + c.id, beadSize, beadSize);
      g.destroy();
    });
  }

  generateNpcTextures() {
    this.createRabbitTexture();
    this.createCatTexture();
    this.createBearTexture();
    this.createFoxTexture();
    this.createOwlTexture();
    this.createDogTexture();
    this.createPenguinTexture();
  }

  createRabbitTexture() {
    const size = 128;
    const g = this.make.graphics({ add: false });
    const cx = size / 2, cy = size / 2;

    // 耳朵
    g.fillStyle(0xFFE0E0, 1);
    g.fillEllipse(cx - 16, cy - 40, 22, 50);
    g.fillEllipse(cx + 16, cy - 40, 22, 50);
    // 耳朵内部
    g.fillStyle(0xFFB0B0, 1);
    g.fillEllipse(cx - 16, cy - 38, 12, 32);
    g.fillEllipse(cx + 16, cy - 38, 12, 32);

    // 脸
    g.fillStyle(0xFFFFFF, 1);
    g.fillCircle(cx, cy + 4, 42);

    // 眼睛
    g.fillStyle(0x333333, 1);
    g.fillCircle(cx - 14, cy - 4, 5);
    g.fillCircle(cx + 14, cy - 4, 5);
    // 眼睛高光
    g.fillStyle(0xFFFFFF, 1);
    g.fillCircle(cx - 12, cy - 6, 2);
    g.fillCircle(cx + 16, cy - 6, 2);

    // 腮红
    g.fillStyle(0xFFB0B0, 0.5);
    g.fillEllipse(cx - 22, cy + 6, 14, 8);
    g.fillEllipse(cx + 22, cy + 6, 14, 8);

    // 鼻子
    g.fillStyle(0xFF8888, 1);
    g.fillCircle(cx, cy + 4, 4);

    // 嘴
    g.lineStyle(2, 0xCC8888, 0.8);
    g.beginPath();
    g.moveTo(cx - 6, cy + 12);
    g.lineTo(cx, cy + 8);
    g.lineTo(cx + 6, cy + 12);
    g.strokePath();

    g.generateTexture('npc_rabbit', size, size);
    g.destroy();
  }

  createCatTexture() {
    const size = 128;
    const g = this.make.graphics({ add: false });
    const cx = size / 2, cy = size / 2;

    // 耳朵（三角用椭圆近似）
    g.fillStyle(0x5D4E37, 1);
    g.fillTriangle(cx - 36, cy - 20, cx - 14, cy - 50, cx - 6, cy - 20);
    g.fillTriangle(cx + 6, cy - 20, cx + 14, cy - 50, cx + 36, cy - 20);
    // 耳朵内部
    g.fillStyle(0xF5DEB3, 1);
    g.fillTriangle(cx - 28, cy - 24, cx - 16, cy - 44, cx - 10, cy - 24);
    g.fillTriangle(cx + 10, cy - 24, cx + 16, cy - 44, cx + 28, cy - 24);

    // 脸
    g.fillStyle(0x8D7B6A, 1);
    g.fillCircle(cx, cy + 6, 40);

    // 眼睛（黄色大眼）
    g.fillStyle(0xFFD700, 1);
    g.fillEllipse(cx - 14, cy - 2, 18, 16);
    g.fillEllipse(cx + 14, cy - 2, 18, 16);
    // 瞳孔
    g.fillStyle(0x333333, 1);
    g.fillEllipse(cx - 14, cy - 2, 8, 14);
    g.fillEllipse(cx + 14, cy - 2, 8, 14);

    // 鼻子
    g.fillStyle(0xFFB0B0, 1);
    g.fillCircle(cx, cy + 8, 4);

    // 胡须
    g.lineStyle(1.5, 0xCCBBAA, 0.7);
    for (let side = -1; side <= 1; side += 2) {
      for (let dy = -3; dy <= 3; dy += 3) {
        g.beginPath();
        g.moveTo(cx + side * 8, cy + 8 + dy);
        g.lineTo(cx + side * 28, cy + 4 + dy);
        g.strokePath();
      }
    }

    g.generateTexture('npc_cat', size, size);
    g.destroy();
  }

  createBearTexture() {
    const size = 128;
    const g = this.make.graphics({ add: false });
    const cx = size / 2, cy = size / 2;

    // 耳朵（半圆）
    g.fillStyle(0x8B6914, 1);
    g.fillCircle(cx - 24, cy - 28, 18);
    g.fillCircle(cx + 24, cy - 28, 18);
    g.fillStyle(0xD4A854, 1);
    g.fillCircle(cx - 24, cy - 28, 10);
    g.fillCircle(cx + 24, cy - 28, 10);

    // 脸
    g.fillStyle(0xA0702A, 1);
    g.fillCircle(cx, cy + 8, 44);

    // 口鼻区域
    g.fillStyle(0xD4A854, 1);
    g.fillEllipse(cx, cy + 18, 32, 24);

    // 眼睛
    g.fillStyle(0x333333, 1);
    g.fillCircle(cx - 16, cy - 4, 6);
    g.fillCircle(cx + 16, cy - 4, 6);
    g.fillStyle(0xFFFFFF, 1);
    g.fillCircle(cx - 14, cy - 6, 2);
    g.fillCircle(cx + 18, cy - 6, 2);

    // 鼻子
    g.fillStyle(0x5D3A1A, 1);
    g.fillEllipse(cx, cy + 10, 14, 10);

    g.generateTexture('npc_bear', size, size);
    g.destroy();
  }

  createFoxTexture() {
    const size = 128;
    const g = this.make.graphics({ add: false });
    const cx = size / 2, cy = size / 2;

    // 大耳朵（三角形）
    g.fillStyle(0xE87830, 1);
    g.fillTriangle(cx - 38, cy - 10, cx - 14, cy - 55, cx - 4, cy - 10);
    g.fillTriangle(cx + 4, cy - 10, cx + 14, cy - 55, cx + 38, cy - 10);
    // 耳朵内部
    g.fillStyle(0xFFF0E0, 1);
    g.fillTriangle(cx - 30, cy - 14, cx - 15, cy - 45, cx - 8, cy - 14);
    g.fillTriangle(cx + 8, cy - 14, cx + 15, cy - 45, cx + 30, cy - 14);

    // 脸（略尖）
    g.fillStyle(0xF4943C, 1);
    g.fillCircle(cx, cy + 6, 38);

    // 脸颊白色
    g.fillStyle(0xFFF5E8, 1);
    g.fillEllipse(cx, cy + 24, 36, 26);

    // 眼睛（眯眯眼，淘气）
    g.fillStyle(0x333333, 1);
    g.fillEllipse(cx - 14, cy - 2, 8, 4);
    g.fillEllipse(cx + 14, cy - 2, 8, 4);

    // 腮红
    g.fillStyle(0xFF8866, 0.4);
    g.fillEllipse(cx - 20, cy + 10, 12, 8);
    g.fillEllipse(cx + 20, cy + 10, 12, 8);

    // 鼻子
    g.fillStyle(0x5D3A1A, 1);
    g.fillCircle(cx, cy + 6, 4);

    g.generateTexture('npc_fox', size, size);
    g.destroy();
  }

  createOwlTexture() {
    const size = 128;
    const g = this.make.graphics({ add: false });
    const cx = size / 2, cy = size / 2;

    // 身体
    g.fillStyle(0x8D6E63, 1);
    g.fillEllipse(cx, cy + 10, 55, 50);

    // 头
    g.fillStyle(0xA1887F, 1);
    g.fillCircle(cx, cy - 10, 38);

    // 眼眶
    g.fillStyle(0xFFF8E1, 1);
    g.fillCircle(cx - 14, cy - 14, 16);
    g.fillCircle(cx + 14, cy - 14, 16);

    // 眼珠
    g.fillStyle(0xFFB300, 1);
    g.fillCircle(cx - 14, cy - 14, 8);
    g.fillCircle(cx + 14, cy - 14, 8);
    g.fillStyle(0x333333, 1);
    g.fillCircle(cx - 14, cy - 14, 4);
    g.fillCircle(cx + 14, cy - 14, 4);

    // 喙
    g.fillStyle(0xFFB300, 1);
    g.fillTriangle(cx - 6, cy + 2, cx + 6, cy + 2, cx, cy + 14);

    // 眼镜框
    g.lineStyle(3, 0x5D4037, 1);
    g.strokeCircle(cx - 14, cy - 14, 16);
    g.strokeCircle(cx + 14, cy - 14, 16);
    g.beginPath();
    g.moveTo(cx - 2, cy - 14);
    g.lineTo(cx + 2, cy - 14);
    g.strokePath();

    g.generateTexture('npc_owl', size, size);
    g.destroy();
  }

  createDogTexture() {
    const size = 128;
    const g = this.make.graphics({ add: false });
    const cx = size / 2, cy = size / 2;

    // 脸（橙色柴犬）
    g.fillStyle(0xF4943C, 1);
    g.fillCircle(cx, cy + 4, 42);

    // 白色脸颊
    g.fillStyle(0xFFF5E8, 1);
    g.fillEllipse(cx, cy + 22, 38, 28);

    // 耳朵（三角形）
    g.fillStyle(0xE87830, 1);
    g.fillTriangle(cx - 34, cy - 14, cx - 16, cy - 52, cx - 2, cy - 14);
    g.fillTriangle(cx + 2, cy - 14, cx + 16, cy - 52, cx + 34, cy - 14);

    // 眼睛
    g.fillStyle(0x333333, 1);
    g.fillCircle(cx - 12, cy - 4, 6);
    g.fillCircle(cx + 12, cy - 4, 6);
    g.fillStyle(0xFFFFFF, 1);
    g.fillCircle(cx - 10, cy - 6, 2);
    g.fillCircle(cx + 14, cy - 6, 2);

    // 眉毛（柴犬特征）
    g.fillStyle(0xFFF5E8, 1);
    g.fillEllipse(cx - 12, cy - 14, 14, 6);
    g.fillEllipse(cx + 12, cy - 14, 14, 6);

    // 鼻子
    g.fillStyle(0x5D3A1A, 1);
    g.fillEllipse(cx, cy + 8, 14, 10);

    // 嘴（微笑）
    g.lineStyle(2, 0x5D3A1A, 0.6);
    g.beginPath();
    g.moveTo(cx - 10, cy + 18);
    g.lineTo(cx, cy + 14);
    g.lineTo(cx + 10, cy + 18);
    g.strokePath();

    g.generateTexture('npc_dog', size, size);
    g.destroy();
  }

  createPenguinTexture() {
    const size = 128;
    const g = this.make.graphics({ add: false });
    const cx = size / 2, cy = size / 2;

    // 身体（深蓝黑）
    g.fillStyle(0x37474F, 1);
    g.fillEllipse(cx, cy + 16, 50, 56);

    // 白肚子
    g.fillStyle(0xECEFF1, 1);
    g.fillEllipse(cx, cy + 14, 32, 42);

    // 头
    g.fillStyle(0x263238, 1);
    g.fillCircle(cx, cy - 18, 32);

    // 白色脸区域
    g.fillStyle(0xECEFF1, 1);
    g.fillEllipse(cx, cy - 10, 38, 22);

    // 眼睛
    g.fillStyle(0xFFFFFF, 1);
    g.fillCircle(cx - 10, cy - 20, 8);
    g.fillCircle(cx + 10, cy - 20, 8);
    g.fillStyle(0x333333, 1);
    g.fillCircle(cx - 10, cy - 20, 4);
    g.fillCircle(cx + 10, cy - 20, 4);

    // 喙
    g.fillStyle(0xFFB300, 1);
    g.fillTriangle(cx - 6, cy - 12, cx + 6, cy - 12, cx, cy - 2);

    // 脚
    g.fillStyle(0xFFB300, 1);
    g.fillEllipse(cx - 14, cy + 44, 18, 10);
    g.fillEllipse(cx + 14, cy + 44, 18, 10);

    // 领结
    g.fillStyle(0xE74C3C, 1);
    g.fillTriangle(cx, cy + 12, cx - 14, cy + 4, cx - 14, cy + 20);
    g.fillTriangle(cx, cy + 12, cx + 14, cy + 4, cx + 14, cy + 20);
    g.fillCircle(cx, cy + 12, 5);

    g.generateTexture('npc_penguin', size, size);
    g.destroy();
  }

  createSakuraRabbitTexture() {
    const size = 128;
    const g = this.make.graphics({ add: false });
    const cx = size / 2, cy = size / 2;
    g.fillStyle(0xFFE0E0, 1);
    g.fillEllipse(cx - 16, cy - 36, 20, 44);
    g.fillEllipse(cx + 16, cy - 36, 20, 44);
    g.fillStyle(0xFFB0B0, 1);
    g.fillEllipse(cx - 16, cy - 34, 10, 28);
    g.fillEllipse(cx + 16, cy - 34, 10, 28);
    g.fillStyle(0xFFB7C5, 1);
    for (let a = 0; a < 5; a++) {
      const angle = (a * Math.PI * 2) / 5 - Math.PI / 2;
      g.fillCircle(cx + 20 + Math.cos(angle) * 8, cy - 40 + Math.sin(angle) * 8, 3);
    }
    g.fillStyle(0xFFFFFF, 1);
    g.fillCircle(cx, cy + 4, 40);
    g.fillStyle(0x333333, 1);
    g.fillCircle(cx - 12, cy - 2, 6);
    g.fillCircle(cx + 12, cy - 2, 6);
    g.fillStyle(0xFFFFFF, 1);
    g.fillCircle(cx - 10, cy - 4, 3);
    g.fillCircle(cx + 14, cy - 4, 3);
    g.fillStyle(0xFFB0B0, 0.5);
    g.fillEllipse(cx - 20, cy + 8, 14, 8);
    g.fillEllipse(cx + 20, cy + 8, 14, 8);
    g.fillStyle(0xCC8888, 1);
    g.fillCircle(cx, cy + 8, 3);
    g.generateTexture('npc_sakura', size, size);
    g.destroy();
  }

  createPandaTexture() {
    const size = 128;
    const g = this.make.graphics({ add: false });
    const cx = size / 2, cy = size / 2;
    g.fillStyle(0x333333, 1);
    g.fillCircle(cx - 22, cy - 30, 16);
    g.fillCircle(cx + 22, cy - 30, 16);
    g.fillStyle(0xFFFFFF, 1);
    g.fillCircle(cx, cy + 6, 44);
    g.fillStyle(0x333333, 1);
    g.fillEllipse(cx - 16, cy - 2, 20, 16);
    g.fillEllipse(cx + 16, cy - 2, 20, 16);
    g.fillStyle(0xFFFFFF, 1);
    g.fillCircle(cx - 16, cy - 4, 7);
    g.fillCircle(cx + 16, cy - 4, 7);
    g.fillStyle(0x333333, 1);
    g.fillCircle(cx - 16, cy - 4, 4);
    g.fillCircle(cx + 16, cy - 4, 4);
    g.fillStyle(0x333333, 1);
    g.fillEllipse(cx, cy + 6, 12, 8);
    g.fillStyle(0xFFB0B0, 0.3);
    g.fillEllipse(cx - 24, cy + 12, 10, 6);
    g.fillEllipse(cx + 24, cy + 12, 10, 6);
    g.fillStyle(0x2ECC71, 1);
    g.fillEllipse(cx + 30, cy - 20, 8, 22);
    g.fillEllipse(cx + 34, cy - 14, 7, 18);
    g.generateTexture('npc_panda', size, size);
    g.destroy();
  }

  generateUiTextures() {
    // 空格子
    this.createCellTexture();

    // 按钮
    this.createButtonTexture('btn_primary', '#FF6B8A', 240, 70);
    this.createButtonTexture('btn_secondary', '#B0BEC5', 240, 70);
    this.createButtonTexture('btn_small', '#FF6B8A', 140, 55);

    // 星星
    this.createStarTexture('star_filled', '#FFB300');
    this.createStarTexture('star_empty', '#CCCCCC');

    // 金币图标
    this.createCoinTexture();
  }

  createCellTexture() {
    const g = this.make.graphics({ add: false });
    g.fillStyle(0xF5F5F5, 1);
    g.fillRect(0, 0, 40, 40);
    g.lineStyle(1, 0xDDDDDD, 1);
    g.strokeRect(0, 0, 40, 40);
    g.generateTexture('cell_empty', 40, 40);
    g.destroy();
  }

  createButtonTexture(key, colorHex, w, h) {
    const g = this.make.graphics({ add: false });
    // 阴影
    g.fillStyle(0x000000, 0.15);
    g.fillRoundedRect(2, 3, w, h, 16);
    // 主体
    const color = Phaser.Display.Color.HexStringToColor(colorHex);
    g.fillStyle(color.color, 1);
    g.fillRoundedRect(0, 0, w, h, 16);
    // 高光
    g.fillStyle(0xFFFFFF, 0.25);
    g.fillRoundedRect(4, 2, w - 8, h / 2 - 2, { tl: 14, tr: 14, bl: 0, br: 0 });

    g.generateTexture(key, w + 4, h + 4);
    g.destroy();
  }

  createStarTexture(key, colorHex) {
    const size = 40;
    const g = this.make.graphics({ add: false });
    const color = Phaser.Display.Color.HexStringToColor(colorHex);
    g.fillStyle(color.color, 1);

    const cx = size / 2, cy = size / 2;
    const outerR = 18, innerR = 8;
    const points = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (i * Math.PI) / 5 - Math.PI / 2;
      points.push({
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r
      });
    }

    g.beginPath();
    g.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      g.lineTo(points[i].x, points[i].y);
    }
    g.closePath();
    g.fillPath();

    g.generateTexture(key, size, size);
    g.destroy();
  }

  createCoinTexture() {
    const size = 32;
    const g = this.make.graphics({ add: false });

    g.fillStyle(0xFFB300, 1);
    g.fillCircle(size / 2, size / 2, size / 2 - 2);
    g.fillStyle(0xFFD54F, 1);
    g.fillCircle(size / 2 - 2, size / 2 - 3, size / 4);

    g.lineStyle(1.5, 0xF57F17, 1);
    g.strokeCircle(size / 2, size / 2, size / 2 - 2);

    g.generateTexture('coin', size, size);
    g.destroy();
  }
}
