// 测试计算逻辑
const testCases = [
  {
    name: "轻度患者测试",
    formData: {
      consciousness: "清醒",
      speakingAbility: "完全正常，或仅有轻微构音不清",
      understandingAbility: "完全明白他人话语及复杂指令",
      walkingAbility: "独立走，步态基本平稳",
      trunkControl: "能独立坐稳，动态平衡好",
      upperLimbFunction: "胳膊能正常抬起梳头",
      strokeType: "缺血型",
      diseaseControl: "无基础病，或控制极佳",
      diseaseAge: "3-6个月（黄金期）",
      ageRange: "56-60岁"
    }
  },
  {
    name: "重度患者测试",
    formData: {
      consciousness: "模糊",
      speakingAbility: "仅能说单词/短语",
      understandingAbility: "仅明白少量简单词汇/手势",
      walkingAbility: "需别人重度扶持才能挪步",
      trunkControl: "需靠背或他人扶着才能坐",
      upperLimbFunction: "胳膊只能平移",
      strokeType: "大脑中动脉流域主干梗死，导致重度偏瘫",
      diseaseControl: "≥3种基础病，或至少1种控制差",
      diseaseAge: ">2年（缓慢期）",
      ageRange: "71-75岁"
    }
  }
];

// 模拟计算函数
function calculateCoefficients(data) {
  const neurologicalCoefficients = {
    strokeType: getStrokeTypeCoefficient(data.strokeType)
  };

  const bodyBasicCoefficients = {
    diseaseControl: getDiseaseControlCoefficient(data.diseaseControl)
  };

  const bodyFunctionCoefficients = {
    speakingAbility: getSpeakingAbilityCoefficient(data.speakingAbility),
    understandingAbility: getUnderstandingAbilityCoefficient(data.understandingAbility),
    trunkControl: getTrunkControlCoefficient(data.trunkControl),
    upperLimbFunction: getUpperLimbFunctionCoefficient(data.upperLimbFunction),
    walkingAbility: getWalkingAbilityCoefficient(data.walkingAbility)
  };

  const diseaseAgeCoefficients = {
    diseaseAge: getDiseaseAgeCoefficient(data.diseaseAge)
  };

  const ageSupportCoefficients = {
    ageRange: getAgeRangeCoefficient(data.ageRange)
  };

  return {
    neurologicalCoefficients,
    bodyBasicCoefficients,
    bodyFunctionCoefficients,
    diseaseAgeCoefficients,
    ageSupportCoefficients
  };
}

function getStrokeTypeCoefficient(strokeType) {
  const coefficients = {
    "缺血型": 1.0,
    "基底节 / 放射冠区梗死，导致轻度偏瘫": 1.05,
    "大脑中动脉流域主干梗死，导致重度偏瘫": 1.15,
    "脑出血 (>60ml) 或原发性脑干出血": 1.25
  };
  return coefficients[strokeType] || 1.0;
}

function getDiseaseControlCoefficient(diseaseControl) {
  const coefficients = {
    "无基础病，或控制极佳": 0.9,
    "1-2种基础病，药物控制基本稳定": 1.0,
    "≥3种基础病，或至少1种控制差": 1.2,
    "多种疾病，心/肺/肾功能不好": 1.4
  };
  return coefficients[diseaseControl] || 1.0;
}

function getSpeakingAbilityCoefficient(speakingAbility) {
  const coefficients = {
    "完全正常，或仅有轻微构音不清": 1.0,
    "表达有障碍，但能说完整短句": 1.1,
    "仅能说单词/短语": 1.4,
    "仅能发个别单音": 1.6
  };
  return coefficients[speakingAbility] || 1.0;
}

function getUnderstandingAbilityCoefficient(understandingAbility) {
  const coefficients = {
    "完全明白他人话语及复杂指令": 1.0,
    "能明白日常简单对话/指令": 1.1,
    "仅明白少量简单词汇/手势": 1.3,
    "对语言基本无反应（感觉性失语）": 1.7
  };
  return coefficients[understandingAbility] || 1.0;
}

function getTrunkControlCoefficient(trunkControl) {
  const coefficients = {
    "能独立坐稳，动态平衡好": 1.0,
    "能独立坐稳，静态平衡好": 1.1,
    "需用手撑着才能坐稳": 1.2,
    "需靠背或他人扶着才能坐": 1.5,
    "完全无法保持坐姿（瘫倒）": 1.8
  };
  return coefficients[trunkControl] || 1.0;
}

