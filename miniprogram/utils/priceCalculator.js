// utils/priceCalculator.js
const { getConfig } = require('./config-loader.js');
const CONSCIOUSNESS_CONFIG = getConfig();


// 字段名映射 - 将英文key映射到中文name
const FIELD_MAPPING = {
  'walking': '行走功能',
  'transfer': '转移能力', 
  'upperLimb': '上肢近端功能',
  'handFunction': '手部精细功能',
  'swallowing': '吞咽安全',
  'comprehension': '听懂能力',
  'speech': '说话能力',
  'cognition': '认知功能',
  'selfCare': '自理能力',
  'continence': '二便控制',
  'trunkControl': '躯干控制',
  'standingBalance': '站立平衡',
  'sensation': '肢体感觉',
  'facialFunction': '面部功能'
};

// 转换评分数据字段名
function normalizeScores(scores) {
  const normalized = {};
  Object.keys(scores).forEach(key => {
    const mappedKey = FIELD_MAPPING[key] || key;
    normalized[mappedKey] = scores[key];
  });
  return normalized;
}

// 根据意识状态计算功能状态维度系数
function calculateFDCCoefficient(scores, consciousness) {
  // 标准化字段名
  scores = normalizeScores(scores);
  const config = CONSCIOUSNESS_CONFIG[consciousness];
  if (!config) {
    console.warn('未找到意识状态配置:', consciousness);
    return 1.0;
  }
  
  let fdc = 0;
  let totalWeight = 0;
  
  // 从 assessmentItems 数组中提取权重和名称映射
  if (config.assessmentItems && Array.isArray(config.assessmentItems)) {
    config.assessmentItems.forEach(item => {
      const weight = item.weight || 0;
      if (weight > 0) {  // 只处理有权重的项目
        const itemName = item.name;
        const score = scores[itemName] || 1; // 如果没有评分，默认为1（基准值）
        
        fdc += score * weight;
        totalWeight += weight;
      }
    });
  } else {
    console.warn('配置文件格式错误，缺少 assessmentItems 数组');
    return 1.0;
  }
  
  // 确保总权重为1.0
  if (totalWeight > 0) {
    fdc = fdc / totalWeight;
  }
  
  console.log('FDC系数计算:', {
    consciousness,
    fdc,
    assessmentItems: config.assessmentItems,
    scores,
    totalWeight
  });
  
  return fdc;
}

// 计算神经损伤维度系数
function calculateNeuralDamageCoefficient(strokeType, lesionLocation, paralysisSide) {
  let coefficient = 1.0;
  
  // 根据卒中类型调整
  if (strokeType) {
    if (strokeType.includes('出血型（>60ml）')) {
      coefficient *= 1.8;
    } else if (strokeType.includes('出血型（30-60ml）')) {
      coefficient *= 1.5;
    } else if (strokeType.includes('出血型（<30ml）')) {
      coefficient *= 1.2;
    } else if (strokeType.includes('缺血型')) {
      coefficient *= 1.0;
    } else if (strokeType.includes('混合型')) {
      coefficient *= 1.6;
    }
  }

  // 根据病灶范围调整
  if (lesionLocation) {
    if (lesionLocation.includes('双侧半球受累')) {
      coefficient *= 1.6;
    } else if (lesionLocation.includes('多发腔隙性梗死')) {
      coefficient *= 1.3;
    } else if (lesionLocation.includes('2-3个散在病灶')) {
      coefficient *= 1.1;
    } else if (lesionLocation.includes('单发病灶')) {
      coefficient *= 1.0;
    }
  }

  coefficient = Math.min(2.5, coefficient);
  
  console.log('神经损伤系数计算:', {
    strokeType,
    lesionLocation,
    paralysisSide,
    coefficient
  });
  
  return coefficient;
}

// 计算身体基础维度系数
function calculatePhysicalBaseCoefficient(consciousness) {
  let coefficient = 1.0;
  
  switch(consciousness) {
    case '清醒':
      coefficient = 1.0;
      break;
      
    case '模糊':
      coefficient = 1.1;
      break;
      
    case '微意识':
      coefficient = 1.2;
      break;
      
    case '昏迷/植物状态':
      coefficient = 1.3;
      break;
      
    default:
      coefficient = 1.0;
  }
  
  console.log('身体基础系数计算:', {
    consciousness,
    coefficient
  });
  
  return coefficient;
}

