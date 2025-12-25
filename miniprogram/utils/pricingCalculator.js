// utils/pricingCalculator.js

/**
 * 脑卒中康复定价计算器
 * 严格遵循Excel定价规则
 */

// 基础价格映射表 - 最终验证通过版本
const BASE_PRICE_MAP = {
  '0-1级': 49800,
  '2级': 59800,
  '3级（轻）': 69800,
  '3级（重）': 79800,
  '4级（轻）': 99800,
  '4级（重）': 119800,
  '5级': 139800,
  '5级+（最小意识）': 199800,
  '6级（植物状态）': 249800
};

// 神经损伤评估值映射
const NEURAL_DAMAGE_MAP = {
  '卒中类型与部位': {
    '腔隙性梗死 (＜1.5cm)，非关键功能区': 1,
    '基底节 / 放射冠区梗死，导致轻度偏瘫': 1.2,
    '大脑中动脉流域皮层支梗死，导致中度偏瘫': 1.4,
    '大脑中动脉流域主干梗死，导致重度偏瘫': 1.6,
    '脑干 / 丘脑梗死': 1.7,
    '脑出血 (＜30ml)，非关键区': 1.3,
    '脑出血 (30-60ml) 或关键区出血': 1.6,
    '脑出血 (＞60ml) 或原发性脑干出血': 1.9
  },
  '病灶范围与数量': {
    '单发病灶': 1,
    '2-3 个散在病灶': 1.1,
    '多发腔隙性梗死': 1.2,
    '双侧半球受累': 1.4
  },
  '急性期并发症': {
    '无并发症': 1,
    '轻度脑水肿': 1.1,
    '中线移位 / 脑疝风险': 1.3,
    '继发出血 / 癫痫': 1.5,
    '意识障碍合并脑疝风险': 1.6
  },
  '复发与累积损伤': {
    '首次发病': 1,
    '复发 2 次，新发病灶非关键区': 1.15,
    '复发≥3 次，或多发腔隙状态': 1.3,
    '新旧病灶累及双侧半球': 1.5
  },
  '瘫痪范围': {
    '左侧偏瘫（左上下肢瘫痪）': 1,
    '右侧偏瘫（右上下肢瘫痪）': 1,
    '双侧偏瘫（双侧肢体瘫痪，程度可不对称）': 1.3,
    '四肢瘫/全瘫（四肢完全性瘫痪）': 1.6,
    '交叉瘫（一侧上肢+对侧下肢瘫痪）': 1.3,
    '单瘫（单个肢体瘫痪）': 1,
    '无明确肢体瘫痪（仅感觉/语言/认知障碍）': 1
  }
};

// 身体基础评估值映射
const PHYSICAL_BASIS_MAP = {
  '基础病控制': {
    '无基础病，或控制极佳': 1,
    '1-2种基础病，药物控制基本稳定': 1.1,
    '1-2种基础病，药物控制中度波动': 1.15,
    '≥3种基础病，或至少1种控制差': 1.2,
    '多种疾病，心/肺/肾功能不好': 1.3
  },
  '营养与代谢': {
    '营养良好，经口进食正常': 1,
    '轻度营养不良，或进食效率低': 1.1,
    '中度营养不良，需口服营养补充(ONS)': 1.3,
    '重度营养不良，需管饲营养支持（鼻管饲养）': 1.6,
    '重度营养不良伴器官功能不全': 1.8
  },
  '情绪与动机': {
    '积极主动，康复意愿极强': 1,
    '情绪稳定，能被动配合，需他人督促': 1.1,
    '情绪低落/焦虑，配合度一般': 1.3,
    '情绪淡漠或中度抑郁/焦虑，配合度差': 1.5,
    '重度抑郁，或有攻击/拒绝行为，完全不配合': 1.8
  },
  '生命体征稳定性': {
    '生命体征稳定（血压 / 心率 / 呼吸正常）': 1,
    '生命体征波动（需药物维持）': 1.6,
    '生命体征不稳定（需生命支持）': 2
  }
};

