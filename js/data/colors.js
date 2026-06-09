// 拼豆物语 - 颜色定义
const COLORS = {
  red:    { id: 'red',    hex: 0xE74C3C, name: '红色',   category: 'base', cost: 0 },
  orange: { id: 'orange', hex: 0xF39C12, name: '橙色',   category: 'base', cost: 0 },
  yellow: { id: 'yellow', hex: 0xF1C40F, name: '黄色',   category: 'base', cost: 0 },
  green:  { id: 'green',  hex: 0x2ECC71, name: '绿色',   category: 'base', cost: 0 },
  cyan:   { id: 'cyan',   hex: 0x00BCD4, name: '青色',   category: 'base', cost: 0 },
  blue:   { id: 'blue',   hex: 0x3498DB, name: '蓝色',   category: 'base', cost: 0 },
  purple: { id: 'purple', hex: 0x9B59B6, name: '紫色',   category: 'base', cost: 0 },
  pink:   { id: 'pink',   hex: 0xFF69B4, name: '粉色',   category: 'base', cost: 0 },
  brown:  { id: 'brown',  hex: 0x8B4513, name: '棕色',   category: 'base', cost: 0 },
  gray:   { id: 'gray',   hex: 0x95A5A6, name: '灰色',   category: 'base', cost: 0 },
  black:  { id: 'black',  hex: 0x333333, name: '黑色',   category: 'base', cost: 0 },
  white:  { id: 'white',  hex: 0xFFFFFF, name: '白色',   category: 'base', cost: 0 },

  // 粉彩扩展色
  mint:     { id: 'mint',     hex: 0x98FB98, name: '薄荷绿', category: 'pastel', cost: 100 },
  lavender: { id: 'lavender', hex: 0xB0A4E3, name: '薰衣草', category: 'pastel', cost: 100 },
  peach:    { id: 'peach',    hex: 0xFFCBA4, name: '蜜桃色', category: 'pastel', cost: 100 },
  cream:    { id: 'cream',    hex: 0xFFFDD0, name: '奶油色', category: 'pastel', cost: 100 },

  // 荧光扩展色
  neonPink: { id: 'neonPink', hex: 0xFF1493, name: '荧光粉', category: 'neon', cost: 200 },
  lime:     { id: 'lime',     hex: 0x39FF14, name: '荧光绿', category: 'neon', cost: 200 },
  aqua:     { id: 'aqua',     hex: 0x00FFFF, name: '水蓝色', category: 'neon', cost: 200 },
  gold:     { id: 'gold',     hex: 0xFFD700, name: '金色',   category: 'neon', cost: 200 }
};

const COLOR_LIST = Object.values(COLORS);

// 色相环排列顺序（红→橙→黄→绿→青→蓝→紫→粉→棕→灰→黑→白→扩展色）
const COLOR_HUE_ORDER = [
  'red', 'orange', 'yellow', 'green', 'mint', 'lime',
  'cyan', 'aqua', 'blue', 'purple', 'lavender',
  'pink', 'neonPink', 'peach', 'cream', 'gold',
  'brown', 'gray', 'black', 'white'
];

function sortColorsByHue(colorIds) {
  const orderMap = {};
  COLOR_HUE_ORDER.forEach((id, i) => { orderMap[id] = i; });
  return [...colorIds].sort((a, b) => (orderMap[a] || 99) - (orderMap[b] || 99));
}

function getBaseColorIds() {
  return COLOR_LIST.filter(c => c.category === 'base').map(c => c.id);
}

function getColorByCategory(category) {
  return COLOR_LIST.filter(c => c.category === category).map(c => c.id);
}

function getColorHex(colorId) {
  return COLORS[colorId] ? COLORS[colorId].hex : 0xCCCCCC;
}

function getColorHexStr(colorId) {
  const hex = getColorHex(colorId);
  return '#' + hex.toString(16).padStart(6, '0');
}

// ====== 照片模式扩展颜色（216色） ======
let _extendedColors = null;

function getExtendedColors() {
  if (_extendedColors) return _extendedColors;
  _extendedColors = {};
  const levels = [0, 51, 102, 153, 204, 255];
  let idx = 0;
  for (let r of levels) {
    for (let g of levels) {
      for (let b of levels) {
        const hex = (r << 16) | (g << 8) | b;
        const id = 'ex_' + idx;
        _extendedColors[id] = { id, hex, name: '色#' + idx, category: 'extended', cost: 0 };
        idx++;
      }
    }
  }
  return _extendedColors;
}

function getExtendedColorList() {
  return Object.values(getExtendedColors());
}

function getColorById(colorId) {
  if (COLORS[colorId]) return COLORS[colorId];
  const ext = getExtendedColors();
  return ext[colorId] || null;
}

function getColorHexAny(colorId) {
  const c = getColorById(colorId);
  return c ? c.hex : 0xCCCCCC;
}

// 在场景中按需生成豆子纹理
function generateBeadTextureForColor(scene, colorId) {
  const key = 'bead_' + colorId;
  if (scene.textures.exists(key)) return;
  const color = getColorById(colorId);
  if (!color) return;
  const beadSize = 32;
  const g = scene.make.graphics({ add: false });
  g.fillStyle(0x000000, 0.1);
  g.fillCircle(beadSize / 2 + 1, beadSize / 2 + 1, beadSize / 2 - 1);
  g.fillStyle(color.hex, 1);
  g.fillCircle(beadSize / 2, beadSize / 2, beadSize / 2 - 1);
  const lighter = Phaser.Display.Color.IntegerToColor(color.hex);
  lighter.lighten(30);
  g.fillStyle(lighter.color, 0.5);
  g.fillCircle(beadSize / 2 - 4, beadSize / 2 - 4, beadSize / 4);
  g.generateTexture(key, beadSize, beadSize);
  g.destroy();
}

// 找最接近的扩展颜色
function findClosestExtendedColor(r, g, b) {
  const colors = getExtendedColorList();
  let bestId = 'ex_0';
  let bestDist = Infinity;
  colors.forEach(c => {
    const cr = (c.hex >> 16) & 0xFF;
    const cg = (c.hex >> 8) & 0xFF;
    const cb = c.hex & 0xFF;
    const dist = (r - cr) ** 2 + (g - cg) ** 2 + (b - cb) ** 2;
    if (dist < bestDist) { bestDist = dist; bestId = c.id; }
  });
  return bestId;
}
