// 拼豆物语 - 调试工具（发布时删除此文件引用）
window.DEBUG = {
  // 快速升级
  setLevel(lv) {
    const gs = JSON.parse(localStorage.pindou_save);
    const cfg = LEVEL_CONFIG.find(l => l.level === lv);
    if (cfg) { gs.xp = cfg.totalXp; localStorage.pindou_save = JSON.stringify(gs); }
    return '已设置 Lv.' + lv + '，刷新生效';
  },

  // 加金币
  addGold(n) {
    const gs = JSON.parse(localStorage.pindou_save);
    gs.gold = (gs.gold || 0) + (n || 1000);
    localStorage.pindou_save = JSON.stringify(gs);
    return '金币+' + (n||1000) + '，当前' + gs.gold;
  },

  // 解锁全部店主
  unlockAllOwners() {
    const gs = JSON.parse(localStorage.pindou_save);
    gs.ownedOwners = Object.keys(SHOP_OWNERS);
    gs.xp = 99999;
    localStorage.pindou_save = JSON.stringify(gs);
    return '已解锁全部店主+满级，刷新生效';
  },

  // 解锁全部颜色
  unlockAllColors() {
    const gs = JSON.parse(localStorage.pindou_save);
    gs.ownedColors = sortColorsByHue([
      ...getBaseColorIds(), 'mint','lavender','peach','cream','neonPink','lime','aqua','gold'
    ]);
    localStorage.pindou_save = JSON.stringify(gs);
    return '已解锁全部20色，刷新生效';
  },

  // 重置今日订单
  resetOrders() {
    const gs = JSON.parse(localStorage.pindou_save);
    gs.dailyOrderPool = [];
    gs.completedOrderIds = [];
    gs.dailyGoldEarned = 0;
    localStorage.pindou_save = JSON.stringify(gs);
    return '已重置今日订单，刷新生效';
  },

  // 触发感谢信（设置某顾客完成次数）
  setCustomerCount(customerId, count) {
    const gs = JSON.parse(localStorage.pindou_save);
    if (!gs.customerRelations) gs.customerRelations = {};
    gs.customerRelations[customerId] = count || 3;
    localStorage.pindou_save = JSON.stringify(gs);
    return customerId + ' 完成次数=' + (count||3) + '，下次完成触发感谢信';
  },

  // 解锁图鉴（标记全部图案完成）
  unlockGallery() {
    const gs = JSON.parse(localStorage.pindou_save);
    if (!gs.gallery) gs.gallery = {};
    Object.keys(PATTERNS).forEach(k => {
      if (PATTERNS[k].grid && PATTERNS[k].grid[0] && PATTERNS[k].grid[0].some(c=>c!==null)) {
        gs.gallery[k] = { timesCompleted: 1, bestStars: 3, bestAccuracy: 100 };
      }
    });
    localStorage.pindou_save = JSON.stringify(gs);
    return '已解锁所有可玩图鉴，刷新生效';
  },

  // 推进日期
  skipDays(n) {
    const gs = JSON.parse(localStorage.pindou_save);
    const gd = gs.gameDate || { year:1026, month:10, day:1 };
    for (let i = 0; i < (n||1); i++) {
      gd.day++;
      const dim = [0,31,28,31,30,31,30,31,31,30,31,30,31];
      if (gd.day > dim[gd.month]) { gd.day = 1; gd.month++; }
      if (gd.month > 12) { gd.month = 1; gd.year++; }
    }
    gs.dailyOrderPool = [];
    gs.completedOrderIds = [];
    gs.dailyGoldEarned = 0;
    localStorage.pindou_save = JSON.stringify(gs);
    return '时间推进' + (n||1) + '天 → ' + gd.year + '/' + gd.month + '/' + gd.day;
  },

  // 查看当前状态
  status() {
    const gs = JSON.parse(localStorage.pindou_save);
    if (!gs) return '无存档';
    const lv = getLevelByXp(gs.xp||0);
    return {
      等级: 'Lv.' + lv.level + ' ' + lv.title,
      经验: gs.xp,
      金币: gs.gold,
      日期: gs.gameDate,
      店主: gs.activeOwner,
      已解锁店主: gs.ownedOwners,
      颜色数: gs.ownedColors ? gs.ownedColors.length : 0,
      图鉴: Object.keys(gs.gallery||{}).length + '个',
      已完成订单: gs.completedOrderIds ? gs.completedOrderIds.length : 0
    };
  },

  // 运行快速测试
  runTests() {
    const results = [];
    const check = (cond, name) => results.push({ name, pass: !!cond });

    check(getColorHex('red') === 0xE74C3C, '颜色查询');
    check(calculateXp(1,3) > 0, 'XP计算');
    check(getLevelByXp(0).level === 1, '等级查询');
    check(Object.keys(PATTERNS).length === 50, '50图案');
    check(ORDER_TEMPLATES.length >= 37, '≥37订单');
    check(SHOP_OWNERS.cat.name === '招财猫', '店主数据');

    const gs = getDefaultGameState();
    check(gs.gold === 200, '初始金币200');
    check(gs.activeOwner === 'cat', '初始店主');

    const r = compareGrids([['red'],[null]], [['red'],[null]]);
    check(r.accuracy === 1.0, '评分-完美');

    const passed = results.filter(r=>r.pass).length;
    results.forEach(r => console.log((r.pass?'✓':'✗') + ' ' + r.name));
    console.log(passed + '/' + results.length + ' 通过');
    return passed + '/' + results.length;
  }
};

console.log('🔧 拼豆物语调试工具已加载');
console.log('命令: DEBUG.status() DEBUG.setLevel(5) DEBUG.addGold(500) DEBUG.runTests()');
console.log('更多: DEBUG.unlockAllOwners() DEBUG.resetOrders() DEBUG.skipDays(3)');
