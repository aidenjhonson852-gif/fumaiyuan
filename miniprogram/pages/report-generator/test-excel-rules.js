// 测试Excel规则的价格计算
console.log("=== Excel规则价格计算测试 ===");

// Excel基础价格表 - 9个等级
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

// 按照Excel权重计算康复难度系数
function calculateDifficultyCoefficient(selectedAnswers) {
  // 神经损伤维度系数 (权重0.15)
  const strokeTypeMap = {
    "腔隙性梗死（小于1.5cm），非关键功能区": 1.0,
    "基底节或放射冠区梗死，导致轻度偏瘫": 1.2,
    "大脑中动脉流域皮层支梗死，导致中度偏瘫": 1.4,
    "大脑中动脉流域主干梗死，导致重度偏瘫": 1.6,
    "脑干或丘脑梗死": 1.7
  };
  
  const lesionRangeMap = {
    "单发病灶": 1.0,
    "2至3个病灶": 1.1,
    "多发腔隙性梗死": 1.2,
    "双侧半球受累": 1.4
  };
  
  const acuteComplicationMap = {
    "无并发症": 1.0,
    "轻度脑水肿": 1.1,
    "中线移位或脑疝风险": 1.3,
    "继发出血或癫痫": 1.5,
    "意识障碍合并脑疝风险": 1.6
  };
  
  const recurrenceMap = {
    "首次发病": 1.0,
    "复发2次，新发病灶非关键区": 1.15,
    "复发大于等于3次，或多发腔隙状态": 1.3,
    "新旧病灶累及双侧半球": 1.5
  };
  
  // 计算神经损伤维度各系数
  const strokeTypeCoeff = strokeTypeMap[selectedAnswers.strokeType] || 1.0;
  const lesionRangeCoeff = lesionRangeMap[selectedAnswers.lesionRange] || 1.0;
  const acuteComplicationCoeff = acuteComplicationMap[selectedAnswers.acuteComplication] || 1.0;
  const recurrenceCoeff = recurrenceMap[selectedAnswers.recurrence] || 1.0;
  
  // 神经损伤维度平均值
  const neurologicalCoeff = (strokeTypeCoeff + lesionRangeCoeff + acuteComplicationCoeff + recurrenceCoeff) / 4;
  
  // 身体基础维度系数 (权重0.25) - 使用默认值
  const bodyBasicCoeff = 1.1; // 默认值：1-2种基础病，药物控制基本稳定
  
  // 功能状态维度系数 (权重0.4) - 根据瘫痪范围估算
  const paralysisMap = {
    "无明确肢体瘫痪": 1.0,
    "单瘫": 1.1,
    "左侧偏瘫": 1.3,
    "右侧偏瘫": 1.3,
    "双侧偏瘫": 1.6,
    "四肢瘫": 1.8
  };
  const bodyFunctionCoeff = paralysisMap[selectedAnswers.paralysis] || 1.2;
  
  // 病龄维度系数 (权重0.1) - 使用默认值
  const diseaseAgeCoeff = 0.9; // 默认值：3-6个月（黄金期）
  
  // 年龄支持维度系数 (权重0.1) - 使用默认值
  const ageSupportCoeff = 1.0; // 默认值：56-60岁
  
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

// 根据意识状态和康复难度系数确定MRS分级 - 按照Excel规则
function calculateMRSLevel(consciousness, functionalCoefficient) {
  // 意识状态判断
  if (consciousness === "昏迷" || consciousness === "昏迷或植物状态") {
    return "6级（植物状态）";
  }
  
  if (consciousness === "微意识") {
    if (functionalCoefficient >= 2.1) return "5级+（最小意识）";
    if (functionalCoefficient >= 2.0) return "5级";
    if (functionalCoefficient >= 1.7) return "4级（重）";
    if (functionalCoefficient >= 1.5) return "4级（轻）";
    if (functionalCoefficient >= 1.3) return "3级（重）";
    if (functionalCoefficient >= 1.1) return "3级（轻）";
    return "2级";
  }
  
  if (consciousness === "清醒" || consciousness === "模糊") {
    if (functionalCoefficient >= 2.0) return "5级";
    if (functionalCoefficient >= 1.7) return "4级（重）";
    if (functionalCoefficient >= 1.5) return "4级（轻）";
    if (functionalCoefficient >= 1.3) return "3级（重）";
    if (functionalCoefficient >= 1.1) return "3级（轻）";
    if (functionalCoefficient >= 1.0) return "2级";
    return "0-1级";
  }
  
  return "未知意识状态";
}

// 测试案例1：轻度患者
const mildPatient = {
  consciousness: "清醒",
  paralysis: "无明确肢体瘫痪",
  strokeType: "腔隙性梗死（小于1.5cm），非关键功能区",
  lesionRange: "单发病灶",
  acuteComplication: "无并发症",
  recurrence: "首次发病"
};

// 测试案例2：重度患者
const severePatient = {
  consciousness: "昏迷",
  paralysis: "四肢瘫",
  strokeType: "大脑中动脉流域主干梗死，导致重度偏瘫",
  lesionRange: "双侧半球受累",
  acuteComplication: "意识障碍合并脑疝风险",
  recurrence: "新旧病灶累及双侧半球"
};

// 测试案例3：中度患者
const moderatePatient = {
  consciousness: "模糊",
  paralysis: "左侧偏瘫",
  strokeType: "基底节或放射冠区梗死，导致轻度偏瘫",
  lesionRange: "2至3个病灶",
  acuteComplication: "轻度脑水肿",
  recurrence: "复发2次，新发病灶非关键区"
};

console.log("\n--- 轻度患者测试 ---");
const mildCoefficients = calculateDifficultyCoefficient(mildPatient);
const mildMRSLevel = calculateMRSLevel(mildPatient.consciousness, parseFloat(mildCoefficients.bodyFunction));
const mildBasePrice = basePrices[mildMRSLevel] || 69800;
const mildFinalPrice = Math.round(mildBasePrice * parseFloat(mildCoefficients.difficulty));

console.log("系数:", mildCoefficients);
console.log("意识状态:", mildPatient.consciousness);
console.log("MRS分级:", mildMRSLevel);
console.log("基础价格:", mildBasePrice);
console.log("最终价格:", mildFinalPrice);

console.log("\n--- 中度患者测试 ---");
const moderateCoefficients = calculateDifficultyCoefficient(moderatePatient);
const moderateMRSLevel = calculateMRSLevel(moderatePatient.consciousness, parseFloat(moderateCoefficients.bodyFunction));
const moderateBasePrice = basePrices[moderateMRSLevel] || 69800;
const moderateFinalPrice = Math.round(moderateBasePrice * parseFloat(moderateCoefficients.difficulty));

console.log("系数:", moderateCoefficients);
console.log("意识状态:", moderatePatient.consciousness);
console.log("MRS分级:", moderateMRSLevel);
console.log("基础价格:", moderateBasePrice);
console.log("最终价格:", moderateFinalPrice);

console.log("\n--- 重度患者测试 ---");
const severeCoefficients = calculateDifficultyCoefficient(severePatient);
const severeMRSLevel = calculateMRSLevel(severePatient.consciousness, parseFloat(severeCoefficients.bodyFunction));
const severeBasePrice = basePrices[severeMRSLevel] || 69800;
const severeFinalPrice = Math.round(severeBasePrice * parseFloat(severeCoefficients.difficulty));

console.log("系数:", severeCoefficients);
console.log("意识状态:", severePatient.consciousness);
console.log("MRS分级:", severeMRSLevel);
console.log("基础价格:", severeBasePrice);
console.log("最终价格:", severeFinalPrice);

console.log("\n=== Excel规则价格差异分析 ===");
console.log("轻度 vs 中度价格差异:", moderateFinalPrice - mildFinalPrice);
console.log("中度 vs 重度价格差异:", severeFinalPrice - moderateFinalPrice);
console.log("轻度 vs 重度价格差异:", severeFinalPrice - mildFinalPrice);
console.log("重度价格是轻度的", (severeFinalPrice / mildFinalPrice).toFixed(2), "倍");

console.log("\n=== MRS分级对比 ===");
console.log("轻度患者:", mildMRSLevel);
console.log("中度患者:", moderateMRSLevel);
console.log("重度患者:", severeMRSLevel);