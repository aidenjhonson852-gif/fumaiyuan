// 测试价格计算逻辑
console.log("=== 卒中评估报告系统 - 价格计算测试 ===");

// 模拟计算函数
function calculateDifficultyCoefficient(selectedAnswers) {
  // 获取各维度系数
  const coef9 = selectedAnswers['9'] ? parseFloat(selectedAnswers['9']) : 0;
  const coef10 = selectedAnswers['10'] ? parseFloat(selectedAnswers['10']) : 0;
  const coef11 = selectedAnswers['11'] ? parseFloat(selectedAnswers['11']) : 0;
  const coefAge = 0.9; // 病龄维度系数固定
  const coefSupport = 1.0; // 年龄支持维度系数固定
  
  // 计算康复难度系数
  const difficultyCoefficient = 
    (coef9 * 0.25) + 
    (coef10 * 0.25) + 
    (coef11 * 0.25) + 
    (coefAge * 0.15) + 
    (coefSupport * 0.10);
  
  return {
    coef9: coef9.toFixed(1),
    coef10: coef10.toFixed(1),
    coef11: coef11.toFixed(1),
    difficulty: difficultyCoefficient.toFixed(2)
  };
}

function getMRSLevelAndPrice(difficultyCoefficient) {
  const basePrices = {
    0: { level: "0级", price: 0 },
    1: { level: "1级", price: 39800 },
    2: { level: "2级", price: 59800 },
    3: { level: "3级", price: 79800 },
    4: { level: "4级", price: 99800 },
    5: { level: "5级", price: 119800 }
  };
  
  let mrsLevel, basePrice;
  
  if (difficultyCoefficient <= 1.0) {
    mrsLevel = 1;
  } else if (difficultyCoefficient <= 1.2) {
    mrsLevel = 2;
  } else if (difficultyCoefficient <= 1.4) {
    mrsLevel = 3;
  } else if (difficultyCoefficient <= 1.6) {
    mrsLevel = 4;
  } else {
    mrsLevel = 5;
  }
  
  basePrice = basePrices[mrsLevel].price;
  
  return {
    level: basePrices[mrsLevel].level,
    basePrice: basePrice,
    finalPrice: Math.round(basePrice * difficultyCoefficient)
  };
}

// 测试案例1：轻度患者
const mildPatient = {
  '9': '1.0', // 腔隙性梗死
  '10': '1.0', // 单发病灶
  '11': '1.0', // 无并发症
  '12': '1.0'  // 首次发病
};

// 测试案例2：重度患者
const severePatient = {
  '9': '1.6', // 大脑中动脉流域主干梗死
  '10': '1.4', // 双侧半球受累
  '11': '1.6', // 意识障碍合并脑疝风险
  '12': '1.5'  // 新旧病灶累及双侧半球
};

// 测试案例3：中度患者
const moderatePatient = {
  '9': '1.2', // 基底节梗死
  '10': '1.1', // 2至3个病灶
  '11': '1.1', // 轻度脑水肿
  '12': '1.15' // 复发2次
};

console.log("\n--- 轻度患者测试 ---");
const mildCoefficients = calculateDifficultyCoefficient(mildPatient);
const mildPriceInfo = getMRSLevelAndPrice(parseFloat(mildCoefficients.difficulty));
console.log("系数:", mildCoefficients);
console.log("MRS分级:", mildPriceInfo.level);
console.log("基础价格:", mildPriceInfo.basePrice);
console.log("最终价格:", mildPriceInfo.finalPrice);

console.log("\n--- 中度患者测试 ---");
const moderateCoefficients = calculateDifficultyCoefficient(moderatePatient);
const moderatePriceInfo = getMRSLevelAndPrice(parseFloat(moderateCoefficients.difficulty));
console.log("系数:", moderateCoefficients);
console.log("MRS分级:", moderatePriceInfo.level);
console.log("基础价格:", moderatePriceInfo.basePrice);
console.log("最终价格:", moderatePriceInfo.finalPrice);

console.log("\n--- 重度患者测试 ---");
const severeCoefficients = calculateDifficultyCoefficient(severePatient);
const severePriceInfo = getMRSLevelAndPrice(parseFloat(severeCoefficients.difficulty));
console.log("系数:", severeCoefficients);
console.log("MRS分级:", severePriceInfo.level);
console.log("基础价格:", severePriceInfo.basePrice);
console.log("最终价格:", severePriceInfo.finalPrice);

console.log("\n=== 价格差异分析 ===");
console.log("轻度 vs 中度价格差异:", moderatePriceInfo.finalPrice - mildPriceInfo.finalPrice);
console.log("中度 vs 重度价格差异:", severePriceInfo.finalPrice - moderatePriceInfo.finalPrice);
console.log("轻度 vs 重度价格差异:", severePriceInfo.finalPrice - mildPriceInfo.finalPrice);
console.log("重度价格是轻度的", (severePriceInfo.finalPrice / mildPriceInfo.finalPrice).toFixed(2), "倍");