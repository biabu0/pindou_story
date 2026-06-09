// 拼豆物语 - 订单模板
const ORDER_TEMPLATES = [
  {
    id: 'order_apple',
    customerId: 'fox',
    customerName: '小狐狸',
    itemName: '小苹果',
    difficulty: 1,
    patternId: 'apple',
    reward: 30,
    dialogue: [
      '我想要一个红红的小苹果！',
      '看起来好好吃呀～'
    ],
    praise: [
      '哇！和我想要的一模一样！',
      '好可爱的小苹果！谢谢你！',
      '还差一点点，不过还不错～',
      '嗯...这个苹果好像不太圆...'
    ]
  },
  {
    id: 'order_heart',
    customerId: 'rabbit',
    customerName: '兔兔小姐',
    itemName: '红心',
    difficulty: 1,
    patternId: 'heart',
    reward: 25,
    dialogue: [
      '请帮我做一个爱心吧～',
      '要送给重要的人呢！'
    ],
    praise: [
      '好美的爱心！你太厉害了！',
      '真好看，收到的人一定很开心！',
      '还不错哦，继续加油～',
      '这个心...形状有点奇怪呢...'
    ]
  },
  {
    id: 'order_star',
    customerId: 'cat',
    customerName: '月亮猫',
    itemName: '小星星',
    difficulty: 1,
    patternId: 'star',
    reward: 30,
    dialogue: [
      '我想要一颗闪亮的星星～',
      '挂在窗前一定很美！'
    ],
    praise: [
      '太棒了！就像真的星星一样！',
      '好闪亮！我很满意！',
      '还可以再亮一点哦～',
      '嗯...这颗星星好像不太闪...'
    ]
  },
  {
    id: 'order_fish',
    customerId: 'bear',
    customerName: '棕熊先生',
    itemName: '小鱼',
    difficulty: 2,
    patternId: 'fish',
    reward: 60,
    dialogue: [
      '钓鱼的季节到了！',
      '帮我做一条漂亮的小鱼吧！'
    ],
    praise: [
      '这鱼简直像要从画里游出来！',
      '做得真精致！我很喜欢！',
      '还不错，颜色可以再鲜艳些～',
      '呃...这鱼长得有点随意啊...'
    ]
  },
  {
    id: 'order_house',
    customerId: 'cat',
    customerName: '月亮猫',
    itemName: '小房子',
    difficulty: 2,
    patternId: 'house',
    reward: 70,
    dialogue: [
      '想拼一个温馨的小房子～',
      '有红屋顶的那种！'
    ],
    praise: [
      '好温馨的小房子！想住进去！',
      '红屋顶真好看，太精致了！',
      '还可以，要是窗户再大点就好了～',
      '这房子...好像不太牢固的样子...'
    ]
  },
  {
    id: 'order_sakura',
    customerId: 'sakura',
    customerName: '樱花兔',
    itemName: '樱花树',
    difficulty: 2,
    patternId: 'sakura',
    reward: 65,
    dialogue: [
      '春天来了，樱花开了呢～',
      '帮我拼一棵樱花树吧！'
    ],
    praise: [
      '好美！像真的一样！',
      '粉粉的真好看，谢谢！',
      '还可以再粉一点～',
      '嗯...不太像樱花呢...'
    ]
  },
  {
    id: 'order_bamboo',
    customerId: 'panda',
    customerName: '熊猫妹妹',
    itemName: '竹子',
    difficulty: 2,
    patternId: 'bamboo',
    reward: 65,
    dialogue: [
      '竹子竹子～我最爱竹子！',
      '帮我做一根翠绿的竹子吧！'
    ],
    praise: [
      '看起来好好吃！啊不是，好好看！',
      '翠绿翠绿的，真漂亮！',
      '还行，再绿一点更好～',
      '这竹子...好像不太新鲜...'
    ]
  },

  // ====== 新订单 ======
  { id:'order_sun', customerId:'fox', customerName:'小狐狸', itemName:'小太阳', difficulty:1, patternId:'sun', reward:30,
    dialogue:['今天天气真好！','帮我做一个暖暖的太阳吧！'],
    praise:['好温暖！感觉被治愈了！','金灿灿的真好看！','还不错～','不太像太阳呢...'] },
  { id:'order_moon', customerId:'cat', customerName:'月亮猫', itemName:'月亮', difficulty:1, patternId:'moon', reward:30,
    dialogue:['夜空中的月亮最美了～','弯弯的月牙可以吗？'],
    praise:['好像真的月亮！好美！','挂在窗前一定很好看！','还行吧～','这个月亮不够弯呢...'] },
  { id:'order_flower', customerId:'rabbit', customerName:'兔兔小姐', itemName:'小花', difficulty:1, patternId:'flower', reward:28,
    dialogue:['春天来了，花儿开了～','帮我做一朵小花吧！'],
    praise:['好可爱的小花！谢谢你！','粉粉嫩嫩的真好看！','还可以更美哦～','不太像花呢...'] },
  { id:'order_mushroom', customerId:'bear', customerName:'棕熊先生', itemName:'蘑菇', difficulty:1, patternId:'mushroom', reward:28,
    dialogue:['森林里的蘑菇真好看～','红蘑菇白点点的那种！'],
    praise:['跟森林里的一模一样！','真精致！','还行，能吃吗？','这蘑菇有毒吧...'] },
  { id:'order_cherry', customerId:'fox', customerName:'小狐狸', itemName:'樱桃', difficulty:1, patternId:'cherry', reward:30,
    dialogue:['红红的樱桃好诱人！','我要两颗连在一起的！'],
    praise:['看起来好好吃！','鲜红欲滴，真美！','还行吧～','不太像樱桃呢...'] },
  { id:'order_candy', customerId:'rabbit', customerName:'兔兔小姐', itemName:'糖果', difficulty:1, patternId:'candy', reward:28,
    dialogue:['甜甜的糖果最棒了！','彩虹条纹的那种哦～'],
    praise:['看起来好甜！','颜色好丰富！','还想要更多口味～','不太像糖果...'] },
  { id:'order_crown', customerId:'cat', customerName:'月亮猫', itemName:'皇冠', difficulty:1, patternId:'crown', reward:32,
    dialogue:['每个女孩都是公主～','帮我做一顶皇冠吧！'],
    praise:['好华丽！我戴着一定很美！','金光闪闪的！','还不错～','这个皇冠有点歪...'] },
  { id:'order_umbrella', customerId:'rabbit', customerName:'兔兔小姐', itemName:'雨伞', difficulty:1, patternId:'umbrella', reward:28,
    dialogue:['下雨天也要美美的～','帮我做一把紫色的雨伞！'],
    praise:['好可爱！下雨天不怕了！','紫黄相间真好看！','还行～','这伞能挡雨吗...'] },
  { id:'order_boat', customerId:'bear', customerName:'棕熊先生', itemName:'小船', difficulty:1, patternId:'boat', reward:32,
    dialogue:['想去航海冒险！','从一艘小船开始吧！'],
    praise:['好棒！可以出海了！','做工真精细！','还行吧～','这船会沉吧...'] },
  { id:'order_cat', customerId:'cat', customerName:'月亮猫', itemName:'猫咪脸', difficulty:1, patternId:'cat', reward:30,
    dialogue:['这是我们猫族的荣耀！','帮我拼一个猫咪头像！'],
    praise:['喵！太可爱了！','这就是我！','还行吧～','不太像我...'] },
  { id:'order_leaf', customerId:'fox', customerName:'小狐狸', itemName:'叶子', difficulty:1, patternId:'leaf', reward:25,
    dialogue:['秋天的叶子最美了～','帮我做一片绿叶吧！'],
    praise:['好清新的绿色！','像真的一样！','还行～','不太像叶子呢...'] },
  { id:'order_cake', customerId:'rabbit', customerName:'兔兔小姐', itemName:'蛋糕', difficulty:2, patternId:'cake', reward:65,
    dialogue:['今天是特别的日子！','帮我做一个生日蛋糕吧！'],
    praise:['好漂亮的蛋糕！舍不得吃！','太精致了！生日快乐！','还不错哦～','这个蛋糕...有点塌...'] },
  { id:'order_rocket', customerId:'bear', customerName:'棕熊先生', itemName:'火箭', difficulty:2, patternId:'rocket', reward:70,
    dialogue:['我要飞向太空！','从造火箭开始！'],
    praise:['3-2-1 发射！太酷了！','这火箭能上天！','还行吧～','这火箭飞不起来...'] },
  { id:'order_snowman', customerId:'fox', customerName:'小狐狸', itemName:'雪人', difficulty:2, patternId:'snowman', reward:60,
    dialogue:['冬天到啦！','帮我堆个雪人吧！'],
    praise:['好可爱！想抱抱！','圆滚滚的真好看！','还行～','这雪人要化了...'] },
  { id:'order_diamond', customerId:'cat', customerName:'月亮猫', itemName:'钻石', difficulty:2, patternId:'diamond', reward:75,
    dialogue:['闪闪发光的东西最棒了！','帮我做一颗大钻石！'],
    praise:['blingbling！太闪了！','好贵重！我要收藏！','还行吧～','不够闪呢...'] },
  { id:'order_gift', customerId:'rabbit', customerName:'兔兔小姐', itemName:'礼物盒', difficulty:2, patternId:'gift', reward:65,
    dialogue:['送礼物是最开心的事！','帮我做个漂亮的礼物盒！'],
    praise:['好精致的礼物！谁会收到呢？','包装得好美！','还不错～','盒子有点歪...'] },
  { id:'order_watermelon', customerId:'bear', customerName:'棕熊先生', itemName:'西瓜', difficulty:2, patternId:'watermelon', reward:60,
    dialogue:['夏天就是要吃西瓜！','帮我做一块大西瓜！'],
    praise:['看起来好好吃！解暑！','红瓤绿皮真诱人！','还行吧～','这西瓜不甜...'] },
  { id:'order_ghost', customerId:'fox', customerName:'小狐狸', itemName:'小幽灵', difficulty:2, patternId:'ghost', reward:55,
    dialogue:['万圣节快到啦～','帮我做个可爱的小幽灵！'],
    praise:['好可爱！一点也不可怕！','白白胖胖的真萌！','还行～','这幽灵...太可爱了？'] },
  { id:'order_pumpkin', customerId:'bear', customerName:'棕熊先生', itemName:'南瓜', difficulty:2, patternId:'pumpkin', reward:60,
    dialogue:['秋天丰收啦！','帮我做个大南瓜！'],
    praise:['好大一个南瓜！','可以做南瓜派了！','还行～','这南瓜不太圆...'] },
  { id:'order_dolphin', customerId:'cat', customerName:'月亮猫', itemName:'海豚', difficulty:2, patternId:'dolphin', reward:68,
    dialogue:['海洋里最聪明的动物！','帮我做一只跳跃的海豚！'],
    praise:['好像在海上跳跃！','好优雅！','还行吧～','不太像海豚...'] },

  // ====== 困难订单 ★★★ ======
  { id:'order_trophy', customerId:'cat', customerName:'月亮猫', itemName:'奖杯', difficulty:3, patternId:'trophy', reward:120,
    dialogue:['我要一个金光闪闪的奖杯！','这是给冠军的荣耀！'],
    praise:['太华丽了！这就是冠军的象征！','金光闪闪，完美！','还不错～','不够闪呢...'] },
  { id:'order_castle', customerId:'bear', customerName:'棕熊先生', itemName:'城堡', difficulty:3, patternId:'castle', reward:150,
    dialogue:['我想建一座大城堡！','有高塔和城墙的那种！'],
    praise:['好雄伟！国王都会羡慕！','壮观的城堡！','还行吧～','这城堡需要翻修...'] },
  { id:'order_christmas_tree', customerId:'rabbit', customerName:'兔兔小姐', itemName:'圣诞树', difficulty:3, patternId:'christmas_tree', reward:130,
    dialogue:['圣诞节要到啦！','帮我做一棵漂亮的圣诞树！'],
    praise:['好美！圣诞节一定很快乐！','装饰得好精致！','还行～','这树缺点礼物...'] },
  { id:'order_crown_big', customerId:'rabbit', customerName:'兔兔小姐', itemName:'华丽皇冠', difficulty:3, patternId:'crown_big', reward:140,
    dialogue:['我要一顶最美的皇冠！','镶嵌宝石的那种！'],
    praise:['天哪！太华丽了！女王之冠！','每一颗宝石都在发光！','还不错～','皇冠有点歪...'] },
  { id:'order_dragon', customerId:'bear', customerName:'棕熊先生', itemName:'飞龙', difficulty:3, patternId:'dragon', reward:160,
    dialogue:['传说中飞龙最帅了！','帮我拼一条威武的龙！'],
    praise:['吼！太酷了！传说中的飞龙！','栩栩如生！','还行吧～','这龙飞不起来...'] },
  { id:'order_unicorn', customerId:'fox', customerName:'小狐狸', itemName:'独角兽', difficulty:3, patternId:'unicorn', reward:145,
    dialogue:['独角兽是世界上最美的动物！','粉色和白色的那种！'],
    praise:['好梦幻！像童话里一样！','太美了！我想摸一摸！','还行～','不够梦幻呢...'] },
  { id:'order_phoenix', customerId:'cat', customerName:'月亮猫', itemName:'凤凰', difficulty:3, patternId:'phoenix', reward:155,
    dialogue:['凤凰涅槃，浴火重生！','帮我做一只烈焰凤凰！'],
    praise:['太震撼了！火焰中重生！','华丽得让人窒息！','还行吧～','还不够燃...'] },
  { id:'order_mandala', customerId:'fox', customerName:'小狐狸', itemName:'曼陀罗', difficulty:3, patternId:'mandala', reward:135,
    dialogue:['对称的图案最美了！','帮我拼一个七彩曼陀罗！'],
    praise:['好对称！看着好治愈！','色彩斑斓，完美对称！','还行～','有点不对称...'] },
  { id:'order_pirate_ship', customerId:'bear', customerName:'棕熊先生', itemName:'海盗船', difficulty:3, patternId:'pirate_ship', reward:150,
    dialogue:['我要当海盗王！','先造一艘海盗船！'],
    praise:['扬帆起航！征服大海！','好威风的海盗船！','还行吧～','这船会沉...'] },
  { id:'order_peacock', customerId:'rabbit', customerName:'兔兔小姐', itemName:'孔雀', difficulty:3, patternId:'peacock', reward:140,
    dialogue:['孔雀开屏最美了！','帮我做一只华丽的孔雀！'],
    praise:['好华丽！像真的一样开屏了！','每一根羽毛都完美！','还不错～','尾巴可以再大点...'] }
];

