// 拼豆物语 - 评分计算

/**
 * 比对玩家网格与目标图案
 * @param {Array<Array<string|null>>} playerGrid - 玩家放置的网格
 * @param {Array<Array<string|null>>} patternGrid - 目标图案
 * @returns {Object} { totalCells, correctCells, wrongCells, missedCells, extraCells, accuracy }
 */
function compareGrids(playerGrid, patternGrid) {
  const rows = patternGrid.length;
  const cols = patternGrid[0].length;
  let totalCells = 0;
  let correctCells = 0;
  let wrongCells = 0;
  let missedCells = 0;
  let extraCells = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const target = patternGrid[r][c];
      const player = playerGrid[r] ? playerGrid[r][c] : null;

      if (target !== null && target !== undefined) {
        totalCells++;
        if (player === target) {
          correctCells++;
        } else if (player === null || player === undefined) {
          missedCells++;
        } else {
          wrongCells++;
        }
      } else if (player !== null && player !== undefined) {
        extraCells++;
      }
    }
  }

  return {
    totalCells,
    correctCells,
    wrongCells,
    missedCells,
    extraCells,
    accuracy: totalCells > 0 ? correctCells / totalCells : 0
  };
}

/**
 * 根据比对结果计算星级和金币
 * @param {Object} compareResult - compareGrids 的返回值
 * @param {number} baseReward - 订单基础奖励
 * @returns {Object} { stars, goldEarned, accuracy, commentIndex }
 */
function calculateScore(compareResult, baseReward) {
  const { accuracy } = compareResult;

  let stars;
  let goldMultiplier;
  let commentIndex;

  if (accuracy >= 0.95) {
    stars = 3;
    goldMultiplier = 1.5;
    commentIndex = 0;
  } else if (accuracy >= 0.80) {
    stars = 2;
    goldMultiplier = 1.0;
    commentIndex = 1;
  } else if (accuracy >= 0.50) {
    stars = 1;
    goldMultiplier = 0.7;
    commentIndex = 2;
  } else {
    stars = 0;
    goldMultiplier = 0.3;
    commentIndex = 3;
  }

  const goldEarned = Math.floor(baseReward * goldMultiplier);
  const accuracyPercent = Math.floor(accuracy * 100);

  return { stars, goldEarned, accuracy: accuracyPercent, commentIndex };
}
