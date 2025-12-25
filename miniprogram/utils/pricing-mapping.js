// 定价映射表 - 严格遵循Excel表格规则
// 反工程实现：将Excel定价公式完整复现到小程序

console.log('加载定价映射表...');

// 神经损伤维度映射表
export const NeuralDamageMapping = {
  // 卒中类型分值
  strokeType: {
    '缺血型': 1.0,
    '出血型(<30ml)': 1.1,
    '出血型(30-60ml或关键区)': 1.3,
    '出血型(>60ml或脑干)': 1.5
  },
  
  // 病灶范围分值
  lesionScope: {
    '单发病灶，轻度神经损伤': 1.0,
    '单发病灶，中度神经损伤': 1.2,
    '单发病灶，重度神经损伤': 1.4,
    '多发病灶，轻中度神经损伤': 1.3,
    '多发病灶，重度神经损伤': 1.6
  },
  
  // 并发症分值
  complications: {
    '无严重并发症': 1.0,
    '有1-2项轻微并发症': 1.1,
    '有3项及以上并发症或1-2项严重并发症': 1.3,
    '有3项及以上严重并发症': 1.5
  },
  
  // 复发分值
  recurrence: {
    '首次发病': 1.0,
    '复发1次': 1.1,
    '复发2次': 1.2,
    '复发3次及以上': 1.3
  },
  
  // 瘫痪分值
  paralysis: {
    '无明确肢体瘫痪': 1.0,
    '单瘫': 1.1,
    '交叉瘫': 1.2,
    '左侧偏瘫': 1.2,
    '右侧偏瘫': 1.2,
    '双侧偏瘫': 1.4,
    '四肢瘫/全瘫': 1.6
  },
  
  // 卒中类型加权系数
  strokeWeight: {
    '缺血型': 1.0,
    '出血型(<30ml)': 1.15,
    '出血型(30-60ml或关键区)': 1.15,
    '出血型(>60ml或脑干)': 1.15,
    '混合型': 1.08
  }
};

// 身体基础维度映射表
export const PhysicalBasicMapping = {
  // 基础病分值
  basicDiseases: {
    '无基础病或1种轻微基础病': 1.0,
    '1-2种基础病': 1.1,
    '3种及以上基础病': 1.3,
    '有严重基础病': 1.5
  },
  
  // 营养状况分值
  nutrition: {
    '营养状况良好': 1.0,
    '轻度营养不良': 1.1,
    '中度营养不良': 1.3,
    '重度营养不良': 1.5
  },
  
  // 情绪状态分值
  emotion: {
    '情绪稳定，积极配合': 1.0,
    '轻度情绪波动': 1.1,
    '中度情绪问题': 1.2,
    '重度情绪问题，影响治疗': 1.3
  },
  
  // 生命体征分值
  vitalSigns: {
    '生命体征平稳': 1.0,
    '1-2项指标轻度异常': 1.1,
    '2-3项指标异常或1项严重异常': 1.3,
    '多项指标严重异常': 1.5
  }
};

// 功能状态维度映射表
export const FunctionalStatusMapping = {
  // 说话能力分值
  speech: {
    '正常': 1.0,
    '轻度构音障碍': 1.1,
    '中度构音障碍': 1.3,
    '重度构音障碍': 1.5,
    '失语': 1.6
  },
  
  // 听懂能力分值
  comprehension: {
    '正常': 1.0,
    '轻度理解障碍': 1.1,
    '中度理解障碍': 1.3,
    '重度理解障碍': 1.5,
    '完全不能理解': 1.6
  },
  
  // 认知能力分值
  cognition: {
    '正常': 1.0,
    '轻度认知障碍': 1.1,
    '中度认知障碍': 1.3,
    '重度认知障碍': 1.5
  },
  
  // 上肢功能分值
  upperLimb: {
    '正常': 1.0,
    '轻度功能障碍': 1.1,
    '中度功能障碍': 1.3,
    '重度功能障碍': 1.5,
    '完全无法活动': 1.6
  },
  
  // 手部功能分值
  hand: {
    '正常': 1.0,
    '轻度功能障碍': 1.1,
    '中度功能障碍': 1.3,
    '重度功能障碍': 1.5,
    '完全无法使用': 1.6
  },
  
  // 躯干控制分值
  trunk: {
    '正常': 1.0,
    '轻度控制障碍': 1.1,
    '中度控制障碍': 1.3,
    '重度控制障碍': 1.5,
    '完全无法控制': 1.6
  },
  
  // 站立能力分值
  standing: {
    '正常': 1.0,
    '轻度站立困难': 1.1,
    '中度站立困难': 1.3,
    '重度站立困难': 1.5,
    '完全无法站立': 1.6
  },
  
  // 行走能力分值
  walking: {
    '正常': 1.0,
    '轻度行走困难': 1.1,
    '中度行走困难': 1.3,
    '重度行走困难': 1.5,
    '完全无法行走': 1.6
  },
  
  // 感觉功能分值
  sensation: {
    '正常': 1.0,
    '轻度感觉障碍': 1.1,
    '中度感觉障碍': 1.3,
    '重度感觉障碍': 1.5,
    '完全丧失感觉': 1.6
  },
  
  // 吞咽功能分值
  swallowing: {
    '正常': 1.0,
    '轻度吞咽困难': 1.1,
    '中度吞咽困难': 1.3,
    '重度吞咽困难': 1.5,
    '完全无法吞咽': 1.6
  },
  
  // 面部功能分值
  facial: {
    '正常': 1.0,
    '轻度面部障碍': 1.1,
    '中度面部障碍': 1.3,
    '重度面部障碍': 1.5
  },
  
  // 转移能力分值
  transfer: {
    '正常': 1.0,
    '轻度转移困难': 1.1,
    '中度转移困难': 1.3,
    '重度转移困难': 1.5,
    '完全无法转移': 1.6
  },
  
  // 二便控制分值
  bladderBowels: {
    '正常': 1.0,
    '轻度控制障碍': 1.1,
    '中度控制障碍': 1.3,
    '重度控制障碍': 1.5,
    '完全失控': 1.6
  },
  
  // 自理能力分值
  selfCare: {
    '正常': 1.0,
    '轻度自理困难': 1.1,
    '中度自理困难': 1.3,
    '重度自理困难': 1.5,
    '完全无法自理': 1.6
  }
};