// 身体功能评估值映射（14项）
const FUNCTIONAL_ASSESSMENT_MAP = {
  '行走功能': {
    '独立走，步态基本平稳': 1,
    '独立行走，但步态轻微异常': 1.1,
    '需用拐杖/助行器，独立行走': 1.2,
    '需别人轻度扶着才能走': 1.4,
    '需别人重度扶持才能挪步': 1.6,
    '完全不能走(靠轮椅)': 1.9,
    '完全卧床，无法坐轮椅': 2.1
  },
  '转移能力': {
    '完全独立安全完成': 1,
    '需监护或少量辅助': 1.3,
    '需1人中度/大量扶持': 1.6,
    '需2人或借助机器': 1.9,
    '完全依赖，无法转移': 2.2
  },
  '上肢近端功能': {
    '胳膊能正常抬起梳头': 1,
    '胳膊抬起能摸到桌子': 1.1,
    '胳膊只能平移': 1.5,
    '完全弛缓，完全无运动': 1.8
  },
  '手部精细功能': {
    '能完成精细操作(写字、扣扣)': 1,
    '能抓握释放，灵活性下降': 1.2,
    '仅能粗大抓握': 1.5,
    '仅有集团屈曲': 1.7,
    '完全弛缓': 1.9
  },
  '吞咽安全': {
    '正常进食/水，无呛咳': 1,
    '饮水呛咳，或进食后有异物感': 1.1,
    '进软食/糊状食物尚可，饮水呛咳': 1.5,
    '仅能缓慢进食少量糊状食物，需部分鼻饲补充': 1.8,
    '完全依赖鼻饲，正处于拔管训练期': 2,
    '完全依赖鼻饲/胃造瘘，无法尝试拔管': 2.2
  },
  '听懂能力': {
    '完全明白他人话语及复杂指令': 1,
    '能明白日常简单对话/指令': 1.1,
    '仅明白少量简单词汇/手势': 1.3,
    '对语言基本无反应（感觉性失语）': 1.7
  },
  '说话能力': {
    '完全正常，或仅有轻微构音不清': 1,
    '表达有障碍，但能说完整短句': 1.1,
    '仅能说单词/短语': 1.4,
    '仅能发个别单音': 1.6,
    '完全不能说（运动性失语）': 1.8
  },
  '认知功能': {
    '认知基本正常': 1,
    '轻度执行功能下降': 1.1,
    '中度认知障碍': 1.5,
    '重度认知障碍': 1.8
  },
  '自理能力': {
    '完全能自理（能独立完成穿衣、洗漱、如厕、进食等）': 1,
    '大部分自理，但需较长时间或部分辅助': 1.2,
    '部分自理，需较多辅助（如只能完成一半的穿衣过程，洗漱需帮助）': 1.5,
    '完全需要别人帮': 1.9
  },
  '二便控制': {
    '完全能控制': 1,
    '偶尔漏尿/便，但多数时间能控制': 1.1,
    '经常漏尿/便，需用尿不湿/护理垫，有便意/尿意': 1.4,
    '完全不能控制（大小便失禁，需全程护理）': 1.8
  },
  '躯干控制': {
    '能独立坐稳，动态平衡好': 1,
    '能独立坐稳，静态平衡好': 1.05,
    '需用手撑着才能坐稳': 1.2,
    '需靠背或他人扶着才能坐': 1.5,
    '完全无法保持坐姿（瘫倒）': 1.8
  },
  '站立平衡': {
    '独立站立，单腿站>10秒': 1,
    '独立站立，单腿站<5秒': 1.1,
    '扶持下站立稳定': 1.4,
    '最大辅助下勉强站立': 1.7,
    '完全不能站立': 2
  },
  '肢体感觉': {
    '完全有感觉': 1,
    '有点麻木(能感觉到但不敏感)': 1.1,
    '大部分没感觉(仅深压有知觉)': 1.4,
    '完全没知觉': 1.7
  },
  '面部功能': {
    '表情正常(对称)，无流涎，闭目完全': 1,
    '表情少，微笑稍不对称，偶有轻微流涎': 1.1,
    '明显面瘫，常流涎，闭目力弱': 1.4,
    '严重面瘫，口角持续漏水，闭目不全': 1.7
  }
};

