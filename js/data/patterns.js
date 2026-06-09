// 拼豆物语 - 50个像素图案
// null=空格, 字符串=颜色ID
const n = null; // 24×24图案简写
const PATTERNS = {

  // ==================== 12×12 简单 (20个) ====================

  apple: {
    name: '小苹果', size: 12,
    grid: [
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,'red','red',null,null,null,null,null],
      [null,null,null,null,'red','red','red','red',null,null,null,null],
      [null,null,null,'red','red','red','red','red','red',null,null,null],
      [null,null,'red','red','red','red','red','red','red','red',null,null],
      [null,null,'red','red','red','red','red','red','red','red',null,null],
      [null,null,null,'red','red','red','red','red','red',null,null,null],
      [null,null,null,'red','red','red','red','red','green',null,null,null],
      [null,null,null,null,'red','red','green','green',null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  heart: {
    name: '红心', size: 12,
    grid: [
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,'red','red',null,null,null,null,'red','red',null,null],
      [null,'red','red','red','red',null,null,'red','red','red','red',null],
      ['red','red','red','red','red','red','red','red','red','red','red','red'],
      ['red','red','red','red','red','red','red','red','red','red','red','red'],
      ['red','red','red','red','red','red','red','red','red','red','red',null],
      [null,'red','red','red','red','red','red','red','red','red',null,null],
      [null,null,'red','red','red','red','red','red','red',null,null,null],
      [null,null,null,'red','red','red','red','red',null,null,null,null],
      [null,null,null,null,'red','red','red',null,null,null,null,null],
      [null,null,null,null,null,'red',null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  star: {
    name: '小星星', size: 12,
    grid: [
      [null,null,null,null,null,'yellow',null,null,null,null,null,null],
      [null,null,null,null,'yellow','yellow','yellow',null,null,null,null],
      [null,null,null,'yellow','yellow','yellow','yellow','yellow',null,null,null],
      [null,null,'yellow','yellow','yellow','yellow','yellow','yellow','yellow',null,null],
      [null,'yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow',null],
      ['yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow'],
      [null,'yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow',null],
      [null,null,'yellow','yellow','yellow','yellow','yellow','yellow','yellow',null,null],
      [null,null,null,'yellow','yellow','yellow','yellow','yellow',null,null,null],
      [null,null,null,null,'yellow','yellow','yellow',null,null,null,null],
      [null,null,null,null,null,'yellow',null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  sakura: {
    name: '樱花树', size: 12,
    grid: [
      [null,null,null,null,null,'brown',null,null,null,null,null,null],
      [null,null,null,null,'brown','brown','brown',null,null,null,null,null],
      [null,null,null,null,'brown','brown','brown',null,null,null,null,null],
      [null,null,null,'pink','pink','brown','pink','pink',null,null,null,null],
      [null,null,'pink','pink','pink','brown','pink','pink','pink',null,null,null],
      [null,'pink','pink','pink','pink','brown','pink','pink','pink','pink',null,null],
      [null,null,'pink','pink','pink','brown','pink','pink','pink',null,null,null],
      [null,null,null,'pink','pink','brown','pink','pink',null,null,null,null],
      [null,null,null,null,'pink','brown','pink',null,null,null,null,null],
      [null,null,null,null,null,'brown',null,null,null,null,null,null],
      [null,null,null,null,null,'brown',null,null,null,null,null,null],
      [null,null,null,null,null,'green',null,null,null,null,null,null]
    ]
  },

  cat: {
    name: '猫咪脸', size: 12,
    grid: [
      [null,null,'gray',null,null,null,null,'gray',null,null,null,null],
      [null,'gray','gray',null,null,null,null,'gray','gray',null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,'black',null,null,'black',null,'black',null,null,'black',null,null],
      [null,null,null,'white','white','white','white','white','white',null,null,null],
      [null,null,'white','white','white','white','white','white','white',null,null],
      [null,null,'white','white','white','white','white','white','white',null,null],
      [null,null,null,'white','white','white','white','white',null,null,null],
      [null,null,null,null,'pink','pink','pink',null,null,null,null,null],
      [null,null,null,'pink','pink','pink','pink','pink',null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  flower: {
    name: '小花', size: 12,
    grid: [
      [null,null,null,null,'pink',null,'pink',null,null,null,null,null],
      [null,null,null,'pink','yellow','pink','yellow','pink',null,null,null],
      [null,null,null,null,'pink','red','pink',null,null,null,null,null],
      [null,null,null,null,null,'pink',null,null,null,null,null,null],
      [null,null,null,null,'pink','yellow','pink',null,null,null,null],
      [null,null,null,'pink','yellow','yellow','yellow','pink',null,null],
      [null,null,null,null,'pink','yellow','pink',null,null,null,null],
      [null,null,null,null,null,'pink',null,null,null,null,null,null],
      [null,null,null,null,null,'green',null,null,null,null,null,null],
      [null,null,null,null,'green','green','green',null,null,null,null],
      [null,null,null,null,null,'green',null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  mushroom: {
    name: '蘑菇', size: 12,
    grid: [
      [null,null,null,null,'red','red','red',null,null,null,null,null],
      [null,null,null,'red','red','red','red','red',null,null,null,null],
      [null,null,'red','red','red','red','red','red','red',null,null,null],
      [null,'red','red','white','red','red','white','red','red',null,null],
      [null,'red','red','red','red','red','red','red','red',null,null],
      [null,null,null,'white','white','white','white','white',null,null,null],
      [null,null,null,'white','white','white','white','white',null,null,null],
      [null,null,null,null,'white','white','white',null,null,null,null],
      [null,null,null,null,'white','white','white',null,null,null,null],
      [null,null,null,null,'green','green','green',null,null,null,null],
      [null,null,null,null,null,'green',null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  icecream: {
    name: '冰淇淋', size: 12,
    grid: [
      [null,null,null,null,'pink','pink','pink',null,null,null,null],
      [null,null,null,'pink','pink','pink','pink','pink',null,null,null],
      [null,null,'pink','pink','pink','pink','pink','pink','pink',null,null],
      [null,'pink','pink','white','pink','pink','white','pink','pink',null],
      [null,null,'pink','pink','pink','pink','pink','pink','pink',null,null],
      [null,null,null,'brown','brown','brown','brown','brown',null,null,null],
      [null,null,null,'brown','brown','brown','brown','brown',null,null,null],
      [null,null,null,null,'brown','brown','brown',null,null,null,null],
      [null,null,null,null,'brown','brown','brown',null,null,null,null],
      [null,null,null,null,null,'brown',null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  sun: {
    name: '小太阳', size: 12,
    grid: [
      [null,null,null,'yellow',null,null,null,'yellow',null,null,null],
      [null,null,null,null,'yellow',null,'yellow',null,null,null,null],
      [null,'yellow',null,null,'yellow','yellow','yellow',null,null,'yellow',null],
      [null,null,'yellow','yellow','yellow','yellow','yellow','yellow','yellow',null,null],
      [null,null,'yellow','yellow','yellow','orange','yellow','yellow','yellow',null,null],
      ['yellow','yellow','yellow','yellow','orange','orange','orange','yellow','yellow','yellow','yellow'],
      [null,null,'yellow','yellow','yellow','orange','yellow','yellow','yellow',null,null],
      [null,null,'yellow','yellow','yellow','yellow','yellow','yellow','yellow',null,null],
      [null,'yellow',null,null,'yellow','yellow','yellow',null,null,'yellow',null],
      [null,null,null,null,'yellow',null,'yellow',null,null,null,null],
      [null,null,null,'yellow',null,null,null,'yellow',null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  moon: {
    name: '月亮', size: 12,
    grid: [
      [null,null,null,'yellow','yellow','yellow',null,null,null,null,null],
      [null,null,'yellow','yellow','yellow','yellow','yellow',null,null,null,null],
      [null,'yellow','yellow','yellow','yellow','yellow','yellow',null,null,null],
      ['yellow','yellow','yellow','yellow','yellow','yellow','yellow',null,null,null],
      ['yellow','yellow','yellow','yellow','yellow','yellow',null,null,null,null],
      ['yellow','yellow','yellow','yellow','yellow',null,null,null,null,null],
      ['yellow','yellow','yellow','yellow','yellow','yellow',null,null,null,null],
      ['yellow','yellow','yellow','yellow','yellow','yellow','yellow',null,null,null],
      [null,'yellow','yellow','yellow','yellow','yellow','yellow',null,null,null],
      [null,null,'yellow','yellow','yellow','yellow','yellow',null,null,null,null],
      [null,null,null,'yellow','yellow','yellow',null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  cherry: {
    name: '樱桃', size: 12,
    grid: [
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,'green',null,null,null,null],
      [null,null,null,null,null,null,'green',null,'green',null,null,null],
      [null,null,null,null,null,'green','green','green','green',null,null],
      [null,null,null,null,null,'green',null,null,null,null,null,null],
      [null,null,'red','red',null,'green',null,'red','red',null,null,null],
      [null,'red','red','red','red',null,'red','red','red','red',null,null],
      [null,'red','red','red','red',null,'red','red','red','red',null,null],
      [null,null,'red','red',null,null,null,null,'red','red',null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  leaf: {
    name: '叶子', size: 12,
    grid: [
      [null,null,null,null,null,'green',null,null,null,null,null,null],
      [null,null,null,null,'green','green',null,null,null,null,null,null],
      [null,null,null,'green','green','green','green',null,null,null,null],
      [null,null,'green','green','green','green','green',null,null,null,null],
      [null,'green','green','green','green','green','green',null,null,null],
      ['green','green','green',null,'green','green','green',null,null,null],
      ['green','green','green','green','green','green','green',null,null,null],
      [null,'green','green','green','green','green','green',null,null,null],
      [null,null,'green','green','green','green','green',null,null,null],
      [null,null,null,'green','green','green',null,null,null,null,null],
      [null,null,null,null,'green',null,null,null,null,null,null],
      [null,null,null,null,'brown',null,null,null,null,null,null]
    ]
  },

  candy: {
    name: '糖果', size: 12,
    grid: [
      [null,null,'red','red',null,'red','red',null,'red','red',null,null],
      [null,'red','white','red','red','white','red','red','white','red',null],
      ['red','white','red','white','red','white','red','white','red','white','red'],
      ['red','red','white','red','red','white','red','red','white','red','red'],
      [null,'red','red','white','red','white','red','white','red','red',null],
      [null,null,null,null,'white','white','white',null,null,null,null],
      [null,null,null,null,'white','white','white',null,null,null,null],
      [null,null,null,null,'white','white','white',null,null,null,null],
      [null,null,null,null,'white','white','white',null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  bell: {
    name: '铃铛', size: 12,
    grid: [
      [null,null,null,null,'yellow','yellow','yellow',null,null,null,null],
      [null,null,null,'yellow','yellow','yellow','yellow','yellow',null,null,null],
      [null,null,'yellow','yellow','yellow','yellow','yellow','yellow','yellow',null,null],
      [null,null,'yellow','yellow','yellow','yellow','yellow','yellow','yellow',null,null],
      [null,null,'yellow','yellow','yellow','yellow','yellow','yellow','yellow',null,null],
      [null,null,null,'yellow','yellow','yellow','yellow','yellow',null,null,null],
      [null,null,null,null,'yellow','yellow','yellow',null,null,null,null],
      [null,null,null,null,null,'yellow',null,null,null,null,null],
      [null,null,null,null,'yellow','yellow','yellow',null,null,null,null],
      [null,null,null,'yellow',null,null,null,'yellow',null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  crown: {
    name: '皇冠', size: 12,
    grid: [
      [null,'yellow','yellow',null,null,null,null,'yellow','yellow',null,null],
      ['yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow',null],
      ['yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow',null],
      ['yellow','yellow','red','yellow','yellow','red','yellow','yellow','red','yellow','yellow'],
      ['yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow',null],
      ['yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow',null],
      [null,null,'yellow','yellow','yellow','yellow','yellow','yellow','yellow',null,null],
      [null,null,'yellow','yellow','yellow','yellow','yellow','yellow','yellow',null,null],
      [null,null,null,'yellow','yellow','yellow','yellow','yellow',null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  boat: {
    name: '小船', size: 12,
    grid: [
      [null,null,null,null,'brown','brown',null,null,null,null,null,null],
      [null,null,null,'brown','white','white','brown',null,null,null,null],
      [null,null,'brown','white','white','white','white','brown',null,null,null],
      [null,'brown','white','white','white','white','white','white','brown',null,null],
      ['brown','white','white','white','white','white','white','white','white','brown',null],
      ['brown','brown','brown','brown','brown','brown','brown','brown','brown','brown',null],
      [null,'blue','brown','blue','brown','blue','brown','blue','brown','blue',null],
      [null,'blue','blue','blue','blue','blue','blue','blue','blue','blue',null],
      [null,null,'blue','blue','blue','blue','blue','blue','blue',null,null],
      [null,null,null,'blue','blue','blue','blue','blue',null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  umbrella: {
    name: '雨伞', size: 12,
    grid: [
      [null,null,null,'purple','purple','purple','purple','purple',null,null,null],
      [null,null,'purple','purple','purple','purple','purple','purple','purple',null,null],
      [null,'purple','purple','yellow','purple','yellow','purple','yellow','purple','purple',null],
      ['purple','purple','purple','purple','purple','purple','purple','purple','purple','purple','purple'],
      [null,null,null,null,null,'brown',null,null,null,null,null,null],
      [null,null,null,null,'brown','brown','brown',null,null,null,null],
      [null,null,null,'brown','brown','brown','brown','brown',null,null,null],
      [null,null,null,null,'brown','brown','brown',null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  key: {
    name: '钥匙', size: 12,
    grid: [
      [null,null,'yellow','yellow','yellow','yellow','yellow','yellow',null,null,null],
      [null,'yellow','yellow',null,'yellow','yellow','yellow','yellow','yellow',null,null],
      ['yellow','yellow',null,null,'yellow','yellow','yellow','yellow','yellow','yellow',null],
      ['yellow','yellow',null,null,'yellow','yellow','yellow','yellow','yellow','yellow',null],
      [null,'yellow','yellow',null,'yellow','yellow','yellow','yellow','yellow',null,null],
      [null,null,'yellow','yellow','yellow','yellow','yellow','yellow',null,null,null],
      [null,null,null,'yellow','yellow','yellow',null,null,null,null,null],
      [null,null,null,'yellow','yellow','yellow',null,null,null,null,null],
      [null,null,null,'yellow','yellow','yellow',null,null,null,null,null],
      [null,null,null,'yellow','yellow','yellow',null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  cloud: {
    name: '云朵', size: 12,
    grid: [
      [null,null,null,'white','white','white','white','white',null,null,null],
      [null,null,'white','white','white','white','white','white','white',null,null],
      [null,'white','white','white','white','white','white','white','white','white',null],
      ['white','white','white','white','white','white','white','white','white','white','white'],
      [null,'white','white','white','white','white','white','white','white','white',null],
      [null,null,null,null,'white','white','white',null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  penguin_small: {
    name: '企鹅', size: 12,
    grid: [
      [null,null,null,null,'black','black','black',null,null,null,null],
      [null,null,null,'black','black','black','black','black',null,null,null],
      [null,null,'black','white','black','white','black','black',null,null],
      [null,null,'black','white','black','white','black','black',null,null],
      [null,null,'black','black','black','black','black','black',null,null],
      [null,null,'black','black','black','black','black','black',null,null],
      [null,null,null,'black','white','white','white',null,null,null],
      [null,null,null,null,'yellow','yellow','yellow',null,null,null],
      [null,null,null,'black','black','black','black','black',null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  // ==================== 16×16 普通 (20个) ====================

  fish: {
    name: '小鱼', size: 16,
    grid: [
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,'orange','orange',null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'orange','orange','orange','orange',null,null,null,null,null,null],
      [null,null,null,null,null,'orange','orange','orange','orange','orange','orange',null,null,null,null,null],
      [null,null,null,null,'orange','orange','orange','orange','orange','orange','orange','orange',null,null,null,null],
      [null,null,null,'orange','orange','orange','orange','orange','orange','yellow','orange','orange','orange',null,null,null],
      [null,null,null,'orange','orange','orange','orange','orange','orange','orange','orange','orange','orange',null,null,null],
      [null,null,null,'orange','orange','orange','orange','orange','orange','orange','orange','orange',null,null,null,null],
      [null,null,null,null,'orange','orange','orange','orange','orange','orange','orange','orange','orange',null,null,null],
      [null,null,null,null,null,'orange','orange','orange','orange','orange','orange','black',null,null,null,null,null],
      [null,null,null,null,null,'orange','orange','orange','orange','orange','orange','orange','orange',null,null,null,null],
      [null,null,null,null,null,null,'orange','orange','orange','orange','orange',null,null,null,null,null,null],
      [null,null,null,null,null,null,null,'cyan','cyan','cyan',null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  house: {
    name: '小房子', size: 16,
    grid: [
      [null,null,null,null,null,null,null,'red',null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'red','red','red',null,null,null,null,null,null,null],
      [null,null,null,null,null,'red','red','red','red','red',null,null,null,null,null,null],
      [null,null,null,null,'red','red','red','red','red','red','red',null,null,null,null,null],
      [null,null,null,'red','red','red','red','red','red','red','red','red',null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,'brown','brown','brown','brown','brown','brown','brown','brown','brown',null,null,null],
      [null,null,null,'brown','brown','brown','brown','brown','brown','brown','brown','brown',null,null,null],
      [null,null,null,'brown','brown','brown','brown','yellow','brown','brown','brown','brown',null,null,null],
      [null,null,null,'brown','brown','brown','brown','yellow','brown','brown','brown','brown',null,null,null],
      [null,null,null,'brown','brown','brown','yellow','yellow','yellow','brown','brown','brown',null,null,null],
      [null,null,null,'brown','brown','brown','brown','yellow','brown','brown','brown','brown',null,null,null],
      [null,null,null,'brown','brown','brown','brown','brown','brown','brown','brown','brown',null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  bamboo: {
    name: '竹子', size: 16,
    grid: [
      [null,null,null,null,null,null,'green',null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'green',null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'green',null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'green',null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,'green','green','green',null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'green',null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'green',null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'green',null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'green',null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,'green','green','green',null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'green',null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'green',null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'green',null,null,null,null,'green',null,null,null,null],
      [null,null,null,null,null,null,'green',null,null,null,'green','green','green',null,null,null],
      [null,null,null,null,null,null,null,null,null,null,'green',null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  cake: {
    name: '蛋糕', size: 16,
    grid: [
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'red',null,null,null,'red',null,null,null,null,null],
      [null,null,null,null,'pink','pink','pink','pink','pink','pink','pink','pink','pink',null,null,null],
      [null,null,null,'pink','pink','pink','pink','pink','pink','pink','pink','pink','pink',null,null],
      [null,null,'white','white','white','white','white','white','white','white','white','white','white',null,null],
      [null,null,'white','white','white','white','white','white','white','white','white','white','white',null,null],
      [null,null,null,'brown','brown','brown','brown','brown','brown','brown','brown','brown',null,null,null],
      [null,null,null,'brown','brown','brown','brown','brown','brown','brown','brown','brown',null,null,null],
      [null,null,null,null,'yellow','yellow','yellow','yellow','yellow','yellow','yellow',null,null,null,null],
      [null,null,null,null,'yellow','yellow','yellow','yellow','yellow','yellow','yellow',null,null,null,null],
      [null,null,null,null,null,'brown','brown','brown','brown','brown',null,null,null,null,null],
      [null,null,null,null,null,'brown','brown','brown','brown','brown',null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  rocket: {
    name: '火箭', size: 16,
    grid: [
      [null,null,null,null,null,null,'red',null,null,null,null,null,null,null,null],
      [null,null,null,null,null,'red','red','red',null,null,null,null,null,null,null],
      [null,null,null,null,'red','red','red','red','red',null,null,null,null,null,null],
      [null,null,null,null,'white','white','white','white','white',null,null,null,null,null],
      [null,null,null,'white','white','white','white','white','white','white',null,null,null,null],
      [null,null,null,'white','white','white','white','white','white','white',null,null,null,null],
      [null,null,null,'red','white','white','white','white','white','white','red',null,null,null],
      [null,null,null,'red','white','white','white','white','white','white','red',null,null,null],
      [null,null,null,'red','white','white','white','white','white','white','red',null,null,null],
      [null,null,null,null,'red','red','red','red','red','red',null,null,null,null,null],
      [null,null,null,null,null,'red','red','red','red',null,null,null,null,null,null],
      [null,null,null,null,null,null,'orange','orange',null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'orange','orange',null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'orange','orange',null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  rainbow: {
    name: '彩虹', size: 16,
    grid: [
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,'red','red','red','red','red','red','red','red','red','red',null,null,null],
      [null,null,null,'orange','orange','orange','orange','orange','orange','orange','orange',null,null,null],
      [null,null,null,null,'yellow','yellow','yellow','yellow','yellow','yellow','yellow',null,null,null],
      [null,null,null,null,null,'green','green','green','green','green','green',null,null,null,null],
      [null,null,null,null,null,null,'cyan','cyan','cyan','cyan','cyan',null,null,null,null,null],
      [null,null,null,null,null,null,null,'blue','blue','blue',null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,'purple',null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  snowman: {
    name: '雪人', size: 16,
    grid: [
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,'white','white','white',null,null,null,null,null,null,null],
      [null,null,null,null,'white','white','white','white','white',null,null,null,null,null],
      [null,null,null,'white','white','white','white','white','white','white',null,null,null],
      [null,null,null,'white','white','black','white','black','white','white',null,null,null],
      [null,null,null,'white','white','white','orange','white','white','white',null,null,null],
      [null,null,null,null,'white','white','white','white','white',null,null,null,null],
      [null,null,null,null,null,'white','white','white',null,null,null,null,null],
      [null,null,null,null,null,'white','white','white',null,null,null,null,null],
      [null,null,null,null,'white','white','white','white','white',null,null,null,null],
      [null,null,null,'white','white','white','white','white','white','white',null,null,null],
      [null,null,'brown','brown',null,'brown','brown','brown',null,'brown','brown',null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  diamond: {
    name: '钻石', size: 16,
    grid: [
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,'cyan',null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'cyan','cyan','cyan',null,null,null,null,null,null],
      [null,null,null,null,null,'cyan','cyan','cyan','cyan','cyan',null,null,null,null,null],
      [null,null,null,null,'cyan','cyan','cyan','cyan','cyan','cyan','cyan',null,null,null],
      [null,null,null,'cyan','cyan','cyan','cyan','cyan','cyan','cyan','cyan','cyan',null,null],
      [null,null,'cyan','cyan','cyan','cyan','cyan','cyan','cyan','cyan','cyan','cyan','cyan',null],
      [null,null,null,'cyan','cyan','cyan','cyan','cyan','cyan','cyan','cyan','cyan',null,null],
      [null,null,null,null,'cyan','cyan','cyan','cyan','cyan','cyan','cyan',null,null,null],
      [null,null,null,null,null,'cyan','cyan','cyan','cyan','cyan',null,null,null,null,null],
      [null,null,null,null,null,null,'cyan','cyan','cyan',null,null,null,null,null,null],
      [null,null,null,null,null,null,null,'cyan',null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'purple','purple','purple',null,null,null,null,null,null],
      [null,null,null,null,null,null,null,'purple',null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  gift: {
    name: '礼物盒', size: 16,
    grid: [
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,'red','red','red','red','red','red','red','red','red',null,null,null],
      [null,null,'yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow',null,null],
      [null,null,'red','red','red','red','red','red','red','red','red','red','red',null,null],
      [null,null,'red','red','red','red','red','red','red','red','red','red','red',null,null],
      [null,null,'red','red','red','red','red','red','red','red','red','red','red',null,null],
      [null,null,null,'red','red','red','red','red','red','red','red','red',null,null,null],
      [null,null,null,null,'yellow','red','yellow','red','yellow','red','yellow',null,null,null],
      [null,null,null,null,'yellow','yellow','yellow','yellow','yellow','yellow','yellow',null,null,null],
      [null,null,null,null,'yellow','yellow','yellow','yellow','yellow','yellow','yellow',null,null,null],
      [null,null,null,null,'yellow','yellow','pink','yellow','pink','yellow','yellow',null,null,null],
      [null,null,null,null,null,null,'pink',null,null,'pink',null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  turtle: {
    name: '小乌龟', size: 16,
    grid: [
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,'green','green','green','green','green','green',null,null,null,null],
      [null,null,null,'green','green','green','green','green','green','green','green',null,null],
      [null,null,'green','green','green','green','green','green','green','green','green','green',null],
      [null,null,'green','yellow','green','yellow','green','yellow','green','yellow','green',null,null],
      [null,null,'green','green','green','green','green','green','green','green','green','green',null],
      [null,null,null,'green','green','green','green','green','green','green','green',null,null],
      [null,null,null,null,'green','green','green','green','green','green',null,null,null,null],
      [null,null,null,null,null,'green','green','green','green',null,null,null,null,null],
      [null,null,null,null,null,'green','green','green','green',null,null,null,null,null],
      [null,null,null,null,null,'green','green','green','green',null,null,null,null,null],
      [null,null,null,null,null,'green','green','green','green',null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  watermelon: {
    name: '西瓜', size: 16,
    grid: [
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,'green','green','green','green','green',null,null,null,null],
      [null,null,null,null,'green','green','green','green','green','green','green',null,null],
      [null,null,null,'green','green','red','red','red','red','red','green','green',null,null],
      [null,null,'green','green','red','red','red','red','red','red','red','green','green',null],
      [null,null,'green','red','red','red','red','red','red','red','red','red','green',null],
      [null,'green','red','red','red','red','red','red','red','red','red','red','green',null],
      [null,'green','red','red','red','red','red','red','red','red','red','red','green',null],
      [null,'green','red','red','red','red','red','red','red','red','red','red','green',null],
      [null,'green','red','red','black','red','black','red','black','red','black','red','green',null],
      [null,null,'green','red','red','red','red','red','red','red','red','red','green',null],
      [null,null,null,'green','red','red','red','red','red','red','red','green',null,null],
      [null,null,null,null,'green','green','green','green','green','green','green',null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  anchor: {
    name: '船锚', size: 16,
    grid: [
      [null,null,null,null,null,null,'gray',null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'gray',null,null,null,null,null,null,null,null],
      [null,null,null,null,null,'gray','gray','gray',null,null,null,null,null,null],
      [null,null,null,null,null,'gray','gray','gray',null,null,null,null,null,null],
      [null,null,null,null,'gray','gray','gray','gray','gray',null,null,null,null],
      [null,null,null,'gray','gray','gray','gray','gray','gray','gray',null,null,null],
      [null,null,'gray','gray','gray','gray','gray','gray','gray','gray','gray',null,null],
      ['gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray',null],
      ['gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray',null],
      [null,null,null,'gray','gray','gray','gray','gray','gray','gray',null,null,null],
      [null,null,null,null,null,'gray','gray','gray',null,null,null,null,null],
      [null,null,null,null,'gray',null,'gray',null,'gray',null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  ghost: {
    name: '小幽灵', size: 16,
    grid: [
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,'white','white','white','white','white','white',null,null,null,null],
      [null,null,null,'white','white','white','white','white','white','white','white',null,null],
      [null,null,'white','white','white','white','white','white','white','white','white','white',null],
      [null,null,'white','white','black','white','white','black','white','white','white','white',null],
      [null,'white','white','white','white','white','white','white','white','white','white','white',null],
      [null,'white','white','white','white','white','white','white','white','white','white','white',null],
      [null,'white','white','white','white','white','white','white','white','white','white','white',null],
      [null,'white','white','white','white','white','white','white','white','white','white','white',null],
      [null,null,'white','white','white','white','white','white','white','white','white',null,null],
      [null,null,'white','white',null,'white','white','white',null,'white','white',null,null],
      [null,null,null,'white',null,null,'white',null,null,'white',null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  snowflake: {
    name: '雪花', size: 16,
    grid: [
      [null,null,null,null,null,null,'white',null,null,null,null,null,null,null,null],
      [null,null,null,null,null,'white','white','white',null,null,null,null,null,null],
      [null,null,null,'white',null,'white','white','white',null,'white',null,null,null],
      [null,null,null,null,'white','white','white','white','white',null,null,null,null],
      [null,'white',null,'white','white','white','white','white','white','white',null,'white',null],
      [null,null,'white','white','white','white','white','white','white','white','white',null,null],
      [null,null,null,'white','white','white','cyan','white','white','white',null,null,null],
      [null,null,null,null,'white','cyan','cyan','cyan','white',null,null,null,null],
      [null,null,null,'white','white','white','cyan','white','white','white',null,null,null],
      [null,null,'white','white','white','white','white','white','white','white','white',null,null],
      [null,'white',null,'white','white','white','white','white','white','white',null,'white',null],
      [null,null,null,null,'white','white','white','white','white',null,null,null,null],
      [null,null,null,'white',null,'white','white','white',null,'white',null,null,null],
      [null,null,null,null,null,'white','white','white',null,null,null,null,null,null],
      [null,null,null,null,null,null,'white',null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  ladybug: {
    name: '瓢虫', size: 16,
    grid: [
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,'red','red','red',null,null,null,null,null,null,null],
      [null,null,null,null,'red','red','red','red','red',null,null,null,null,null],
      [null,null,null,'red','red','red','red','red','red','red',null,null,null,null],
      [null,null,'red','red','red','black','red','black','red','red','red',null,null],
      [null,null,'red','red','red','red','red','red','red','red','red',null,null],
      [null,null,null,'red','red','red','red','red','red','red',null,null,null],
      [null,null,null,null,'red','red','red','red','red',null,null,null,null],
      [null,null,null,null,null,'black','black','black',null,null,null,null,null],
      [null,null,null,null,'black','black','black','black','black',null,null,null,null],
      [null,null,null,'black','black','black','black','black','black','black',null,null],
      [null,null,null,null,'black','black','black','black','black',null,null,null,null],
      [null,null,null,null,null,'black','black','black',null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  dolphin: {
    name: '海豚', size: 16,
    grid: [
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'blue','blue','blue',null,null,null,null,null,null],
      [null,null,null,null,null,'blue','blue','blue','blue','blue',null,null,null,null,null],
      [null,null,null,'blue','blue','blue','blue','blue','blue','blue',null,null,null,null],
      [null,null,'blue','blue','blue','blue','blue','blue','blue','blue','blue',null,null],
      [null,'blue','blue','blue','blue','blue','blue','blue','blue','blue','blue','blue',null],
      [null,'blue','blue','blue','blue','blue','blue','blue','blue','blue','blue','blue',null],
      ['white','white','blue','blue','blue','blue','blue','blue','blue','blue','blue','blue',null],
      [null,'white','white','blue','blue','blue','blue','blue','blue','blue','blue',null,null],
      [null,null,null,'white','blue','blue','blue','blue','blue','cyan','cyan',null,null,null],
      [null,null,null,null,'blue','blue','blue','blue','cyan','cyan',null,null,null,null],
      [null,null,null,null,'blue','blue','blue','blue',null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  pumpkin: {
    name: '南瓜', size: 16,
    grid: [
      [null,null,null,null,null,null,'green',null,null,null,null,null,null,null,null],
      [null,null,null,null,'orange','orange','orange','orange','orange',null,null,null,null],
      [null,null,null,'orange','orange','orange','orange','orange','orange','orange',null,null],
      [null,null,'orange','orange','orange','orange','orange','orange','orange','orange','orange',null],
      [null,'orange','orange','orange','black','orange','orange','orange','black','orange','orange','orange',null],
      ['orange','orange','orange','orange','orange','orange','orange','orange','orange','orange','orange','orange','orange'],
      ['orange','orange','orange','orange','orange','orange','orange','orange','orange','orange','orange','orange','orange'],
      ['orange','orange','orange','orange','orange','orange','black','orange','orange','orange','orange','orange','orange'],
      [null,'orange','orange','orange','orange','orange','orange','orange','orange','orange','orange','orange',null],
      [null,null,'orange','orange','orange','orange','orange','orange','orange','orange','orange',null,null],
      [null,null,null,'orange','orange','orange','orange','orange','orange','orange',null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  butterfly_big: {
    name: '蝴蝶', size: 16,
    grid: [
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,'purple',null,null,null,null,null,null,null,null,null,null,'purple',null,null],
      [null,'purple','purple',null,null,null,null,null,null,null,null,'purple','purple',null,null],
      [null,null,'purple','purple',null,null,null,null,null,null,'purple','purple',null,null],
      [null,null,null,'purple','purple',null,'pink',null,'pink','purple','purple',null,null,null],
      [null,null,null,'purple','purple','purple','pink','pink','pink','purple','purple','purple',null,null],
      [null,null,null,null,'purple','purple','purple','purple','purple','purple','purple',null,null,null],
      [null,null,null,null,null,'purple','purple','purple','purple','purple',null,null,null,null,null],
      [null,null,null,null,null,'purple','purple','purple','purple','purple',null,null,null,null,null],
      [null,null,null,'purple','purple','purple','purple','purple','purple','purple','purple','purple',null,null],
      [null,null,null,'purple','purple',null,'purple','purple','purple',null,'purple','purple',null,null],
      [null,null,null,null,null,null,null,'purple',null,null,null,null,null,null,null],
      [null,null,null,null,null,null,'brown','brown','brown',null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  tree_big: {
    name: '大树', size: 16,
    grid: [
      [null,null,null,null,null,null,'green',null,null,null,null,null,null,null,null],
      [null,null,null,null,'green','green','green','green','green',null,null,null,null],
      [null,null,null,'green','green','green','green','green','green','green',null,null],
      [null,null,'green','green','green','green','green','green','green','green','green',null],
      [null,'green','green','green','green','green','green','green','green','green','green','green',null],
      [null,'green','green','green','green','green','green','green','green','green','green','green',null],
      [null,null,'green','green','green','green','green','green','green','green','green',null,null],
      [null,null,null,null,null,'brown','brown','brown',null,null,null,null,null],
      [null,null,null,null,null,'brown','brown','brown',null,null,null,null,null],
      [null,null,null,null,null,'brown','brown','brown',null,null,null,null,null],
      [null,null,null,null,null,'brown','brown','brown',null,null,null,null,null],
      [null,null,null,null,'brown','brown','brown','brown','brown',null,null,null,null],
      [null,null,null,null,'brown','brown','brown','brown','brown',null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  castle_small: {
    name: '小城堡', size: 16,
    grid: [
      [null,null,'gray','gray',null,null,null,null,null,'gray','gray',null,null,null,null],
      [null,'gray','gray','gray','gray',null,null,null,'gray','gray','gray','gray',null,null],
      [null,'gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray',null,null],
      [null,null,'gray','gray','gray','gray','gray','gray','gray','gray','gray','gray',null,null],
      [null,null,'gray','gray','gray','gray','gray','gray','gray','gray','gray','gray',null,null],
      [null,null,null,'gray','gray','gray','yellow','yellow','gray','gray','gray',null,null,null],
      [null,null,null,'gray','gray','gray','yellow','yellow','gray','gray','gray',null,null,null],
      [null,null,null,'gray','gray','gray','gray','gray','gray','gray','gray',null,null,null],
      [null,null,null,null,'gray','gray','gray','gray','gray','gray',null,null,null,null],
      [null,null,null,null,null,'gray','gray','gray','gray',null,null,null,null,null],
      [null,null,null,null,'gray','gray','gray','gray','gray','gray',null,null,null,null],
      [null,null,null,'gray','gray','gray','gray','gray','gray','gray','gray',null,null,null],
      [null,null,null,'gray','gray','gray','gray','gray','gray','gray','gray',null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]
    ]
  },

  // ==================== 24×24 困难 (10个) ====================

  trophy: {
    name: '奖杯', size: 24,
    grid: [
      [n,n,n,n,n,n,n,n,n,n,n,'gold',n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'gold','gold','gold',n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'gold','gold','gold','gold','gold',n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'gold','gold','gold','gold','gold','gold','gold',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'gold','gold','gold','gold','gold','gold','gold','gold','gold',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'gold','gold','gold','gold','gold','gold','gold',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'gold','gold','gold',n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'gold','gold','gold',n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'gold','gold','gold',n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'gold','gold','gold',n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'gold','gold','gold','gold','gold',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'gold','gold','gold','gold','gold','gold','gold',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'gold','gold','gold','gold','gold',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'gold','gold','gold',n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'gold','gold','gold',n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'gold','gold','gold',n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'gold','gold','gold',n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'gold','gold','gold','gold','gold',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'brown','brown','gold','gold','gold','brown','brown',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'brown','brown','brown','brown','brown','brown','brown',n,n,n,n,n,n,n],
      [n,n,n,n,n,'brown','brown','brown','brown','brown','brown','brown','brown','brown','brown',n,n,n,n,n],
      [n,n,n,n,n,n,'brown','brown','brown','brown','brown','brown','brown','brown',n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'brown','brown','brown','brown','brown','brown','brown',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'brown','brown','brown','brown','brown',n,n,n,n,n,n,n,n]
    ].map(r=>r.map(c=>c==='n'?null:c))
  },

  castle: {
    name: '城堡', size: 24,
    grid: [
      [n,n,n,n,'gray','gray',n,n,n,n,n,n,n,n,n,n,'gray','gray',n,n,n,n],
      [n,n,n,'gray','gray','gray','gray',n,n,n,n,n,n,n,n,'gray','gray','gray','gray',n,n,n],
      [n,n,'gray','gray','gray','gray','gray','gray',n,n,n,n,n,n,'gray','gray','gray','gray','gray','gray',n,n],
      [n,'gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray',n],
      [n,'gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray',n],
      [n,n,'gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray',n,n],
      [n,n,n,'gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray',n,n,n],
      [n,n,n,n,'gray','gray','yellow','yellow','gray','yellow','yellow','gray','gray','yellow','yellow','gray','yellow','yellow',n,n,n,n],
      [n,n,n,n,'gray','gray','yellow','yellow','gray','yellow','yellow','gray','gray','yellow','yellow','gray','yellow','yellow',n,n,n,n],
      [n,n,n,n,'gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray',n,n,n,n],
      [n,n,n,n,'gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray',n,n,n,n],
      [n,n,n,n,n,'gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray','gray',n,n,n,n,n],
      [n,n,n,n,n,'gray','gray','gray','gray','brown','brown','brown','brown','gray','gray','gray','gray',n,n,n,n,n],
      [n,n,n,n,n,'gray','gray','gray','brown','brown','brown','brown','brown','brown','gray','gray','gray',n,n,n,n,n],
      [n,n,n,n,'gray','gray','gray','brown','brown','brown','brown','brown','brown','brown','brown','gray','gray','gray',n,n,n],
      [n,n,n,'gray','gray','gray','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','gray','gray','gray',n,n],
      [n,n,'gray','gray','gray','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','gray','gray','gray',n,n],
      [n,n,'green','gray','gray','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','gray','gray','green',n,n],
      [n,'green','green','gray','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','gray','green','green',n],
      [n,'green','green','green','green','green','brown','brown','brown','brown','brown','brown','brown','brown','brown','green','green','green','green','green',n],
      [n,n,'green','green','green','green','green','green','brown','brown','brown','brown','brown','green','green','green','green','green','green',n,n],
      [n,n,'green','green','green','green','green','green','green','green','green','green','green','green','green','green','green','green','green',n,n],
      [n,n,n,'green','green','green','green','green','green','green','green','green','green','green','green','green','green','green',n,n,n],
      [n,n,n,n,'green','green','green','green','green','green','green','green','green','green','green','green','green','green',n,n,n,n]
    ].map(r=>r.map(c=>c==='n'?null:c))
  },

  christmas_tree: {
    name: '圣诞树', size: 24,
    grid: [
      [n,n,n,n,n,n,n,n,n,n,n,'yellow',n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'green','green','green',n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'green','green','green','green','green',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'green','green','green','green','green','green','green',n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'green','green','green','red','green','red','green','green','green',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,'green','green','green','green','green','green','green','green','green','green','green',n,n,n,n,n],
      [n,n,n,n,n,'green','green','green','green','green','yellow','green','green','green','green','green','green','green',n,n,n,n],
      [n,n,n,n,'green','green','green','green','green','green','green','green','green','green','green','green','green','green','green',n,n,n],
      [n,n,n,'green','green','green','green','green','green','red','green','green','red','green','green','green','green','green','green','green',n,n],
      [n,n,'green','green','green','green','green','green','green','green','green','green','green','green','green','green','green','green','green','green',n,n],
      [n,n,'green','green','green','green','green','green','yellow','green','green','green','green','yellow','green','green','green','green','green','green',n,n],
      [n,n,n,'green','green','green','green','green','green','green','green','green','green','green','green','green','green','green','green','green',n,n,n],
      [n,n,n,n,'green','green','green','green','green','green','green','red','green','green','green','green','green','green','green',n,n,n,n],
      [n,n,n,n,n,'green','green','green','green','green','green','green','green','green','green','green','green','green',n,n,n,n,n],
      [n,n,n,n,n,n,'green','green','green','green','green','green','green','green','green','green','green',n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'green','green','green','green','green','green','green','green','green',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'green','green','green','green','green','green','green',n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'green','green','green','green','green',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'brown','brown','brown',n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'brown','brown','brown',n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'brown','brown','brown',n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'yellow','yellow','yellow',n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,n,'brown',n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,n,'brown',n,n,n,n,n,n,n,n,n,n,n,n]
    ].map(r=>r.map(c=>c==='n'?null:c))
  },

  crown_big: {
    name: '华丽皇冠', size: 24,
    grid: [
      [n,n,n,n,n,'gold','gold',n,n,n,n,n,n,n,n,n,n,'gold','gold',n,n,n,n],
      [n,n,n,'gold','gold','gold','gold','gold','gold',n,n,n,n,n,n,'gold','gold','gold','gold','gold','gold',n,n,n],
      [n,n,'gold','gold','gold','gold','gold','gold','gold','gold',n,n,n,n,'gold','gold','gold','gold','gold','gold','gold','gold',n,n],
      [n,'gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold',n],
      [n,'gold','gold','purple','gold','gold','purple','gold','gold','purple','gold','gold','purple','gold','gold','purple','gold','gold','purple','gold','gold',n],
      [n,n,'gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold',n,n],
      [n,n,'gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold',n,n],
      [n,n,n,'gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold',n,n,n],
      [n,n,n,n,'gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold',n,n,n,n],
      [n,n,n,n,'gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold',n,n,n,n],
      [n,n,n,n,n,'gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold',n,n,n,n,n],
      [n,n,n,n,n,'gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold',n,n,n,n,n],
      [n,n,n,n,n,'gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold',n,n,n,n,n],
      [n,n,n,n,n,n,'gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold',n,n,n,n,n,n],
      [n,n,n,n,n,n,'gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold',n,n,n,n,n,n],
      [n,n,n,n,n,n,'gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold',n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'gold','gold','gold','gold','gold','gold','gold','gold','gold','gold',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'gold','gold','gold','gold','gold','gold','gold','gold','gold','gold',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'gold','gold','gold','gold','gold','gold','gold','gold','gold','gold',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'gold','gold','gold','gold','gold','gold','gold','gold',n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'gold','gold','gold','gold','gold','gold','gold','gold',n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'gold','gold','gold','gold','gold','gold',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'gold','gold','gold','gold',n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'gold','gold','gold','gold',n,n,n,n,n,n,n,n,n,n,n]
    ].map(r=>r.map(c=>c==='n'?null:c))
  },

  dragon: {
    name: '飞龙', size: 24,
    grid: [
      [n,n,n,n,n,n,n,n,n,n,n,n,n,'green',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,n,'green','green','green','green',n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'green','green','green','green','green',n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'green','green','green','green','green','green',n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'green','green','green','green','green','green','green','green','green',n,n,n,n,n,n],
      [n,n,n,n,n,n,'green','green','green','green','green','green','green','green','green','green','green',n,n,n,n],
      [n,n,n,n,n,'green','green','green','green','green','green','green','green','green','green','green','green','yellow',n,n,n],
      [n,n,n,n,n,n,'green','green','green','green','green','green','green','green','green','green','green','yellow','yellow',n,n,n],
      [n,n,n,n,n,n,n,'green','green','green','green','green','green','green','green','green','green','yellow','yellow',n,n,n],
      [n,n,n,n,n,n,n,n,'green','green','green','green','green','green','green','green','green',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'green','green','green','green','green','green','green','green','green',n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'green','green','green','green','green','green','green','green',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'green','green','green','green','green','green','green','green','green','green',n,n,n,n,n],
      [n,n,n,n,n,n,'green','green','green','green','green','green','green','green','green','green','green','green','green',n,n,n],
      [n,n,n,n,'green','green','green','green','green','green','green','green','green','green','green','green','green','green','green',n,n],
      [n,n,n,n,'green','green','green','green','green','green','green','green','green','green','orange','orange',n,n,n,n,n,n],
      [n,n,n,n,n,'green','green','green','green','green','green','orange','orange','orange','orange','orange',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,'green','green','green','orange','orange','orange','orange','orange','orange',n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'orange','orange','orange','orange','orange','orange','orange',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'orange','orange','orange','orange','orange',n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'orange','orange','orange',n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,n,'orange',n,n,n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'red','red','red',n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'red','red','red','red','red',n,n,n,n,n,n,n,n,n,n,n]
    ].map(r=>r.map(c=>c==='n'?null:c))
  },

  unicorn: {
    name: '独角兽', size: 24,
    grid: [
      [n,n,n,n,n,n,n,n,n,n,n,'gold',n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'gold','gold','gold',n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'white','white','white','white','white',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'white','white','white','white','white','white','white',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'white','white','white','white','white','white','white','white',n,n,n,n,n,n],
      [n,n,n,n,n,n,'white','white','black','white','white','white','black','white','white','white',n,n,n,n,n],
      [n,n,n,n,n,'white','white','white','white','white','white','white','white','white','white','white',n,n,n,n],
      [n,n,n,n,'white','white','white','white','white','white','white','white','white','white','white','white','white',n,n,n],
      [n,n,n,n,'white','pink','pink','white','white','white','white','white','white','pink','pink','white',n,n,n,n],
      [n,n,n,'pink','pink','pink','white','white','pink','pink','pink','pink','white','white','pink','pink','pink',n,n,n],
      [n,n,n,n,'pink','white','white','white','pink','pink','pink','pink','white','white','white','pink',n,n,n,n],
      [n,n,n,n,n,'white','white','white','white','white','white','white','white','white','white',n,n,n,n,n],
      [n,n,n,n,n,n,'white','white','white','white','white','white','white','white','white',n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'white','white','white','white','white','white','white',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'white','white','white','white','white',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'white','white','white','white','white',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'white','white','white','white','white','white','white',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,'purple','purple','purple','purple','purple','purple','purple','purple','purple',n,n,n,n,n],
      [n,n,n,n,n,'purple','purple','purple','purple','purple','purple','purple','purple','purple','purple','purple',n,n,n,n],
      [n,n,n,n,n,n,'purple','purple','purple','purple','purple','purple','purple','purple','purple',n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'purple','purple','purple','purple','purple','purple','purple',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'purple','purple','purple','purple','purple',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'purple','purple','purple','purple','purple',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'purple','purple','purple',n,n,n,n,n,n,n,n,n,n,n]
    ].map(r=>r.map(c=>c==='n'?null:c))
  },

  phoenix: {
    name: '凤凰', size: 24,
    grid: [
      [n,n,n,n,n,n,n,n,n,n,n,n,'red',n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'red','red','red','red',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'red','red','orange','red','red','red',n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'red','red','orange','orange','orange','red','red','red','red',n,n,n,n,n,n],
      [n,n,n,n,n,'red','red','orange','orange','orange','orange','yellow','red','red','red','red','red',n,n,n,n],
      [n,n,n,n,'red','red','orange','orange','orange','orange','yellow','yellow','yellow','red','red','red','red',n,n,n],
      [n,n,n,'red','red','orange','orange','orange','orange','yellow','yellow','yellow','yellow','red','red','red','red',n,n],
      [n,n,'red','red','red','red','red','red','red','red','red','red','red','red','red','red','red','red','red',n,n],
      [n,n,'red','red','red','red','red','red','red','red','red','red','red','red','red','red','red','red','red',n,n],
      [n,n,n,'red','red','red','red','red','red','red','red','red','red','red','red','red','red','red',n,n,n],
      [n,n,n,n,'red','red','red','red','red','red','red','red','red','red','red','red','red','red',n,n,n,n],
      [n,n,n,n,n,'red','red','red','red','red','red','red','red','red','red','red','red',n,n,n,n,n],
      [n,n,n,n,n,n,'red','red','red','red','red','red','red','red','red','red',n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'red','red','red','red','red','red','red','red',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'red','red','red','red','red','red',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'orange','orange','orange','orange',n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'orange','orange','orange',n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,n,'yellow',n,n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'yellow','yellow','yellow',n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'yellow','yellow','yellow','yellow','yellow',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'yellow','yellow','yellow',n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,n,'yellow',n,n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,n,'red',n,n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'red','red','red',n,n,n,n,n,n,n,n,n,n,n,n]
    ].map(r=>r.map(c=>c==='n'?null:c))
  },

  mandala: {
    name: '曼陀罗', size: 24,
    grid: [
      [n,n,n,n,n,n,n,n,n,n,n,'purple',n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'purple','purple','purple','purple','purple',n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'purple','purple','pink','pink','pink','purple','purple',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'purple','pink','pink','cyan','cyan','cyan','pink','pink','purple',n,n,n,n,n,n],
      [n,n,n,n,n,n,'purple','pink','cyan','cyan','blue','blue','blue','cyan','cyan','pink','purple',n,n,n,n,n],
      [n,n,n,n,n,'purple','pink','cyan','blue','blue','yellow','yellow','blue','blue','cyan','pink','purple',n,n,n,n],
      [n,n,n,n,'purple','pink','cyan','blue','yellow','yellow','yellow','yellow','yellow','blue','cyan','pink','purple',n,n,n],
      [n,n,n,n,'pink','cyan','blue','yellow','yellow','yellow','gold','yellow','yellow','yellow','blue','cyan','pink',n,n,n],
      [n,n,n,'purple','pink','cyan','blue','yellow','gold','gold','gold','gold','gold','yellow','blue','cyan','pink','purple',n,n],
      [n,n,n,'pink','cyan','blue','yellow','gold','gold','gold','gold','gold','gold','gold','yellow','blue','cyan','pink',n,n],
      [n,n,'purple','pink','cyan','blue','yellow','gold','gold','gold','gold','gold','gold','gold','yellow','blue','cyan','pink','purple',n],
      [n,n,'purple','pink','cyan','blue','yellow','gold','gold','gold','gold','gold','gold','gold','yellow','blue','cyan','pink','purple',n],
      [n,n,n,'pink','cyan','blue','yellow','gold','gold','gold','gold','gold','gold','gold','yellow','blue','cyan','pink',n,n],
      [n,n,n,'purple','pink','cyan','blue','yellow','gold','gold','gold','gold','gold','yellow','blue','cyan','pink','purple',n,n],
      [n,n,n,n,'pink','cyan','blue','yellow','yellow','yellow','gold','yellow','yellow','yellow','blue','cyan','pink',n,n,n],
      [n,n,n,n,'purple','pink','cyan','blue','yellow','yellow','yellow','yellow','yellow','blue','cyan','pink','purple',n,n,n],
      [n,n,n,n,n,'purple','pink','cyan','blue','blue','yellow','yellow','blue','blue','cyan','pink','purple',n,n,n,n],
      [n,n,n,n,n,n,'purple','pink','cyan','cyan','blue','blue','blue','cyan','cyan','pink','purple',n,n,n,n,n],
      [n,n,n,n,n,n,n,'purple','pink','pink','cyan','cyan','cyan','pink','pink','purple',n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'purple','purple','pink','pink','pink','purple','purple',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'purple','purple','purple','purple','purple',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,n,'purple',n,n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n]
    ].map(r=>r.map(c=>c==='n'?null:c))
  },

  pirate_ship: {
    name: '海盗船', size: 24,
    grid: [
      [n,n,n,n,n,n,n,n,n,'white','white','white',n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'white','white','white','white','white','white',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'white','white','white','white','white','white','white','white',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,'brown','white','white','white','white','white','white','white','white','brown',n,n,n,n,n],
      [n,n,n,n,n,'brown','brown','white','white','white','white','white','white','white','white','brown',n,n,n,n],
      [n,n,n,n,n,'brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown',n,n,n,n],
      [n,n,n,n,'brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown',n,n,n],
      [n,n,n,'brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown',n,n],
      [n,n,'brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown',n],
      [n,n,'brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown',n],
      [n,n,'brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown',n],
      [n,n,n,'brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown',n,n],
      [n,n,n,n,'brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown',n,n,n,n],
      [n,n,n,n,n,'brown','brown','brown','brown','brown','brown','brown','brown','brown','brown','brown',n,n,n,n,n],
      [n,n,n,n,n,n,'blue','brown','brown','brown','brown','brown','brown','brown','brown','blue',n,n,n,n,n,n],
      [n,n,n,n,n,n,'blue','blue','blue','blue','blue','blue','blue','blue','blue','blue',n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'blue','blue','blue','blue','blue','blue','blue','blue','blue',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'blue','blue','blue','blue','blue','blue','blue',n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'blue','blue','blue','blue','blue','blue','blue',n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'blue','blue','blue','blue','blue',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'blue','blue','blue','blue','blue',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'blue','blue','blue',n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'blue','blue','blue',n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,n,'blue',n,n,n,n,n,n,n,n,n,n,n,n]
    ].map(r=>r.map(c=>c==='n'?null:c))
  },

  peacock: {
    name: '孔雀', size: 24,
    grid: [
      [n,n,n,n,n,n,n,n,n,n,n,'gold',n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'blue','blue','gold','gold','gold','blue','blue',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,'blue','blue','blue','gold','gold','gold','gold','gold','blue','blue','blue',n,n,n,n,n],
      [n,n,n,n,n,'blue','blue','green','green','gold','gold','gold','gold','gold','green','green','blue','blue',n,n,n,n],
      [n,n,n,n,'blue','green','green','green','gold','gold','gold','gold','gold','gold','gold','green','green','green','blue',n,n,n],
      [n,n,n,'blue','green','green','green','gold','gold','gold','gold','gold','gold','gold','gold','gold','green','green','green','blue',n,n],
      [n,n,n,'blue','green','green','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','green','green','blue',n,n],
      [n,n,n,n,'blue','green','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','green','blue',n,n,n],
      [n,n,n,n,n,'blue','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','gold','blue',n,n,n,n,n],
      [n,n,n,n,n,n,'blue','blue','gold','gold','gold','gold','gold','blue','blue',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'blue','blue','blue','blue','blue',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'blue','blue','blue','blue','blue',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'blue','blue','blue','blue','blue',n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'blue','blue','blue',n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'blue','blue','blue',n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'blue','blue',n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'blue','blue',n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,n,'brown','brown',n,n,n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'brown','brown','brown','brown',n,n,n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'brown','brown','brown','brown','brown','brown',n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'brown','brown','brown','brown','brown','brown','brown','brown',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,'brown','brown','brown','brown','brown','brown','brown','brown',n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,'brown','brown','brown','brown','brown','brown',n,n,n,n,n,n,n,n],
      [n,n,n,n,n,n,n,n,n,'brown','brown','brown','brown',n,n,n,n,n,n,n,n,n,n]
    ].map(r=>r.map(c=>c==='n'?null:c))
  }
};