function getOrderById(id) {
  return ORDER_TEMPLATES.find(o => o.id === id);
}

function getOrdersByDifficulty(difficulty) {
  return ORDER_TEMPLATES.filter(o => o.difficulty === difficulty);
}

// 顾客解锁等级（默认顾客Lv.1可用）
const CUSTOMER_UNLOCK_LEVEL = {
  fox: 1, rabbit: 1, cat: 1, bear: 1,
  sakura: 2, panda: 4
};

function getTodaysOrders(dailySeed, count, playerLevel) {
  count = count || 3;
  playerLevel = playerLevel || 1;
  const rng = seedRandom(dailySeed);
  // 过滤出已解锁顾客的订单
  const pool = ORDER_TEMPLATES.filter(o => {
    const reqLv = CUSTOMER_UNLOCK_LEVEL[o.customerId] || 1;
    const diffReq = o.difficulty === 3 ? 6 : 1;
    return playerLevel >= Math.max(reqLv, diffReq);
  });
  const selected = [];
  while (selected.length < count && pool.length > 0) {
    const idx = Math.floor(rng() * pool.length);
    selected.push(pool.splice(idx, 1)[0]);
  }
  return selected;
}

// 简单的种子随机数生成器
function seedRandom(seed) {
  let s = seed;
  return function() {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