// 身体基础权重组合（根据意识状态）
export const PhysicalBasicWeights = {
  '清醒': {
    basicDiseases: 0.3,
    nutrition: 0.15,
    emotion: 0.25,
    vitalSigns: 0.3
  },
  '模糊': {
    basicDiseases: 0.2,
    nutrition: 0.25,
    emotion: 0.05,
    vitalSigns: 0.5
  },
  '微意识': {
    basicDiseases: 0.2,
    nutrition: 0.25,
    emotion: 0.05,
    vitalSigns: 0.5
  },
  '昏迷': {
    basicDiseases: 0.15,
    nutrition: 0.3,
    emotion: 0,
    vitalSigns: 0.55
  },
  '植物状态': {
    basicDiseases: 0.15,
    nutrition: 0.3,
    emotion: 0,
    vitalSigns: 0.55
  }
};

// 功能状态权重组合（根据意识状态）
export const FunctionalStatusWeights = {
  '清醒': {
    speech: 0.06,
    comprehension: 0.09,
    cognition: 0.07,
    upperLimb: 0.07,
    hand: 0.08,
    trunk: 0.03,
    standing: 0.02,
    walking: 0.12,
    sensation: 0,
    swallowing: 0.15,
    facial: 0,
    transfer: 0.1,
    bladderBowels: 0.06,
    selfCare: 0.07
  },
  '模糊': {
    speech: 0.05,
    comprehension: 0.08,
    cognition: 0.06,
    upperLimb: 0.06,
    hand: 0.07,
    trunk: 0.02,
    standing: 0.01,
    walking: 0.10,
    sensation: 0,
    swallowing: 0.25,
    facial: 0,
    transfer: 0.08,
    bladderBowels: 0.05,
    selfCare: 0.07
  },
  '微意识': {
    speech: 0.04,
    comprehension: 0.06,
    cognition: 0.05,
    upperLimb: 0.05,
    hand: 0.06,
    trunk: 0.01,
    standing: 0.01,
    walking: 0.08,
    sensation: 0,
    swallowing: 0.35,
    facial: 0,
    transfer: 0.06,
    bladderBowels: 0.03,
    selfCare: 0.05
  },
  '昏迷': {
    speech: 0.02,
    comprehension: 0.03,
    cognition: 0.02,
    upperLimb: 0.03,
    hand: 0.04,
    trunk: 0.01,
    standing: 0,
    walking: 0.05,
    sensation: 0,
    swallowing: 0.45,
    facial: 0,
    transfer: 0.05,
    bladderBowels: 0.02,
    selfCare: 0.03
  },
  '植物状态': {
    speech: 0.02,
    comprehension: 0.03,
    cognition: 0.02,
    upperLimb: 0.03,
    hand: 0.04,
    trunk: 0.01,
    standing: 0,
    walking: 0.05,
    sensation: 0,
    swallowing: 0.45,
    facial: 0,
    transfer: 0.05,
    bladderBowels: 0.02,
    selfCare: 0.03
  }
};

// MRS分级与基础价格对应表（根据标准文件）
export const MRSPriceMapping = {
  '0-1级': { basePrice: 49800, weeks: 5, description: '极轻微症状，无功能残疾' },
  '2级': { basePrice: 59800, weeks: 6, description: '轻度残疾，复杂活动受限' },
  '3级（轻）': { basePrice: 69800, weeks: 7, description: '扶杖可行走，手部功能基本保留' },
  '3级（重）': { basePrice: 79800, weeks: 8, description: '扶杖可行走，伴严重失语/忽略' },
  '4级（轻）': { basePrice: 99800, weeks: 10, description: '可独立坐立，站立需辅助' },
  '4级（重）': { basePrice: 119800, weeks: 12, description: '可坐立，伴失语/吞咽障碍' },
  '5级': { basePrice: 139800, weeks: 14, description: '卧床，意识清楚' },
  '5级+（最小意识）': { basePrice: 199800, weeks: 20, description: '卧床，伴严重失语/吞咽障碍' },
  '6级（植物状态）': { basePrice: 249800, weeks: 25, description: '限制性接收' }
};

// 病龄系数映射表
export const IllnessDurationMapping = {
  '急性期（<1个月）': 1.1,
  '恢复早期（1-3个月）': 1.2,
  '恢复中期（3-6个月）': 1.0,
  '恢复后期（6个月-2年）': 1.0,
  '后遗症期（>2年）': 1.1
};

// 年龄支持系数映射表
export const AgeSupportMapping = {
  '＜55岁': 1.0,
  '56-60岁': 1.03,
  '61-65岁': 1.06,
  '66-70岁': 1.09,
  '71-75岁': 1.12,
  '76-80岁': 1.15,
  '>80岁': 1.18
};

console.log('定价映射表加载完成');