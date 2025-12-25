// 简单的定价测试函数
const pricingCalculator = require('./pricing-calculator.js');

// 创建测试数据
const testAssessmentData = {
  consciousness: '清醒',
  patientInfo: {
    patientName: '测试患者',
    gender: '男',
    age: '45',
    consciousnessType: '清醒',
    strokeType: '缺血型',
    paralysisSide: '右侧',
    illnessDuration: '恢复后期（6个月-2年）',
    ageRange: '中年（45-64岁）'
  },
  neuralAssessment: {
    lesionScope: '单发病灶，轻度神经损伤',
    complications: '无严重并发症',
    recurrence: '首次发病',
    basicDiseases: '无基础病或1种轻微基础病',
    nutrition: '营养状况良好',
    emotion: '情绪稳定，积极配合',
    vitalSigns: '生命体征平稳',
    speech: '轻度构音障碍',
    comprehension: '轻度理解障碍',
    cognition: '轻度认知障碍',
    upperLimb: '轻度功能障碍',
    hand: '轻度功能障碍',
    trunk: '轻度控制障碍',
    standing: '轻度站立困难',
    walking: '轻度行走困难',
    sensation: '轻度感觉障碍',
    swallowing: '轻度吞咽困难',
    facial: '轻度面部障碍',
    transfer: '轻度转移困难',
    bladderBowels: '轻度控制障碍',
    selfCare: '轻度自理困难'
  }
};

console.log('=== 开始测试定价计算器 ===');
console.log('测试数据:', testAssessmentData);

try {
  const result = pricingCalculator.calculateFinalPrice(testAssessmentData);
  console.log('=== 定价计算结果 ===');
  console.log('MRS分级:', result.mrsLevel);
  console.log('基础价格:', result.basePrice);
  console.log('最终价格:', result.finalPrice);
  console.log('TDC系数:', result.tdcCoefficient);
  console.log('CDC系数:', result.cdcCoefficient);
  console.log('完整结果:', result);
} catch (error) {
  console.error('测试失败:', error);
}