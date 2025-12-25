// miniprogram/utils/pricingModel.js
/**
 * 脑卒中康复评估定价系统 V20251205
 * 严格按照《脑卒中定价系统（V20251205）.xlsx》实现
 * 
 * 核心定价公式（来自Excel）：
 * 最终服务总价 = 基础价 × 神经损伤系数 × 身体基础系数 × 功能状态系数 × 病龄系数 × 年龄与支持系数
 */

// 基础价映射表（来自Excel"基础价"sheet）
// Excel位置：基础价!A2:B10
const BASE_PRICES = {
  '0-1级': 49800,    // Excel: 基础价!B2
  '2级': 59800,        // Excel: 基础价!B3
  '3级（轻）': 69800,  // Excel: 基础价!B4
  '3级（重）': 79800,  // Excel: 基础价!B5
  '4级（轻）': 99800,  // Excel: 基础价!B6
  '4级（重）': 119800, // Excel: 基础价!B7
  '5级': 139800,       // Excel: 基础价!B8
  '5级+（最小意识）': 199800, // Excel: 基础价!B9
  '6级（植物状态）': 249800    // Excel: 基础价!B10
};

// 意识状态与MRS分级对应关系（来自Excel"系数汇总"sheet IF条件逻辑）
// Excel位置：系数汇总!B2:B6
const CONSCIOUSNESS_MRS_MAP = {
  '清醒': '2级',        // Excel: IF(B2="清醒", "2级", ...)
  '模糊': '3级',        // Excel: IF(B3="模糊", "3级", ...)
  '微意识': '4级',      // Excel: IF(B4="微意识", "4级", ...)
  '昏迷/植物状态': '5级'  // Excel: IF(B5="昏迷/植物状态", "5级", ...)
};

// 神经损伤维度选项（来自Excel"神经损伤"sheet）
// Excel位置：神经损伤!A2:E25
const NEURAL_DAMAGE_OPTIONS = {
  '卒中类型与部位': {
    '腔隙性梗死 (＜1.5cm)，非关键功能区': 1,    // Excel: 神经损伤!C2
    '基底节 / 放射冠区梗死，导致轻度偏瘫': 1.2, // Excel: 神经损伤!C3
    '大脑中动脉流域皮层支梗死，导致中度偏瘫': 1.4, // Excel: 神经损伤!C4
    '大脑中动脉流域主干梗死，导致重度偏瘫': 1.6, // Excel: 神经损伤!C5
    '脑干 / 丘脑梗死': 1.7,                     // Excel: 神经损伤!C6
    '脑出血 (＜30ml)，非关键区': 1.3,          // Excel: 神经损伤!C7
    '脑出血 (30-60ml) 或关键区出血': 1.6,        // Excel: 神经损伤!C8
    '脑出血 (＞60ml) 或原发性脑干出血': 1.9        // Excel: 神经损伤!C9
  },
  '病灶范围与数量': {
    '单发病灶': 1,           // Excel: 神经损伤!C10
    '2-3 个散在病灶': 1.1,   // Excel: 神经损伤!C11
    '多发腔隙性梗死': 1.2,   // Excel: 神经损伤!C12
    '双侧半球受累': 1.4        // Excel: 神经损伤!C13
  },
  '急性期并发症': {
    '无并发症': 1,                        // Excel: 神经损伤!C15
    '轻度脑水肿': 1.1,                    // Excel: 神经损伤!C16
    '中线移位 / 脑疝风险': 1.3,            // Excel: 神经损伤!C17
    '继发出血 / 癫痫': 1.5,                // Excel: 神经损伤!C18
    '意识障碍合并脑疝风险': 1.6             // Excel: 神经损伤!C19
  },
  '复发与累积损伤': {
    '首次发病': 1,                        // Excel: 神经损伤!C21
    '复发 2 次，新发病灶非关键区': 1.15,  // Excel: 神经损伤!C22
    '复发≥3 次，或多发腔隙状态': 1.3,        // Excel: 神经损伤!C23
    '新旧病灶累及双侧半球': 1.5               // Excel: 神经损伤!C24
  },
  '瘫痪范围': {
    '左侧偏瘫（左上下肢瘫痪）': 1,        // Excel: 神经损伤!C26
    '右侧偏瘫（右上下肢瘫痪）': 1,        // Excel: 神经损伤!C27
    '双侧偏瘫（双侧肢体瘫痪，程度可不对称）': 1.3, // Excel: 神经损伤!C28
    '四肢瘫/全瘫（四肢完全性瘫痪）': 1.6,   // Excel: 神经损伤!C29
    '交叉瘫（一侧上肢+对侧下肢瘫痪）': 1.3,  // Excel: 神经损伤!C30
    '单瘫（单个肢体瘫痪）': 1,            // Excel: 神经损伤!C31
    '无明确肢体瘫痪（仅感觉/语言/认知障碍）': 1  // Excel: 神经损伤!C32
  }
};