// 计算病龄维度系数
function calculateIllnessDurationCoefficient(illnessDuration) {
  let coefficient = 1.0;
  
  if (illnessDuration <= 1) {
    coefficient = 1.3;  // 超急性期
  } else if (illnessDuration <= 3) {
    coefficient = 1.2;  // 急性期
  } else if (illnessDuration <= 6) {
    coefficient = 1.1;  // 亚急性期
  } else if (illnessDuration <= 12) {
    coefficient = 1.0;  // 恢复期早期
  } else {
    coefficient = 0.9;  // 恢复期后期/慢性期
  }
  
  console.log('病龄系数计算:', {
    illnessDuration,
    coefficient
  });
  
  return coefficient;
}

// 计算年龄支持维度系数
function calculateAgeSupportCoefficient(age, familySupport) {
  let coefficient = 1.0;
  
  if (age < 18) {
    coefficient = 1.3;  // 儿童患者
  } else if (age >= 65) {
    coefficient = 1.1;  // 老年患者
  } else {
    coefficient = 1.0;  // 成人患者
  }
  
  // 根据家庭支持情况调整
  if (familySupport === '良好') {
    coefficient *= 0.95;  // 良好支持，系数略微降低
  } else if (familySupport === '较差') {
    coefficient *= 1.05;  // 支持较差，系数略微增加
  }
  
  console.log('年龄支持系数计算:', {
    age,
    familySupport,
    coefficient
  });
  
  return coefficient;
}

// 计算核心障碍系数
function calculateCDCCoefficient(functionScores, consciousness) {
  let coefficient = 1.0;
  
  // 根据意识状态调整
  switch(consciousness) {
    case '清醒':
      coefficient = 1.0;
      break;
      
    case '模糊':
      coefficient = 1.1;
      break;
      
    case '微意识':
      coefficient = 1.2;
      break;
      
    case '昏迷/植物状态':
      coefficient = 1.3;
      break;
      
    default:
      coefficient = 1.0;
  }
  
  console.log('核心障碍系数计算:', {
    consciousness,
    coefficient
  });
  
  return coefficient;
}

// 计算MRS分级（根据意识状态和功能评分）
function calculateMRSLevel(consciousness, functionScores) {
  let mrsLevel = '2级';
  
  // 计算平均功能评分
  let totalScore = 0;
  let itemCount = 0;
  
  Object.values(functionScores).forEach(score => {
    if (score !== undefined) {
      totalScore += score;
      itemCount++;
    }
  });
  
  const avgScore = itemCount > 0 ? totalScore / itemCount : 2;
  
  // 根据意识状态和平均评分确定MRS分级
  switch(consciousness) {
    case '清醒':
      if (avgScore <= 1.1) mrsLevel = '1级';
      else if (avgScore <= 1.3) mrsLevel = '2级';
      else if (avgScore <= 1.5) mrsLevel = '3级（轻）';
      else if (avgScore <= 1.7) mrsLevel = '3级（重）';
      else if (avgScore <= 1.9) mrsLevel = '4级（轻）';
      else if (avgScore <= 2.0) mrsLevel = '4级（重）';
      else mrsLevel = '5级';
      break;
      
    case '模糊':
      if (avgScore <= 1.2) mrsLevel = '2级';
      else if (avgScore <= 1.4) mrsLevel = '3级（轻）';
      else if (avgScore <= 1.6) mrsLevel = '3级（重）';
      else if (avgScore <= 1.8) mrsLevel = '4级（轻）';
      else if (avgScore <= 2.0) mrsLevel = '4级（重）';
      else mrsLevel = '5级';
      break;
      
    case '微意识':
      if (avgScore <= 1.3) mrsLevel = '3级（轻）';
      else if (avgScore <= 1.5) mrsLevel = '3级（重）';
      else if (avgScore <= 1.7) mrsLevel = '4级（轻）';
      else if (avgScore <= 1.9) mrsLevel = '4级（重）';
      else if (avgScore <= 2.0) mrsLevel = '5级';
      else mrsLevel = '5级+（最小意识）';
      break;
      
    case '昏迷/植物状态':
      mrsLevel = '6级（植物状态）';
      break;
      
    default:
      mrsLevel = '2级';
  }
  
  console.log('MRS分级计算:', {
    consciousness,
    avgScore,
    mrsLevel
  });
  
  return mrsLevel;
}