function getUpperLimbFunctionCoefficient(upperLimbFunction) {
  const coefficients = {
    "胳膊能正常抬起梳头": 1.0,
    "胳膊抬起能摸到桌子": 1.1,
    "胳膊只能平移": 1.5,
    "完全弛缓，完全无运动": 1.8
  };
  return coefficients[upperLimbFunction] || 1.0;
}

function getWalkingAbilityCoefficient(walkingAbility) {
  const coefficients = {
    "独立走，步态基本平稳": 1.0,
    "需用拐杖/助行器，独立行走": 1.2,
    "需别人重度扶持才能挪步": 1.6,
    "完全不能走(靠轮椅)": 1.9
  };
  return coefficients[walkingAbility] || 1.0;
}

function getDiseaseAgeCoefficient(diseaseAge) {
  const coefficients = {
    "3-6个月（黄金期）": 0.9,
    "6个月-2年（平台期）": 1.0,
    ">2年（缓慢期）": 1.2
  };
  return coefficients[diseaseAge] || 1.0;
}

function getAgeRangeCoefficient(ageRange) {
  const coefficients = {
    "56-60岁": 1.0,
    "61-65岁": 1.05,
    "71-75岁": 1.15,
    ">80岁": 1.25
  };
  return coefficients[ageRange] || 1.0;
}

function calculateMRSLevel(consciousness, functionalCoefficient) {
  if (consciousness === "昏迷" || consciousness === "植物状态") {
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
    return "1级";
  }
  
  return "未知意识状态";
}

// 测试计算
console.log("=== 测试计算结果 ===");
testCases.forEach((testCase, index) => {
  console.log(`\n--- ${testCase.name} ---`);
  
  const coefficients = calculateCoefficients(testCase.formData);
  console.log("系数:", coefficients);
  
  // 计算功能系数
  const funcValues = Object.values(coefficients.bodyFunctionCoefficients);
  const functionalCoefficient = funcValues.reduce((sum, val) => sum + val, 0) / funcValues.length;
  console.log("功能系数:", functionalCoefficient);
  
  // 计算MRS分级
  const mrsLevel = calculateMRSLevel(testCase.formData.consciousness, functionalCoefficient);
  console.log("MRS分级:", mrsLevel);
  
  // MRS价格表
  const mrsPriceTable = {
    "1级": 49800,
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
  console.log("基础价格:", basePrice);
  
  // 计算FDC系数
  const speaking = coefficients.bodyFunctionCoefficients.speakingAbility;
  const understanding = coefficients.bodyFunctionCoefficients.understandingAbility;
  const trunk = coefficients.bodyFunctionCoefficients.trunkControl;
  const upperLimb = coefficients.bodyFunctionCoefficients.upperLimbFunction;
  const walking = coefficients.bodyFunctionCoefficients.walkingAbility;
  
  const fdcCoefficient = speaking * 0.3 + understanding * 0.25 + trunk * 0.2 + upperLimb * 0.2 + walking * 0.1;
  console.log("FDC系数:", fdcCoefficient);
  
  // 计算TDC系数
  const neuroAvg = Object.values(coefficients.neurologicalCoefficients).reduce((sum, val) => sum + val, 0) / Object.values(coefficients.neurologicalCoefficients).length;
  const basicAvg = Object.values(coefficients.bodyBasicCoefficients).reduce((sum, val) => sum + val, 0) / Object.values(coefficients.bodyBasicCoefficients).length;
  const funcAvg = functionalCoefficient;
  const diseaseAge = Object.values(coefficients.diseaseAgeCoefficients).reduce((sum, val) => sum + val, 0) / Object.values(coefficients.diseaseAgeCoefficients).length;
  const ageSupport = Object.values(coefficients.ageSupportCoefficients).reduce((sum, val) => sum + val, 0) / Object.values(coefficients.ageSupportCoefficients).length;
  
  const tdcCoefficient = neuroAvg * 0.15 + basicAvg * 0.25 + funcAvg * 0.4 + diseaseAge * 0.1 + ageSupport * 0.1;
  console.log("TDC系数:", tdcCoefficient);
  
  // 计算最终价格
  const finalPrice = Math.round(fdcCoefficient * tdcCoefficient * basePrice);
  console.log("最终价格:", finalPrice);
});