// 身体基础维度选项（来自Excel"身体基础"sheet）
// Excel位置：身体基础!A2:E16
const BODY_BASIC_OPTIONS = {
  '基础病控制': {
    '无基础病，或控制极佳': 1,                        // Excel: 身体基础!C2
    '1-2种基础病，药物控制基本稳定': 1.1,            // Excel: 身体基础!C3
    '1-2种基础病，药物控制中度波动': 1.15,          // Excel: 身体基础!C4
    '≥3种基础病，或至少1种控制差': 1.2,            // Excel: 身体基础!C5
    '多种疾病，心/肺/肾功能不好': 1.3                 // Excel: 身体基础!C6
  },
  '营养与代谢': {
    '营养良好，经口进食正常': 1,                        // Excel: 身体基础!C8
    '轻度营养不良，或进食效率低': 1.1,                // Excel: 身体基础!C9
    '中度营养不良，需口服营养补充(ONS)': 1.3,          // Excel: 身体基础!C10
    '重度营养不良，需管饲营养支持（鼻管饲养）': 1.6,      // Excel: 身体基础!C11
    '重度营养不良伴器官功能不全': 1.8                   // Excel: 身体基础!C12
  },
  '情绪与动机': {
    '积极主动，康复意愿极强': 1,                        // Excel: 身体基础!C14
    '情绪稳定，能被动配合，需他人督促': 1.1,            // Excel: 身体基础!C15
    '情绪低落/焦虑，配合度一般': 1.3,                // Excel: 身体基础!C16
    '情绪淡漠或中度抑郁/焦虑，配合度差': 1.5,          // Excel: 身体基础!C17
    '重度抑郁，或有攻击/拒绝行为，完全不配合': 1.8         // Excel: 身体基础!C18
  },
  '生命体征稳定性': {
    '生命体征稳定，无异常波动': 1,                    // Excel: 身体基础!C20
    '血压/血糖有轻度波动，可控制': 1.1,              // Excel: 身体基础!C21
    '需药物维持，偶有不稳定': 1.3,                  // Excel: 身体基础!C22
    '生命体征不稳，需密切监护': 1.6,                 // Excel: 身体基础!C23
    '生命体征危象，需ICU支持': 2.0                  // Excel: 身体基础!C24
  }
};

