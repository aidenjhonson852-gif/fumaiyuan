// 测试修复后的系数计算
console.log("=== 测试修复后的系数计算 ===\n");

// 模拟轻度患者选择
const mildCase = {
  'consciousness': '清醒',
  'paralysis': '无明确肢体瘫痪',
  '9': '1.0',
  '10': '1.0',
  '11': '1.0',
  '12': '1.0'
};

// 模拟重度患者选择
const severeCase = {
  'consciousness': '昏迷',
  'paralysis': '四肢瘫',
  '9': '1.7',
  '10': '1.4',
  '11': '1.6',
  '12': '1.5'
};

function calculateCoefficients(selectedAnswers) {
  // 直接使用选项值作为系数
  const strokeTypeCoeff = parseFloat(selectedAnswers['9']) || 1.0;
  const lesionRangeCoeff = parseFloat(selectedAnswers['10']) || 1.0;
  const acuteComplicationCoeff = parseFloat(selectedAnswers['11']) || 1.0;
  const recurrenceCoeff = parseFloat(selectedAnswers['12']) || 1.0;
  
  // 神经损伤维度平均值
  const neurologicalCoeff = (strokeTypeCoeff + lesionRangeCoeff + acuteComplicationCoeff + recurrenceCoeff) / 4;
  
  // 身体基础维度系数 (权重0.25)
  const bodyBasicCoeff = 1.1;
  
  // 功能状态维度系数 (权重0.4)
  const paralysisMap = {
    "清醒": 1.0,
    "模糊": 1.1,
    "微意识": 1.3,
    "昏迷": 1.8
  };
  const bodyFunctionCoeff = paralysisMap[selectedAnswers['consciousness']] || 1.2;
  
  // 病龄维度系数 (权重0.1)
  const diseaseAgeCoeff = 0.9;
  
  // 年龄支持维度系数 (权重0.1)
  const ageSupportCoeff = 1.0;
  
  // 按照Excel权重计算康复难度系数
  const difficultyCoefficient = 
    (neurologicalCoeff * 0.15) + 
    (bodyBasicCoeff * 0.25) + 
    (bodyFunctionCoeff * 0.4) + 
    (diseaseAgeCoeff * 0.1) + 
    (ageSupportCoeff * 0.1);
  
  return {
    neurological: neurologicalCoeff.toFixed(2),
    bodyBasic: bodyBasicCoeff.toFixed(2),
    bodyFunction: bodyFunctionCoeff.toFixed(2),
    diseaseAge: diseaseAgeCoeff.toFixed(2),
    ageSupport: ageSupportCoeff.toFixed(2),
    difficulty: difficultyCoefficient.toFixed(2)
  };
}

console.log("轻度患者系数:");
const mildCoeffs = calculateCoefficients(mildCase);
console.log(mildCoeffs);

console.log("\n重度患者系数:");
const severeCoeffs = calculateCoefficients(severeCase);
console.log(severeCoeffs);

console.log("\n=== 价格计算 ===");
const basePrices = {
  "0-1级": 49800,
  "2级": 69800,
  "3级（轻）": 99800,
  "3级（重）": 129800,
  "4级（轻）": 159800,
  "4级（重）": 189800,
  "5级": 219800,
  "5级+（最小意识）": 229800,
  "6级（植物状态）": 249800
};

// 轻度患者：清醒 + 功能系数1.0 = 2级
const mildMRS = "2级";
const mildBasePrice = basePrices[mildMRS];
const mildFinalPrice = Math.round(mildBasePrice * parseFloat(mildCoeffs.difficulty));

// 重度患者：昏迷 + 功能系数1.8 = 6级
const severeMRS = "6级（植物状态）";
const severeBasePrice = basePrices[severeMRS];
const severeFinalPrice = Math.round(severeBasePrice * parseFloat(severeCoeffs.difficulty));

console.log(`轻度患者: ${mildMRS}, 基础价格: ${mildBasePrice}, 最终价格: ${mildFinalPrice}`);
console.log(`重度患者: ${severeMRS}, 基础价格: ${severeBasePrice}, 最终价格: ${severeFinalPrice}`);
console.log(`价格差异: ${(severeFinalPrice / mildFinalPrice).toFixed(2)} 倍`);

console.log("\n=== 修复验证完成 ===");