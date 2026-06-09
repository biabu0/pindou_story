// 拼豆物语 - 等级系统

const LEVEL_CONFIG = [
  { level: 1,  title: '拼豆新手', xpToNext: 30,  totalXp: 0,   unlocks: [] },
  { level: 2,  title: '拼豆学徒', xpToNext: 50,  totalXp: 30,  unlocks: ['customer_sakura'] },
  { level: 3,  title: '拼豆同好', xpToNext: 80,  totalXp: 80,  unlocks: ['owner_owl', 'showTitle'] },
  { level: 4,  title: '拼豆熟手', xpToNext: 120, totalXp: 160, unlocks: ['customer_panda'] },
  { level: 5,  title: '拼豆工匠', xpToNext: 170, totalXp: 280, unlocks: ['owner_dog', 'decor_sakura'] },
  { level: 6,  title: '拼豆达人', xpToNext: 230, totalXp: 450, unlocks: ['order_hard'] },
  { level: 7,  title: '拼豆艺术家', xpToNext: 300, totalXp: 680, unlocks: ['owner_penguin', 'decor_star'] },
  { level: 8,  title: '拼豆大师', xpToNext: 400, totalXp: 980, unlocks: ['customer_penguin'] },
  { level: 9,  title: '拼豆之星', xpToNext: 500, totalXp: 1380, unlocks: ['decor_gold'] },
  { level: 10, title: '传奇拼豆师', xpToNext: 0,   totalXp: 1880, unlocks: ['owner_fox', 'allShop'] }
];

function getLevelConfig(level) {
  return LEVEL_CONFIG.find(l => l.level === level) || LEVEL_CONFIG[0];
}

function getLevelByXp(xp) {
  let current = LEVEL_CONFIG[0];
  for (let i = LEVEL_CONFIG.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_CONFIG[i].totalXp) {
      current = LEVEL_CONFIG[i];
      break;
    }
  }
  return current;
}

/**
 * 根据订单难度和星级计算经验值
 */
function calculateXp(difficulty, stars) {
  const baseXpMap = [0, 10, 25, 50];
  const starMultiplier = [0.2, 0.5, 1.0, 1.5];
  const base = baseXpMap[difficulty] || 10;
  const mult = starMultiplier[stars] || 1.0;
  return Math.floor(base * mult);
}
