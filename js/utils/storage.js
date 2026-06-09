// 拼豆物语 - 存档工具
const STORAGE_KEY = 'pindou_save';

const Storage = {
  save(gameState) {
    try {
      const data = JSON.stringify(gameState);
      localStorage.setItem(STORAGE_KEY, data);
      return true;
    } catch (e) {
      console.warn('存档失败:', e);
      return false;
    }
  },

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);

      // 兼容旧存档
      if (!data.gameDate) data.gameDate = { year: 1026, month: 10, day: 1 };
      if (!data.dailyGoldEarned) data.dailyGoldEarned = 0;
      if (!data.dailyOrderPool) data.dailyOrderPool = [];
      if (!data.dailyShownCount) data.dailyShownCount = 0;
      return data;
    } catch (e) {
      console.warn('读档失败:', e);
      return null;
    }
  },

  reset() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn('重置存档失败:', e);
    }
  }
};

function getDefaultGameState() {
  return {
    gold: 200,
    ownedColors: sortColorsByHue(getBaseColorIds()),
    completedOrderIds: [],
    dailySeed: Math.floor(Math.random() * 100000),
    stats: {
      totalCompleted: 0,
      totalEarned: 0,
      bestAccuracy: 0
    },
    gallery: {},
    xp: 0,
    activeOwner: 'cat',
    ownedOwners: ['cat'],
    customerRelations: {},
    gameDate: { year: 1026, month: 10, day: 1 },
    dailyGoldEarned: 0,
    dailyOrderPool: [],
    dailyShownCount: 0
  };
}