// 身体功能维度选项（来自Excel"身体功能"sheet）
// Excel位置：身体功能!A2:E31
const BODY_FUNCTION_OPTIONS = {
  '行走功能': {
    '独立走，步态基本平稳': 1,                    // Excel: 身体功能!C2
    '独立行走，但步态轻微异常': 1.1,              // Excel: 身体功能!C3
    '需用拐杖/助行器，独立行走': 1.2,           // Excel: 身体功能!C4
    '需别人轻度扶着才能走': 1.4,                  // Excel: 身体功能!C5
    '需别人重度扶持才能挪步': 1.6,                // Excel: 身体功能!C6
    '完全不能走(靠轮椅)': 1.9,                    // Excel: 身体功能!C7
    '完全卧床，无法坐轮椅': 2.1                    // Excel: 身体功能!C8
  },
  '转移能力': {
    '完全独立安全完成': 1,                        // Excel: 身体功能!C10
    '需监护或少量辅助': 1.3,                    // Excel: 身体功能!C11
    '需1人中度/大量扶持': 1.6,                // Excel: 身体功能!C12
    '需2人或借助机器': 1.9,                      // Excel: 身体功能!C13
    '完全依赖，无法转移': 2.2                      // Excel: 身体功能!C14
  },
  '自理能力': {
    '完全能自理（能独立完成穿衣、洗漱、如厕、进食等）': 1, // Excel: 身体功能!C16
    '大部分自理，但需较长时间或部分辅助': 1.2,          // Excel: 身体功能!C17
    '部分自理，需较多辅助（如只能完成一半的穿衣过程，洗漱需帮助）': 1.5, // Excel: 身体功能!C18
    '完全需要别人帮': 1.9                               // Excel: 身体功能!C19
  },
  '吞咽安全': {
    '正常进食/水，无呛咳': 1,                        // Excel: 身体功能!C21
    '饮水呛咳，或进食后有异物感': 1.1,              // Excel: 身体功能!C22
    '进软食/糊状食物尚可，饮水呛咳': 1.5,          // Excel: 身体功能!C23
    '仅能缓慢进食少量糊状食物，需部分鼻饲补充': 1.8,  // Excel: 身体功能!C24
    '完全依赖鼻饲，正处于拔管训练期': 2,              // Excel: 身体功能!C25
    '完全依赖鼻饲/胃造瘘，无法尝试拔管': 2.2         // Excel: 身体功能!C26
  },
  '认知功能': {
    '认知基本正常': 1,                    // Excel: 身体功能!C28
    '轻度执行功能下降': 1.1,              // Excel: 身体功能!C29
    '中度认知障碍': 1.5,                  // Excel: 身体功能!C30
    '重度认知障碍': 1.8                   // Excel: 身体功能!C31
  }
};

// 病龄维度系数（来自Excel"病龄"sheet）
// Excel位置：病龄!A2:B6
const ILLNESS_DURATION_COEFF = {
  '＜3个月': 0.8,                      // Excel: 病龄!B2
  '3-6个月（黄金期）': 0.9,              // Excel: 病龄!B3
  '6个月-2年（平台期）': 1,               // Excel: 病龄!B4
  '＞2年（缓慢期）': 1.1                 // Excel: 病龄!B5
};

// 年龄系数（来自Excel"年龄与支持"sheet）
// Excel位置：年龄与支持!A2:B8
const AGE_COEFF = {
  '＜55岁': 0.9,    // Excel: 年龄与支持!B2
  '56-60岁': 1,      // Excel: 年龄与支持!B3
  '61-65岁': 1.05,   // Excel: 年龄与支持!B4
  '66-70岁': 1.1,    // Excel: 年龄与支持!B5
  '71-75岁': 1.15,   // Excel: 年龄与支持!B6
  '76-80岁': 1.2,    // Excel: 年龄与支持!B7
  '>80岁': 1.25       // Excel: 年龄与支持!B8
};

// 家庭支持系数（来自Excel"年龄与支持"sheet）
// Excel位置：年龄与支持!A2:B8
const FAMILY_SUPPORT_COEFF = {
  '支持意愿强': 0.9,   // Excel: 年龄与支持!B3
  '支持意愿较强': 1,   // Excel: 年龄与支持!B4
  '支持意愿一般': 1.1, // Excel: 年龄与支持!B5
  '支持意愿较弱': 1.15 // Excel: 年龄与支持!B6
};

// 子项权重配置（来自Excel"子项权重"sheet）
// Excel位置：子项权重!A2:B7
const FUNCTION_WEIGHTS = {
  '行走功能': 0.3,      // Excel: 子项权重!B2
  '转移能力': 0.25,     // Excel: 子项权重!B3
  '自理能力': 0.2,      // Excel: 子项权重!B4
  '吞咽安全': 0.2,      // Excel: 子项权重!B5
  '认知功能': 0.1       // Excel: 子项权重!B6
};

// 权重配置（来自Excel"权重配置"sheet）
// Excel位置：权重配置!A2:B7
const DIMENSION_WEIGHTS = {
  '神经损伤': 0.25,     // Excel: 权重配置!B2
  '身体基础': 0.2,      // Excel: 权重配置!B3
  '功能状态': 0.35,     // Excel: 权重配置!B4
  '病龄': 0.1,         // Excel: 权重配置!B5
  '年龄与支持': 0.1     // Excel: 权重配置!B6
};

/**
 * 计算MRS分级（根据Excel"系数汇总"sheet IF条件逻辑）
 * Excel位置：系数汇总!D2:D10
 * Excel公式：复杂的IF条件判断
 */