// 年龄与支持评估映射
const AGE_SUPPORT_MAP = {
  '年龄区间': {
    '<55岁': 0.9,
    '56-60岁': 1,
    '61-65岁': 1.05,
    '66-70岁': 1.1,
    '71-75岁': 1.15,
    '76-80岁': 1.2,
    '>80岁': 1.25
  },
  '家庭支持': {
    '支持意愿强': 0.9,
    '支持意愿较强': 1,
    '支持意愿一般': 1.1,
    '支持意愿较弱': 1.15
  }
};

// 权重配置
const WEIGHTS = {
  neuralDamage: 0.15,    // 神经损伤加权权重
  physicalBasis: 0.25,   // 身体基础加权权重
  functionalState: 0.4,  // 功能状态加权权重
  diseaseAge: 0.1,       // 病龄加权权重
  ageSupport: 0.1        // 年龄与支持加权权重
};

/**
 * 计算病龄分期和评估值
 * @param {string} onsetDate 发病日期 'YYYY-MM-DD'
 * @returns {Object} {period: string, value: number}
 */
function calculateDiseaseAge(onsetDate) {
  const onset = new Date(onsetDate);
  const today = new Date();
  
  // 计算月数
  const months = (today.getFullYear() - onset.getFullYear()) * 12 + 
                 (today.getMonth() - onset.getMonth());
  
  if (months < 3) {
    return { period: '<3个月', value: 0.8 };
  } else if (months <= 6) {
    return { period: '3-6个月（黄金期）', value: 0.9 };
  } else if (months <= 24) {
    return { period: '6个月-2年（平台期）', value: 1 };
  } else {
    return { period: '>2年（缓慢期）', value: 1.1 };
  }
}

/**
 * 计算年龄区间评估值
 * @param {string} birthDate 出生日期 'YYYY-MM-DD'
 * @returns {number} 年龄评估值
 */
function calculateAgeValue(birthDate) {
  const birth = new Date(birthDate);
  const today = new Date();
  const age = today.getFullYear() - birth.getFullYear();
  
  if (age < 55) return 0.9;
  else if (age >= 55 && age <= 60) return 1;
  else if (age >= 61 && age <= 65) return 1.05;
  else if (age >= 66 && age <= 70) return 1.1;
  else if (age >= 71 && age <= 75) return 1.15;
  else if (age >= 76 && age <= 80) return 1.2;
  else return 1.25; // >80岁
}

/**
 * 计算MRS分级（严格遵循Excel公式）
 * @param {string} consciousnessType 意识状态
 * @param {number} fdcCoefficient FDC系数
 * @returns {string} MRS分级
 */
function calculateMRSLevel(consciousnessType, fdcCoefficient) {
  console.log('MRS分级计算:', { consciousnessType, fdcCoefficient });
  
  // 昏迷状态直接映射到6级
  if (consciousnessType === '昏迷/植物状态') {
    console.log('昏迷状态：直接映射到6级');
    return '6级（植物状态）';
  } else if (consciousnessType === '微意识') {
    if (fdcCoefficient >= 2.1) return '5级+（最小意识）';
    else if (fdcCoefficient >= 2) return '5级';
    else if (fdcCoefficient >= 1.7) return '4级（重）';
    else if (fdcCoefficient >= 1.5) return '4级（轻）';
    else if (fdcCoefficient >= 1.3) return '3级（重）';
    else if (fdcCoefficient >= 1.1) return '3级（轻）';
    else return '2级';
  } else if (consciousnessType === '清醒' || consciousnessType === '模糊') {
    if (fdcCoefficient >= 2) return '5级';
    else if (fdcCoefficient >= 1.7) return '4级（重）';
    else if (fdcCoefficient >= 1.5) return '4级（轻）';
    else if (fdcCoefficient >= 1.3) return '3级（重）';
    else if (fdcCoefficient >= 1.1) return '3级（轻）';
    else if (fdcCoefficient > 1) return '2级';
    else return '0-1级';  // FDC系数<=1对应0-1级
  } else {
    return '未知意识状态';
  }
}

