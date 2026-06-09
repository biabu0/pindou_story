// 拼豆物语 - 店主NPC定义

const SHOP_OWNERS = {
  cat: {
    id: 'cat',
    name: '招财猫',
    unlockLevel: 1,
    unlockGold: 0,
    ability: null,
    desc: '默认店主，无特殊能力',
    texture: 'npc_cat'
  },
  owl: {
    id: 'owl',
    name: '猫头鹰馆长',
    unlockLevel: 3,
    unlockGold: 400,
    ability: 'ironPerfectExpand',  // 熨烫完美区间扩大
    abilityValue: 0.06,            // 扩大6%（原40%-60% → 34%-66%）
    desc: '熨烫时完美区间扩大，更容易命中',
    texture: null  // 需要新建纹理
  },
  dog: {
    id: 'dog',
    name: '柴犬店长',
    unlockLevel: 5,
    unlockGold: 500,
    ability: 'goldBonus',          // 金币加成
    abilityValue: 0.15,            // +15%
    desc: '完成订单额外获得15%金币',
    texture: null
  },
  penguin: {
    id: 'penguin',
    name: '企鹅管家',
    unlockLevel: 7,
    unlockGold: 600,
    ability: 'ironSlowDown',       // 熨烫速度减慢
    abilityValue: 0.20,            // 减慢20%
    desc: '熨烫进度条速度减慢，更容易反应',
    texture: null
  },
  fox: {
    id: 'fox',
    name: '灵狐大师',
    unlockLevel: 10,
    unlockGold: 800,
    ability: 'extraOrder',         // 每日额外订单
    abilityValue: 1,               // +1个订单
    desc: '每日额外多1个免费订单',
    texture: 'npc_fox'
  }
};

function getOwnerConfig(ownerId) {
  return SHOP_OWNERS[ownerId] || SHOP_OWNERS['cat'];
}

function isOwnerUnlocked(ownerId, gameState) {
  const config = SHOP_OWNERS[ownerId];
  if (!config) return false;
  if (gameState.activeOwner === ownerId) return true;
  if (gameState.ownedOwners && gameState.ownedOwners.includes(ownerId)) return true;
  return false;
}