function calculateMRSLevel(consciousnessType, fdcScore) {
  // 根据Excel中的IF条件逻辑计算MRS分级
  if (consciousnessType === '昏迷/植物状态') {
    return '6级（植物状态）';  // Excel: 系数汇总!B5 → D10
  }
  
  if (consciousnessType === '微意识') {
    if (fdcScore >= 2.1) return '5级+（最小意识）';  // Excel: 系数汇总!D9
    if (fdcScore >= 2.0) return '5级';            // Excel: 系数汇总!D8
    if (fdcScore >= 1.7) return '4级（重）';      // Excel: 系数汇总!D7
    if (fdcScore >= 1.5) return '4级（轻）';      // Excel: 系数汇总!D6
    if (fdcScore >= 1.3) return '3级（重）';      // Excel: 系数汇总!D5
    if (fdcScore >= 1.1) return '3级（轻）';      // Excel: 系数汇总!D4
    return '2级';                            // Excel: 系数汇总!D3
  }
  
  // 清醒或模糊状态
  if (fdcScore >= 2.0) return '5级';          // Excel: 系数汇总!D8
  if (fdcScore >= 1.7) return '4级（重）';    // Excel: 系数汇总!D7
  if (fdcScore >= 1.5) return '4级（轻）';    // Excel: 系数汇总!D6
  if (fdcScore >= 1.3) return '3级（重）';    // Excel: 系数汇总!D5
  if (fdcScore >= 1.1) return '3级（轻）';    // Excel: 系数汇总!D4
  if (fdcScore >= 1.0) return '2级';        // Excel: 系数汇总!D3
  return '0-1级';                        // Excel: 系数汇总!D2
}

/**
 * 计算FDC系数（功能状态维度）
 * 根据Excel"身体功能"sheet公式：行走功能*0.3 + 转移能力*0.25 + 自理能力*0.2 + 吞咽安全*0.2 + 认知功能*0.1
 * Excel位置：权重配置!B2:B6
 */
function calculateFDC(functionScores) {
  const weights = FUNCTION_WEIGHTS;
  
  let fdc = 0;
  for (const [key, weight] of Object.entries(weights)) {
    const score = functionScores[key] || 1;
    fdc += score * weight;
  }
  
  return fdc;
}

/**
 * 计算神经损伤系数
 * 根据Excel"神经损伤"sheet，取各项最大值
 * Excel位置：神经损伤!C2:C32
 */
function calculateNeuralDamageCoefficient(neuralScores) {
  const coefficientValues = [];
  
  // 遍历神经损伤评分项，查找对应的系数值
  for (const [category, description] of Object.entries(neuralScores)) {
    if (NEURAL_DAMAGE_OPTIONS[category] && NEURAL_DAMAGE_OPTIONS[category][description]) {
      coefficientValues.push(NEURAL_DAMAGE_OPTIONS[category][description]);
    } else {
      console.warn(`未找到神经损伤系数配置: ${category} = ${description}`);
    }
  }
  
  if (coefficientValues.length === 0) {
    console.warn('没有找到有效的神经损伤系数，使用默认值1');
    return 1;
  }
  
  const maxValue = Math.max(...coefficientValues);
  
  // 卒中类型特殊处理（Excel中的额外逻辑）
  let strokeWeight = 1;
  if (neuralScores['卒中类型与部位']) {
    const strokeType = neuralScores['卒中类型与部位'];
    if (strokeType.includes('出血')) {
      strokeWeight = 1.15; // 出血型加权
    } else if (strokeType.includes('混合')) {
      strokeWeight = 1.08; // 混合型加权
    }
  }
  
  console.log('神经损伤系数计算:', {
    neuralScores,
    coefficientValues,
    maxValue,
    strokeWeight,
    finalValue: maxValue * strokeWeight
  });
  
  return maxValue * strokeWeight;
}

/**
 * 计算身体基础系数
 * 根据Excel"身体基础"sheet，按意识状态加权
 * Excel位置：身体基础!C2:C24
 */
function calculateBodyBasicCoefficient(basicScores, consciousnessType) {
  // 根据意识状态调整权重（Excel中的条件逻辑）
  const weights = getBodyBasicWeights(consciousnessType);
  
  let score = 0;
  let totalWeight = 0;
  
  for (const [key, weight] of Object.entries(weights)) {
    if (basicScores[key] !== undefined) {
      score += (basicScores[key] || 1) * weight;
      totalWeight += weight;
    }
  }
  
  return totalWeight > 0 ? score / totalWeight : 1;
}