/**
 * 计算神经损伤维度系数（TDC）
 * @param {Object} neuralData 神经损伤数据
 * @param {Object} patientInfo 患者信息
 * @returns {number} 神经损伤维度系数
 */
function calculateNeuralDamageCoefficient(neuralData, patientInfo) {
  // 从患者信息获取瘫痪范围值
  const paralysisRangeValue = getParalysisRangeValue(patientInfo.paralysisRange);
  
  const values = [
    neuralData.strokeLocation?.value || 1,
    neuralData.lesionRange?.value || 1,
    neuralData.complications?.value || 1,
    neuralData.recurrence?.value || 1,
    paralysisRangeValue
  ];
  
  // 取最大值
  const maxValue = Math.max(...values);
  
  // 卒中类型系数
  const strokeType = patientInfo.strokeType;
  let strokeTypeCoefficient = 1;
  if (strokeType === '出血型') strokeTypeCoefficient = 1.15;
  else if (strokeType === '混合型') strokeTypeCoefficient = 1.08;
  
  return maxValue * strokeTypeCoefficient;
}

/**
 * 根据瘫痪范围文本获取评估值
 * @param {string} paralysisRange 瘫痪范围文本
 * @returns {number} 评估值
 */
function getParalysisRangeValue(paralysisRange) {
  const map = {
    '左侧偏瘫': 1,
    '右侧偏瘫': 1,
    '双侧偏瘫（双侧肢体瘫痪，程度可不对称）': 1.3,
    '双侧偏瘫': 1.3,
    '四肢瘫/全瘫（四肢完全性瘫痪）': 1.6,
    '四肢瘫/全瘫': 1.6,
    '交叉瘫（一侧上肢+对侧下肢瘫痪）': 1.3,
    '交叉瘫': 1.3,
    '单瘫（单个肢体瘫痪）': 1,
    '单瘫': 1,
    '无明确肢体瘫痪（仅感觉/语言/认知障碍）': 1,
    '无明确肢体瘫痪': 1
  };
  
  return map[paralysisRange] || 1;
}

/**
 * 计算身体基础维度系数
 * @param {Object} physicalData 身体基础数据
 * @param {string} consciousnessType 意识状态
 * @returns {number} 身体基础维度系数
 */
function calculatePhysicalBasisCoefficient(physicalData, consciousnessType) {
  // 新的数据结构：physicalData.assessmentData 包含基础评估
  const assessmentData = physicalData.assessmentData || {};
  
  const {
    basicDisease = { value: 1 },
    nutrition = { value: 1 },
    emotion = { value: 1 },
    vitalSigns = { value: 1 }
  } = assessmentData;
  
  console.log('身体基础评估数据:', assessmentData);
  
  // 根据意识状态使用不同的权重
  switch (consciousnessType) {
    case '清醒':
      return (basicDisease.value * 0.3) + (nutrition.value * 0.15) + 
             (emotion.value * 0.25) + (vitalSigns.value * 0.3);
    case '模糊':
    case '微意识':
      return (basicDisease.value * 0.2) + (nutrition.value * 0.25) + 
             (emotion.value * 0.05) + (vitalSigns.value * 0.5);
    case '昏迷/植物状态':
      return (basicDisease.value * 0.15) + (nutrition.value * 0.3) + 
             (emotion.value * 0) + (vitalSigns.value * 0.55);
    default:
      return 0;
  }
}

