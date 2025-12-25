// 测试新的计算逻辑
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
      handFunction: "能完成精细操作(写字、扣扣)",
      standingBalance: "独立站立，单腿站>10秒",
      limbSensation: "完全有感觉",
      swallowingSafety: "正常进食/水，无呛咳",
      facialFunction: "表情正常(对称)，无流涎，闭目完全",
      transferAbility: "完全独立安全完成",
      continence: "完全能控制（大小便均可自主控制）",
      selfCare: "完全能自理（能独立完成穿衣、洗漱、如厕、进食等）",
      cognitiveFunction: "认知基本正常，无单侧忽略",
      
      // 神经损伤维度
      strokeType: "缺血型",
      strokeTypeAndLocation: "缺血型",
      lesionRange: "单发病灶",
      acuteComplication: "无并发症",
      recurrence: "首次发病",
      
      // 身体基础维度
      diseaseControl: "无基础病，或控制极佳",
      nutrition: "营养良好，经口进食正常",
      motivation: "康复意愿强烈",
      vitalSigns: "生命体征平稳",
      
      // 病龄与支持
      onsetDate: "2025-06-15", // 6个月前
      assessmentDate: "2025-12-15", // 今天
      birthDate: "1965-12-15", // 60岁
      familySupport: "支持意愿较强"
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
      handFunction: "仅能粗大抓握",
      standingBalance: "最大辅助下勉强站立",
      limbSensation: "大部分没感觉(仅深压有知觉)",
      swallowingSafety: "进软食/糊状食物尚可，饮水呛咳",
      facialFunction: "明显面瘫，常流涎，闭目力弱",
      transferAbility: "需2人或借助机器",
      continence: "经常漏尿/便，需用尿不湿/护理垫，有便意/尿意",
      selfCare: "完全不能自理，全部需要他人帮助",
      cognitiveFunction: "中度认知障碍，明显单侧忽略",
      
      // 神经损伤维度
      strokeType: "大脑中动脉流域主干梗死，导致重度偏瘫",
      strokeTypeAndLocation: "大脑中动脉流域主干梗死，导致重度偏瘫",
      lesionRange: "双侧半球受累",
      acuteComplication: "中线移位 / 脑疝风险",
      recurrence: "复发≥3 次，或多发腔隙状态",
      
      // 身体基础维度
      diseaseControl: "≥3种基础病，或至少1种控制差",
      nutrition: "营养风险，需鼻饲支持",
      motivation: "情绪低落/焦虑，配合度一般",
      vitalSigns: "生命体征不稳定，需监护",
      
      // 病龄与支持
      onsetDate: "2023-06-15", // 2.5年前
      assessmentDate: "2025-12-15", // 今天
      birthDate: "1950-12-15", // 75岁
      familySupport: "支持意愿较弱"
    }
  }
];

// 系数映射表
const coefficients = {
  strokeType: {
    "缺血型": 1.0,
    "出血型（<30ml），非关键区": 1.3,
    "出血型（30-60ml）或关键区出血": 1.6,
    "出血型（>60ml）或原发性脑干出血": 1.9,
    "混合型": 1.5,
    "腔隙性梗死 (<1.5cm)，非关键功能区": 1.0,
    "基底节 / 放射冠区梗死，导致轻度偏瘫": 1.2,
    "大脑中动脉流域皮层支梗死，导致中度偏瘫": 1.4,
    "大脑中动脉流域主干梗死，导致重度偏瘫": 1.6,
    "脑干/丘脑梗死": 1.7,
    "脑出血 (<30ml)，非关键区": 1.3,
    "脑出血 (30-60ml) 或关键区出血": 1.6,
    "脑出血 (>60ml) 或原发性脑干出血": 1.9
  },
  lesionRange: {
    "单发病灶": 1.0,
    "2-3个散在病灶": 1.1,
    "多发腔隙性梗死": 1.2,
    "双侧半球受累": 1.4
  },
  acuteComplication: {
    "无并发症": 1.0,
    "轻度脑水肿": 1.1,
    "中线移位 / 脑疝风险": 1.3,
    "继发出血 / 癫痫": 1.5,
    "意识障碍合并脑疝风险": 1.6
  },
  recurrence: {
    "首次发病": 1.0,
    "复发 2 次，新发病灶非关键区": 1.15,
    "复发≥3 次，或多发腔隙状态": 1.3,
    "新旧病灶累及双侧半球": 1.5
  },
  diseaseControl: {
    "无基础病，或控制极佳": 1.0,
    "1-2种基础病，药物控制基本稳定": 1.1,
    "1-2种基础病，药物控制中度波动": 1.15,
    "≥3种基础病，或至少1种控制差": 1.2,
    "多种疾病，心/肺/肾功能不好": 1.3
  },
  walkingAbility: {
    "独立走，步态基本平稳": 1.0,
    "独立行走，但步态轻微异常": 1.1,
    "需用拐杖/助行器，独立行走": 1.2,
    "需别人轻度扶着才能走": 1.4,
    "需别人重度扶持才能挪步": 1.6,
    "完全不能走(靠轮椅)": 1.9,
    "完全卧床，无法坐轮椅": 2.1
  },
  speakingAbility: {
    "完全正常，或仅有轻微构音不清": 1.0,
    "表达有障碍，但能说完整短句": 1.1,
    "仅能说单词/短语": 1.4,
    "仅能发个别单音": 1.6,
    "完全不能说（运动性失语）": 1.8
  }
};