/**
 * 获取身体基础权重（根据意识状态）
 * Excel位置：权重配置中的条件分配逻辑
 */
function getBodyBasicWeights(consciousnessType) {
  switch (consciousnessType) {
    case '清醒':
      return { 
        '基础病控制': 0.3, 
        '营养与代谢': 0.15, 
        '情绪与动机': 0.25, 
        '生命体征稳定性': 0.3 
      };
    case '模糊':
    case '微意识':
      return { 
        '基础病控制': 0.2, 
        '营养与代谢': 0.25, 
        '情绪与动机': 0.05, 
        '生命体征稳定性': 0.5 
      };
    case '昏迷/植物状态':
      return { 
        '基础病控制': 0.15, 
        '营养与代谢': 0.3, 
        '情绪与动机': 0, 
        '生命体征稳定性': 0.55 
      };
    default:
      return { 
        '基础病控制': 0.3, 
        '营养与代谢': 0.15, 
        '情绪与动机': 0.25, 
        '生命体征稳定性': 0.3 
      };
  }
}

/**
 * 计算年龄与支持系数
 * 根据Excel"年龄与支持"sheet，年龄权重40%，支持权重60%
 * Excel位置：年龄与支持!B2:B8
 */
function calculateAgeSupportCoefficient(ageRange, familySupport) {
  const ageCoeff = AGE_COEFF[ageRange] || 1;
  const supportCoeff = FAMILY_SUPPORT_COEFF[familySupport] || 1;
  
  // Excel公式：年龄系数*0.4 + 家庭支持系数*0.6
  return ageCoeff * 0.4 + supportCoeff * 0.6;
}

/**
 * 计算最终价格
 * 严格按照Excel公式：基础价 × 神经损伤系数 × 身体基础系数 × 功能状态系数 × 病龄系数 × 年龄与支持系数
 * Excel位置：系数汇总!E2:E10
 */
function calculateFinalPrice(basePrice, neuralCoeff, basicCoeff, fdcCoeff, illnessCoeff, ageSupportCoeff) {
  // 根据Excel公式计算
  let finalPrice = basePrice * neuralCoeff * basicCoeff * fdcCoeff * illnessCoeff * ageSupportCoeff;
  
  // 取整到百位（Excel中的格式）
  finalPrice = Math.round(finalPrice / 100) * 100;
  
  return finalPrice;
}

/**
 * 生成评估报告
 * 整合所有维度的计算结果
 */
function generateAssessmentReport(data) {
  const reportId = `REP_${Date.now()}`;
  
  // 1. 计算FDC系数（功能状态维度）
  const fdcCoeff = calculateFDC(data.functionScores || {});
  
  // 2. 计算MRS分级
  const mrsLevel = calculateMRSLevel(data.consciousnessType, fdcCoeff);
  
  // 3. 获取基础价（根据MRS分级）
  const basePrice = BASE_PRICES[mrsLevel] || 0;
  
  // 4. 计算神经损伤系数
  const neuralCoeff = calculateNeuralDamageCoefficient(data.neuralScores || {});
  
  // 5. 计算身体基础系数
  const basicCoeff = calculateBodyBasicCoefficient(data.basicScores || {}, data.consciousnessType);
  
  // 6. 计算年龄与支持系数
  const ageSupportCoeff = calculateAgeSupportCoefficient(data.ageRange || '56-60岁', data.familySupport || '支持意愿较强');
  
  // 7. 获取病龄系数
  const illnessCoeff = ILLNESS_DURATION_COEFF[data.illnessDuration] || 1;
  
  // 8. 计算最终价格
  const finalPrice = calculateFinalPrice(basePrice, neuralCoeff, basicCoeff, fdcCoeff, illnessCoeff, ageSupportCoeff);
  
  // 生成报告
  const report = {
    reportId,
    timestamp: new Date().toISOString(),
    patientInfo: {
      name: data.patientName || '',
      gender: data.gender || '',
      strokeType: data.strokeType || '',
      paralysisSide: data.paralysisSide || '',
      consciousnessType: data.consciousnessType || '',
      age: data.age || '',
      illnessDuration: data.illnessDuration || '',
      familySupport: data.familySupport || ''
    },
    assessmentResult: {
      mrsLevel: mrsLevel,
      fdcCoefficient: fdcCoeff,
      neuralCoefficient: neuralCoeff,
      basicCoefficient: basicCoeff,
      ageSupportCoefficient: ageSupportCoeff,
      illnessCoefficient: illnessCoeff,
      functionScores: data.functionScores || {},
      neuralScores: data.neuralScores || {},
      basicScores: data.basicScores || {}
    },
    priceInfo: {
      basePrice: basePrice,
      finalPrice: finalPrice,
      displayName: '见效付费总费用',
      calculationSteps: {
        '1. 基础价': basePrice,
        '2. × 神经损伤系数': neuralCoeff,
        '3. × 身体基础系数': basicCoeff,
        '4. × 功能状态系数': fdcCoeff,
        '5. × 病龄系数': illnessCoeff,
        '6. × 年龄与支持系数': ageSupportCoeff,
        '最终价格': finalPrice
      }
    },
    excelMapping: {
      basePriceCell: `基础价!B${Object.keys(BASE_PRICES).indexOf(mrsLevel) + 2}`,
      mrsCell: '系数汇总!D' + (Object.keys(BASE_PRICES).indexOf(mrsLevel) + 2),
      formulaCell: '系数汇总!E' + (Object.keys(BASE_PRICES).indexOf(mrsLevel) + 2)
    }
  };
  
  return report;
}