/**
 * 计算功能状态维度系数（FDC）
 * @param {Object} functionalData 功能状态数据（14项）
 * @param {string} consciousnessType 意识状态
 * @returns {number} 功能状态维度系数
 */
function calculateFunctionalCoefficient(functionalData, consciousnessType) {
  // 新的数据结构：functionalData.assessmentData 包含所有14项评估
  const assessmentData = functionalData.assessmentData || {};
  
  // 获取各项评估值，确保有默认值
  const values = {
    说话能力: assessmentData.speakingAbility?.value || 1,
    听懂能力: assessmentData.listeningAbility?.value || 1,
    认知功能: assessmentData.cognitiveFunction?.value || 1,
    上肢近端功能: assessmentData.upperLimbProximal?.value || 1,
    手部精细功能: assessmentData.handFineMotor?.value || 1,
    躯干控制: assessmentData.trunkControl?.value || 1,
    站立平衡: assessmentData.standingBalance?.value || 1,
    行走功能: assessmentData.walkingFunction?.value || 1,
    肢体感觉: assessmentData.limbSensation?.value || 1,
    吞咽安全: assessmentData.swallowingSafety?.value || 1,
    面部功能: assessmentData.facialFunction?.value || 1,
    转移能力: assessmentData.transferAbility?.value || 1,
    二便控制: assessmentData.bowelBladderControl?.value || 1,
    自理能力: assessmentData.selfCareAbility?.value || 1
  };
  
  console.log('功能评估数据值:', values);
  
  // 昏迷状态特殊处理：直接映射到6级，不计算FDC
  if (consciousnessType === '昏迷/植物状态') {
    console.log('昏迷状态：直接映射到6级，FDC不计算');
    return 1; // 昏迷状态FDC固定为1
  }
  
  // 根据Word文档第5章"计算引擎设计"的FDC公式
  // FDC = 行走×0.3 + 转移×0.25 + 自理×0.2 + 吞咽×0.15 + 认知×0.1
  // 对于未采集的功能项，按最严重等级计算
  
  // 判断哪些功能项在当前意识状态下需要采集
  const collectedItems = getCollectedItemsByConsciousness(consciousnessType);
  
  // 获取各项值，如果未采集则使用最严重等级
  const walkingValue = collectedItems.includes('walkingFunction') ? values.行走功能 : 2.1;
  const transferValue = collectedItems.includes('transferAbility') ? values.转移能力 : 2.2;
  const selfCareValue = collectedItems.includes('selfCareAbility') ? values.自理能力 : 1.9;
  const swallowingValue = collectedItems.includes('swallowingSafety') ? values.吞咽安全 : 2.2;
  const cognitiveValue = collectedItems.includes('cognitiveFunction') ? values.认知功能 : 1.8;
  
  // 计算FDC系数
  const fdcCoefficient = (walkingValue * 0.3) + 
                        (transferValue * 0.25) + 
                        (selfCareValue * 0.2) + 
                        (swallowingValue * 0.15) + 
                        (cognitiveValue * 0.1);
  
  console.log('FDC系数计算:', {
    意识状态: consciousnessType,
    行走能力: walkingValue,
    转移能力: transferValue,
    自理能力: selfCareValue,
    吞咽安全: swallowingValue,
    认知功能: cognitiveValue,
    最终FDC系数: fdcCoefficient
  });
  
  // 保留2位小数
  return Number(fdcCoefficient.toFixed(2));
}

/**
 * 根据意识状态获取需要采集的功能项
 * @param {string} consciousnessType 意识状态
 * @returns {Array} 需要采集的功能项列表
 */
