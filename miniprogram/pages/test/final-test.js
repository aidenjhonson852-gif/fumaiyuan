// 最终测试 - 验证修复后的价格计算
console.log("=== 最终价格计算测试 ===");

// 模拟小程序页面的计算逻辑
function calculateFinalPrice(formData) {
  // 神经损伤维度系数
  const strokeTypeMap = {
    "缺血型": 1.0,
    "大脑中动脉流域主干梗死，导致重度偏瘫": 1.6
  };
  
  const lesionRangeMap = {
    "单发病灶": 1.0,
    "双侧半球受累": 1.4
  };
  
  const acuteComplicationMap = {
    "无并发症": 1.0,
    "中线移位 / 脑疝风险": 1.3
  };
  
  const recurrenceMap = {
    "首次发病": 1.0,
    "复发≥3 次，或多发腔隙状态": 1.3
  };

  // 身体基础维度系数
  const diseaseControlMap = {
    "无基础病，或控制极佳": 1.0,
    "≥3种基础病，或至少1种控制差": 1.2
  };

  // 功能状态维度系数
  const speakingAbilityMap = {
    "完全正常，或仅有轻微构音不清": 1.0,
    "仅能说单词/短语": 1.4
  };
  
  const understandingAbilityMap = {
    "完全明白他人话语及复杂指令": 1.0,
    "仅明白少量简单词汇/手势": 1.3
  };
  
  const walkingAbilityMap = {
    "独立走，步态基本平稳": 1.0,
    "需别人重度扶持才能挪步": 1.6
  };

  // 计算各维度系数
  const neurologicalCoefficients = {
    strokeType: strokeTypeMap[formData.strokeType] || 1.0,
    lesionRange: lesionRangeMap[formData.lesionRange] || 1.0,
    acuteComplication: acuteComplicationMap[formData.acuteComplication] || 1.0,
    recurrence: recurrenceMap[formData.recurrence] || 1.0
  };

  const bodyBasicCoefficients = {
    diseaseControl: diseaseControlMap[formData.diseaseControl] || 1.0
  };

  const bodyFunctionCoefficients = {
    speakingAbility: speakingAbilityMap[formData.speakingAbility] || 1.0,
    understandingAbility: understandingAbilityMap[formData.understandingAbility] || 1.0,
    walkingAbility: walkingAbilityMap[formData.walkingAbility] || 1.0
  };

  // 计算功能系数（用于MRS分级）
  const funcValues = Object.values(bodyFunctionCoefficients);
  const functionalCoefficient = funcValues.reduce((sum, val) => sum + val, 0) / funcValues.length;

  // 计算MRS分级
  let mrsLevel;
  if (formData.consciousness === '昏迷/植物状态') {
    mrsLevel = '6级（植物状态）';
  } else if (formData.consciousness === '微意识') {
    mrsLevel = '5级+（最小意识）';
  } else if (formData.consciousness === '清醒' || formData.consciousness === '模糊') {
    // 根据行走能力判断
    if (formData.walkingAbility === '完全卧床，无法坐轮椅') mrsLevel = '5级';
    else if (formData.walkingAbility === '完全不能走(靠轮椅)') mrsLevel = '4级（重）';
    else if (formData.walkingAbility === '需别人重度扶持才能挪步') mrsLevel = '4级（轻）';
    else if (formData.walkingAbility === '需别人轻度扶着才能走') mrsLevel = '3级（重）';
    else if (formData.walkingAbility === '需用拐杖/助行器，独立行走') mrsLevel = '3级（轻）';
    else if (formData.walkingAbility === '独立行走，但步态轻微异常') mrsLevel = '2级';
    else mrsLevel = '0-1级';
  }

  // MRS价格表
  const mrsPriceTable = {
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

  const basePrice = mrsPriceTable[mrsLevel] || 69800;

  // 计算FDC系数 - 功能领域综合系数
  const speaking = bodyFunctionCoefficients.speakingAbility;
  const understanding = bodyFunctionCoefficients.understandingAbility;
  const walking = bodyFunctionCoefficients.walkingAbility;
  const fdcCoefficient = speaking * 0.3 + understanding * 0.25 + walking * 0.45; // 简化版，只考虑主要功能

  // 计算TDC系数 - 多维度加权系数
  const neuroAvg = Object.values(neurologicalCoefficients).reduce((sum, val) => sum + val, 0) / Object.values(neurologicalCoefficients).length;
  const basicAvg = Object.values(bodyBasicCoefficients).reduce((sum, val) => sum + val, 0) / Object.values(bodyBasicCoefficients).length;
  const funcAvg = functionalCoefficient;
  const tdcCoefficient = neuroAvg * 0.15 + basicAvg * 0.25 + funcAvg * 0.4 + 0.1 * 0.1 + 1.0 * 0.1; // 简化病龄和年龄支持

  // 计算最终服务总价 = FDC系数 * TDC系数 * 基础价
  const finalPrice = Math.round(fdcCoefficient * tdcCoefficient * basePrice);

  return {
    mrsLevel,
    basePrice,
    functionalCoefficient: Math.round(functionalCoefficient * 100) / 100,
    fdcCoefficient: Math.round(fdcCoefficient * 100) / 100,
    tdcCoefficient: Math.round(tdcCoefficient * 100) / 100,
    finalPrice
  };
}

// 测试案例
const mildPatient = {
  consciousness: "清醒",
  speakingAbility: "完全正常，或仅有轻微构音不清",
  understandingAbility: "完全明白他人话语及复杂指令",
  walkingAbility: "独立走，步态基本平稳",
  strokeType: "缺血型",
  lesionRange: "单发病灶",
  acuteComplication: "无并发症",
  recurrence: "首次发病",
  diseaseControl: "无基础病，或控制极佳"
};

const severePatient = {
  consciousness: "模糊",
  speakingAbility: "仅能说单词/短语",
  understandingAbility: "仅明白少量简单词汇/手势",
  walkingAbility: "需别人重度扶持才能挪步",
  strokeType: "大脑中动脉流域主干梗死，导致重度偏瘫",
  lesionRange: "双侧半球受累",
  acuteComplication: "中线移位 / 脑疝风险",
  recurrence: "复发≥3 次，或多发腔隙状态",
  diseaseControl: "≥3种基础病，或至少1种控制差"
};

// 计算结果
const mildResult = calculateFinalPrice(mildPatient);
const severeResult = calculateFinalPrice(severePatient);

console.log("\n--- 轻度患者 ---");
console.log("意识状态:", mildPatient.consciousness);
console.log("行走能力:", mildPatient.walkingAbility);
console.log("MRS分级:", mildResult.mrsLevel);
console.log("基础价格:", mildResult.basePrice);
console.log("功能系数:", mildResult.functionalCoefficient);
console.log("FDC系数:", mildResult.fdcCoefficient);
console.log("TDC系数:", mildResult.tdcCoefficient);
console.log("最终价格: ¥" + mildResult.finalPrice);

console.log("\n--- 重度患者 ---");
console.log("意识状态:", severePatient.consciousness);
console.log("行走能力:", severePatient.walkingAbility);
console.log("MRS分级:", severeResult.mrsLevel);
console.log("基础价格:", severeResult.basePrice);
console.log("功能系数:", severeResult.functionalCoefficient);
console.log("FDC系数:", severeResult.fdcCoefficient);
console.log("TDC系数:", severeResult.tdcCoefficient);
console.log("最终价格: ¥" + severeResult.finalPrice);

console.log("\n=== 价格差异分析 ===");
console.log("价格差异: ¥" + (severeResult.finalPrice - mildResult.finalPrice));
console.log("价格倍数: " + (severeResult.finalPrice / mildResult.finalPrice).toFixed(2) + "倍");
console.log("MRS级别差异:", mildResult.mrsLevel, "vs", severeResult.mrsLevel);