// 获取基础价格
function getBasePrice(mrsLevel) {
  const basePriceMap = {
    '1级': 39800,      // 轻度残疾
    '2级': 59800,      // 中度残疾
    '3级（轻）': 89800, // 中重度残疾（轻）
    '3级（重）': 99800, // 中重度残疾（重）
    '4级（轻）': 129800, // 重度残疾（轻）
    '4级（重）': 149800, // 重度残疾（重）
    '5级': 169800,     // 极重度残疾
    '5级+（最小意识）': 189800, // 极重度残疾+最小意识
    '6级（植物状态）': 209800  // 植物状态
  };
  return basePriceMap[mrsLevel] || 59800;
}

// 完整的价格计算函数
function calculateCompletePrice(assessmentData) {
  const { consciousness, functionScores, patientInfo } = assessmentData;
  
  console.log('开始价格计算:', { consciousness, functionScores, patientInfo });
  
  // 1. 计算MRS分级
  const mrsLevel = calculateMRSLevel(consciousness, functionScores);
  
  // 2. 获取基础价格
  const basePrice = getBasePrice(mrsLevel);
  
  // 3. 计算功能状态维度系数（FDC）- 使用新的配置！
  const fdcCoefficient = calculateFDCCoefficient(functionScores, consciousness);
  
  // 4. 计算神经损伤维度系数
  const neuralDamageCoefficient = calculateNeuralDamageCoefficient(
    patientInfo?.strokeType,
    patientInfo?.lesionLocation,
    patientInfo?.paralysisSide
  );
  
  // 5. 计算身体基础维度系数
  const physicalBaseCoefficient = calculatePhysicalBaseCoefficient(consciousness);
  
  // 6. 计算病龄维度系数
  const illnessDurationCoefficient = calculateIllnessDurationCoefficient(
    patientInfo?.illnessDuration || 3
  );
  
  // 7. 计算年龄支持维度系数
  const ageSupportCoefficient = calculateAgeSupportCoefficient(
    patientInfo?.age || 65,
    patientInfo?.familySupport || '良好'
  );
  
  // 8. 计算核心障碍系数
  const cdcCoefficient = calculateCDCCoefficient(functionScores, consciousness);
  
  // 9. 计算总难度系数（TDC）
  const tdcCoefficient = (
    neuralDamageCoefficient * 0.15 +
    physicalBaseCoefficient * 0.25 +
    fdcCoefficient * 0.4 +
    illnessDurationCoefficient * 0.1 +
    ageSupportCoefficient * 0.1
  );
  
  // 10. 计算最终价格
  const finalPrice = Math.round(basePrice * tdcCoefficient * cdcCoefficient);
  
  const result = {
    mrsLevel,
    basePrice,
    finalPrice,
    coefficients: {
      neuralDamage: neuralDamageCoefficient,
      physicalBase: physicalBaseCoefficient,
      functionState: fdcCoefficient,
      illnessDuration: illnessDurationCoefficient,
      ageSupport: ageSupportCoefficient,
      totalDifficulty: tdcCoefficient,
      coreDisability: cdcCoefficient
    }
  };
  
  console.log('价格计算结果:', result);
  
  return result;
}

// 导出所有函数
module.exports = {
  calculateFDCCoefficient,
  calculateNeuralDamageCoefficient,
  calculatePhysicalBaseCoefficient,
  calculateIllnessDurationCoefficient,
  calculateAgeSupportCoefficient,
  calculateCDCCoefficient,
  calculateMRSLevel,
  getBasePrice,
  calculateCompletePrice
};