function getCollectedItemsByConsciousness(consciousnessType) {
  switch (consciousnessType) {
    case '清醒':
      // 清醒状态：采集14项
      return [
        'walkingFunction',      // 行走功能
        'transferAbility',      // 转移能力
        'upperLimbProximal',    // 上肢近端功能
        'handFineMotor',        // 手部精细功能
        'swallowingSafety',     // 吞咽安全
        'listeningAbility',     // 听懂能力
        'speakingAbility',      // 说话能力
        'cognitiveFunction',    // 认知功能
        'selfCareAbility',      // 自理能力
        'bowelBladderControl',  // 二便控制
        'trunkControl',         // 躯干控制
        'standingBalance',      // 站立平衡
        'limbSensation',        // 肢体感觉
        'facialFunction'        // 面部功能
      ];
    case '模糊':
      // 模糊状态：采集11项（移除说话能力、上肢近端功能、手部精细功能）
      return [
        'listeningAbility',     // 听懂能力
        'cognitiveFunction',    // 认知功能
        'trunkControl',         // 躯干控制
        'standingBalance',      // 站立平衡
        'walkingFunction',      // 行走功能
        'limbSensation',        // 肢体感觉
        'swallowingSafety',     // 吞咽安全
        'facialFunction',       // 面部功能
        'transferAbility',      // 转移能力
        'bowelBladderControl',  // 二便控制
        'selfCareAbility'       // 自理能力
      ];
    case '微意识':
      // 微意识状态：采集7项
      return [
        'trunkControl',         // 躯干控制
        'limbSensation',        // 肢体感觉
        'swallowingSafety',     // 吞咽安全
        'facialFunction',       // 面部功能
        'transferAbility',      // 转移能力
        'bowelBladderControl',  // 二便控制
        'selfCareAbility'       // 自理能力
      ];
    case '昏迷/植物状态':
      // 昏迷状态：采集4项
      return [
        'swallowingSafety',     // 吞咽安全
        'transferAbility',      // 转移能力
        'bowelBladderControl',  // 二便控制
        'selfCareAbility'       // 自理能力
      ];
    default:
      return [];
  }
}

/**
 * 计算年龄与支持维度系数
 * @param {Object} physicalData 身体基础数据
 * @param {Object} patientInfo 患者信息
 * @returns {number} 年龄与支持维度系数
 */
function calculateAgeSupportCoefficient(physicalData, patientInfo) {
  // 计算年龄值
  const ageValue = calculateAgeValue(patientInfo.birthDate);
  
  // 从患者信息获取家庭支持值
  const familySupportValue = getFamilySupportValue(patientInfo.familySupport);
  
  console.log('年龄支持数据:', { ageValue, familySupportValue });
  
  return (ageValue * 0.4) + (familySupportValue * 0.6);
}

/**
 * 根据家庭支持文本获取评估值
 * @param {string} familySupport 家庭支持文本
 * @returns {number} 评估值
 */
function getFamilySupportValue(familySupport) {
  const map = {
    '支持意愿强': 0.9,
    '支持意愿较强': 1,
    '支持意愿一般': 1.1,
    '支持意愿较弱': 1.15
  };
  
  return map[familySupport] || 1;
}

/**
 * 计算核心障碍系数（CDC）
 * @param {Object} functionalData 功能状态数据
 * @returns {number} 核心障碍系数
 */
function calculateCoreDisabilityCoefficient(functionalData) {
  const {
    bowelBladderControl = { value: 1 },
    cognitiveFunction = { value: 1 },
    transferAbility = { value: 1 },
    walkingFunction = { value: 1 },
    handFineMotor = { value: 1 }
  } = functionalData;
  
  let coefficient = 1;
  
  if (bowelBladderControl.value >= 1.8) coefficient *= 1.25;
  if (cognitiveFunction.value >= 1.5) coefficient *= 1.2;
  if (transferAbility.value >= 1.9) coefficient *= 1.15;
  if (walkingFunction.value >= 1.9) coefficient *= 1.1;
  if (handFineMotor.value >= 1.5) coefficient *= 1.05;
  
  // 限制最大值1.5
  return Math.min(coefficient, 1.5);
}