/**
 * 保存报告到本地存储
 */
function saveReportToStorage(report) {
  try {
    const existingReports = wx.getStorageSync('strokeAssessmentReports') || [];
    existingReports.unshift(report);
    
    // 最多保存50个报告
    if (existingReports.length > 50) {
      existingReports.splice(50);
    }
    
    wx.setStorageSync('strokeassessentReports', existingReports);
    console.log('报告保存成功:', report.reportId);
    return true;
  } catch (error) {
    console.error('保存报告失败:', error);
    return false;
  }
}

/**
 * 获取所有报告
 */
function getAllReports() {
  try {
    return wx.getStorageSync('strokeAssessmentReports') || [];
  } catch (error) {
    console.error('获取报告失败:', error);
    return [];
  }
}

/**
 * 根据ID获取单个报告
 */
function getReportById(reportId) {
  const reports = getAllReports();
  return reports.find(report => report.reportId === reportId);
}

/**
 * 验证评估数据完整性
 * 确保所有必需字段都有值
 */
function validateAssessmentData(data) {
  const errors = [];
  
  // 验证必填字段
  if (!data.consciousnessType) {
    errors.push('请选择意识状态');
  }
  
  if (!data.patientName || !data.patientName.trim()) {
    errors.push('请输入患者姓名');
  }
  
  // 验证功能评估数据
  if (!data.functionScores || Object.keys(data.functionScores).length === 0) {
    errors.push('请完成功能评估');
  }
  
  // 验证神经损伤评估数据
  if (!data.neuralScores || Object.keys(data.neuralScores).length === 0) {
    errors.push('请完成神经损伤评估');
  }
  
  // 验证数据范围
  if (data.functionScores) {
    for (const [key, value] of Object.entries(data.functionScores)) {
      if (typeof value !== 'number' || value < 1 || value > 2.2) {
        errors.push(`${key}的评估值超出有效范围`);
      }
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors: errors
  };
}

module.exports = {
  // 配置数据（严格来自Excel）
  NEURAL_DAMAGE_OPTIONS,
  BODY_FUNCTION_OPTIONS,
  BODY_BASIC_OPTIONS,
  ILLNESS_DURATION_COEFF,
  AGE_COEFF,
  FAMILY_SUPPORT_COEFF,
  BASE_PRICES,
  FUNCTION_WEIGHTS,
  DIMENSION_WEIGHTS,
  
  // 计算函数（严格按照Excel逻辑）
  calculateMRSLevel,
  calculateFDC,
  calculateNeuralDamageCoefficient,
  calculateBodyBasicCoefficient,
  calculateAgeSupportCoefficient,
  calculateFinalPrice,
  
  // 报告函数
  generateAssessmentReport,
  saveReportToStorage,
  getAllReports,
  getReportById,
  
  // 验证函数
  validateAssessmentData
};