// 计算函数
function calculatePrice(formData) {
  // 计算各维度系数
  const neurologicalCoefficients = {
    strokeType: coefficients.strokeType[formData.strokeType] || 1.0,
    lesionRange: coefficients.lesionRange[formData.lesionRange] || 1.0,
    acuteComplication: coefficients.acuteComplication[formData.acuteComplication] || 1.0,
    recurrence: coefficients.recurrence[formData.recurrence] || 1.0
  };

  const bodyBasicCoefficients = {
    diseaseControl: coefficients.diseaseControl[formData.diseaseControl] || 1.0
  };

  const bodyFunctionCoefficients = {
    speakingAbility: coefficients.speakingAbility[formData.speakingAbility] || 1.0,
    understandingAbility: coefficients.understandingAbility ? coefficients.understandingAbility[formData.understandingAbility] || 1.0 : 1.0,
    walkingAbility: coefficients.walkingAbility[formData.walkingAbility] || 1.0
  };

  // 计算功能系数
  const funcValues = Object.values(bodyFunctionCoefficients);
  const functionalCoefficient = funcValues.reduce((sum, val) => sum + val, 0) / funcValues.length;

  // 计算MRS分级
  let mrsLevel;
  if (formData.consciousness === '昏迷/植物状态') {
    mrsLevel = '6级（植物状态）';
  } else if (formData.consciousness === '微意识') {
    mrsLevel = '5级+（最小意识）';
  } else {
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

  // 计算FDC系数
  const speaking = bodyFunctionCoefficients.speakingAbility;
  const understanding = bodyFunctionCoefficients.understandingAbility;
  const walking = bodyFunctionCoefficients.walkingAbility;
  const fdcCoefficient = speaking * 0.3 + understanding * 0.25 + walking * 0.45; // 简化版

  // 计算TDC系数
  const neuroAvg = Object.values(neurologicalCoefficients).reduce((sum, val) => sum + val, 0) / Object.values(neurologicalCoefficients).length;
  const basicAvg = Object.values(bodyBasicCoefficients).reduce((sum, val) => sum + val, 0) / Object.values(bodyBasicCoefficients).length;
  const funcAvg = functionalCoefficient;
  const tdcCoefficient = neuroAvg * 0.3 + basicAvg * 0.3 + funcAvg * 0.4;

  // 计算最终价格
  const finalPrice = Math.round(fdcCoefficient * tdcCoefficient * basePrice);

  return {
    mrsLevel,
    basePrice,
    fdcCoefficient: Math.round(fdcCoefficient * 100) / 100,
    tdcCoefficient: Math.round(tdcCoefficient * 100) / 100,
    functionalCoefficient: Math.round(functionalCoefficient * 100) / 100,
    finalPrice
  };
}

// 运行测试
console.log("=== 新的计算逻辑测试结果 ===");
testCases.forEach((testCase, index) => {
  console.log(`\n--- ${testCase.name} ---`);
  console.log('意识状态:', testCase.formData.consciousness);
  console.log('行走能力:', testCase.formData.walkingAbility);
  console.log('卒中类型:', testCase.formData.strokeType);
  console.log('病灶范围:', testCase.formData.lesionRange);
  console.log('疾病控制:', testCase.formData.diseaseControl);
  
  const result = calculatePrice(testCase.formData);
  console.log('MRS分级:', result.mrsLevel);
  console.log('基础价格:', result.basePrice);
  console.log('功能系数:', result.functionalCoefficient);
  console.log('FDC系数:', result.fdcCoefficient);
  console.log('TDC系数:', result.tdcCoefficient);
  console.log('最终价格:', result.finalPrice);
});