/**
 * 计算TDC总系数（神经损伤、身体基础、功能状态、病龄、年龄支持加权和）
 * @param {Object} coefficients 各维度系数
 * @returns {number} TDC系数
 */
function calculateTDCCoefficient(coefficients) {
  return (coefficients.neuralDamage * WEIGHTS.neuralDamage) +
         (coefficients.physicalBasis * WEIGHTS.physicalBasis) +
         (coefficients.functionalState * WEIGHTS.functionalState) +
         (coefficients.diseaseAge * WEIGHTS.diseaseAge) +
         (coefficients.ageSupport * WEIGHTS.ageSupport);
}

/**
 * 向后兼容处理：如果旧数据中有paralysisSide，转换为paralysisRange
 * @param {Object} data 患者信息数据
 * @returns {Object} 处理后的数据
 */
function migrateOldData(data) {
  if (data.paralysisSide && !data.paralysisRange) {
    // 将paralysisSide映射到paralysisRange
    const mapping = {
      "左侧偏瘫": "左侧偏瘫",
      "右侧偏瘫": "右侧偏瘫",
      "双侧偏瘫": "双侧偏瘫（双侧肢体瘫痪，程度可不对称）",
      "四肢瘫": "四肢瘫/全瘫（四肢完全性瘫痪）"
    };
    data.paralysisRange = mapping[data.paralysisSide] || data.paralysisSide;
    console.log('向后兼容处理：将paralysisSide转换为paralysisRange', {
      old: data.paralysisSide,
      new: data.paralysisRange
    });
  }
  return data;
}

/**
 * 主定价计算函数
 * @param {Object} assessmentData 所有评估数据
 * @returns {Object} 定价结果
 */
function calculatePricing(assessmentData) {
  console.log('=== 定价计算详细过程 ===');
  console.log('1. 患者信息:', assessmentData.patientInfo);
  console.log('2. 神经损伤评估:', assessmentData.neuralAssessment);
  console.log('3. 身体基础评估:', assessmentData.physicalAssessment);
  console.log('4. 功能评估:', assessmentData.functionalAssessment);
  
  const {
    patientInfo,
    neuralAssessment,
    physicalAssessment,
    functionalAssessment
  } = assessmentData;
  
  // 向后兼容处理：迁移旧数据
  const migratedPatientInfo = migrateOldData(patientInfo);
  
  // 1. 计算病龄
  const diseaseAge = calculateDiseaseAge(migratedPatientInfo.onsetDate);
  console.log('5. 病龄计算:', {
    发病日期: migratedPatientInfo.onsetDate,
    病龄月数: diseaseAge.period,
    病龄系数: diseaseAge.value
  });
  
  // 2. 计算各维度系数
  const neuralCoefficient = calculateNeuralDamageCoefficient(
    neuralAssessment, 
    migratedPatientInfo
  );
  console.log('6. 神经损伤系数计算:', {
    卒中类型: migratedPatientInfo.strokeType,
    瘫痪范围: migratedPatientInfo.paralysisRange,
    最终系数: neuralCoefficient
  });

  const physicalCoefficient = calculatePhysicalBasisCoefficient(
    physicalAssessment,
    migratedPatientInfo.consciousnessType
  );
  console.log('7. 身体基础系数计算:', {
    意识状态: migratedPatientInfo.consciousnessType,
    最终系数: physicalCoefficient
  });

  const functionalCoefficient = calculateFunctionalCoefficient(
    functionalAssessment,
    migratedPatientInfo.consciousnessType
  );
  console.log('8. 功能状态系数计算:', {
    意识状态: migratedPatientInfo.consciousnessType,
    最终系数: functionalCoefficient
  });

  const ageSupportCoefficient = calculateAgeSupportCoefficient(
    physicalAssessment,
    migratedPatientInfo
  );
  console.log('9. 年龄与支持系数计算:', {
    年龄: migratedPatientInfo.birthDate,
    家庭支持: migratedPatientInfo.familySupport,
    最终系数: ageSupportCoefficient
  });
  
  const coreDisabilityCoefficient = calculateCoreDisabilityCoefficient(
    functionalAssessment
  );
  console.log('10. 核心障碍系数计算:', {
    最终系数: coreDisabilityCoefficient
  });
  
  // 3. 计算TDC总系数
  const tdcCoefficient = calculateTDCCoefficient({
    neuralDamage: neuralCoefficient,
    physicalBasis: physicalCoefficient,
    functionalState: functionalCoefficient,
    diseaseAge: diseaseAge.value,
    ageSupport: ageSupportCoefficient
  });
  console.log('11. TDC总系数计算:', {
    神经损伤: neuralCoefficient,
    身体基础: physicalCoefficient,
    功能状态: functionalCoefficient,
    病龄: diseaseAge.value,
    年龄支持: ageSupportCoefficient,
    权重配置: WEIGHTS,
    最终系数: tdcCoefficient
  });
  
  // 4. 计算MRS分级
  const mrsLevel = calculateMRSLevel(
    migratedPatientInfo.consciousnessType,
    functionalCoefficient
  );
  console.log('12. MRS分级计算:', {
    意识状态: migratedPatientInfo.consciousnessType,
    FDC系数: functionalCoefficient,
    分级结果: mrsLevel
  });
  
  // 5. 获取基础价格
  const basePrice = BASE_PRICE_MAP[mrsLevel] || 0;
  console.log('13. 基础价格获取:', {
    MRS分级: mrsLevel,
    基础价格: basePrice
  });
  
  // 6. 计算最终价格（Excel公式：基础价 × TDC系数 × FDC系数 × CDC系数）
  const rawPrice = Math.round(
    basePrice * 
    tdcCoefficient *         // TDC系数
    functionalCoefficient *  // FDC系数
    coreDisabilityCoefficient // CDC系数
  );
  
  // 7. 最终价格（不使用价格约束，保持原逻辑）
  const finalPrice = rawPrice;
  
  console.log('14. 最终价格计算:', {
    基础价格: basePrice,
    FDC系数: functionalCoefficient,
    TDC系数: tdcCoefficient,
    CDC系数: coreDisabilityCoefficient,
    原始价格: rawPrice,
    约束后价格: finalPrice,
    是否调整: rawPrice !== finalPrice
  });
  
  // 7. 返回完整结果
  const result = {
    // 分级结果
    mrsLevel: mrsLevel,
    
    // 各维度系数
    coefficients: {
      neuralDamage: neuralCoefficient,      // 神经损伤维度系数
      physicalBasis: physicalCoefficient,   // 身体基础维度系数
      functionalState: functionalCoefficient, // 功能状态维度系数（FDC）
      diseaseAge: diseaseAge.value,         // 病龄维度系数
      ageSupport: ageSupportCoefficient,    // 年龄与支持维度系数
      tdc: tdcCoefficient,                  // TDC总系数
      cdc: coreDisabilityCoefficient        // 核心障碍系数（CDC）
    },
    
    // 价格信息
    pricing: {
      basePrice: basePrice,
      finalPrice: finalPrice
    },
    
    // 详细信息
    details: {
      diseaseAge: diseaseAge.period,
      strokeType: migratedPatientInfo.strokeType,
      consciousnessType: migratedPatientInfo.consciousnessType,
      paralysisRange: migratedPatientInfo.paralysisRange
    }
  };
  
  console.log('15. 最终计算结果:', JSON.stringify(result, null, 2));
  
  return result;
}

module.exports = {
  calculatePricing,
  BASE_PRICE_MAP,
  NEURAL_DAMAGE_MAP,
  PHYSICAL_BASIS_MAP,
  FUNCTIONAL_ASSESSMENT_MAP,
  AGE_SUPPORT_MAP
};