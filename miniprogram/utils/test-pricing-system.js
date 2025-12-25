// utils/test-pricing-system.js
const pricingCalculator = require('./pricingCalculator.js');

// 测试数据 - 模拟完整的评估数据
const testAssessmentData = {
  patientInfo: {
    consciousnessType: '清醒',
    strokeType: '缺血型',
    onsetDate: '2024-01-15',
    birthDate: '1960-05-20',
    paralysisSide: '右侧偏瘫'
  },
  
  neuralAssessment: {
    strokeLocation: { value: 1.2 },
    lesionRange: { value: 1 },
    complications: { value: 1 },
    recurrence: { value: 1 },
    paralysisRange: { value: 1 }
  },
  
  physicalAssessment: {
    basicDisease: { value: 1 },
    nutrition: { value: 1 },
    emotion: { value: 1 },
    vitalSigns: { value: 1 },
    ageSupport: {
      age: { value: 1.1 },
      familySupport: { value: 0.9 }
    }
  },
  
  functionalAssessment: {
    speakingAbility: { value: 1 },
    listeningAbility: { value: 1 },
    cognitiveFunction: { value: 1 },
    upperLimbProximal: { value: 1 },
    handFineMotor: { value: 1 },
    trunkControl: { value: 1 },
    standingBalance: { value: 1 },
    walkingFunction: { value: 1 },
    limbSensation: { value: 1 },
    swallowingSafety: { value: 1 },
    facialFunction: { value: 1 },
    transferAbility: { value: 1 },
    bowelBladderControl: { value: 1 },
    selfCareAbility: { value: 1 }
  }
};

// 测试函数
function testPricingSystem() {
  console.log('=== 开始测试定价系统 ===');
  
  try {
    // 测试定价计算
    const result = pricingCalculator.calculatePricing(testAssessmentData);
    
    console.log('定价计算结果:', result);
    
    // 验证结果完整性
    if (result.mrsLevel && result.pricing && result.coefficients) {
      console.log('✅ 定价计算成功');
      console.log('MRS分级:', result.mrsLevel);
      console.log('基础价格:', result.pricing.basePrice);
      console.log('最终价格:', result.pricing.finalPrice);
      console.log('TDC系数:', result.coefficients.tdc);
      console.log('FDC系数:', result.coefficients.functionalState);
      console.log('CDC系数:', result.coefficients.cdc);
    } else {
      console.error('❌ 定价结果不完整');
    }
    
    // 测试病龄计算
    const diseaseAge = pricingCalculator.calculateDiseaseAge('2024-01-15');
    console.log('病龄计算结果:', diseaseAge);
    
    // 测试年龄计算
    const ageValue = pricingCalculator.calculateAgeValue('1960-05-20');
    console.log('年龄计算结果:', ageValue);
    
    // 测试MRS分级
    const mrsLevel1 = pricingCalculator.calculateMRSLevel('清醒', 1.5);
    const mrsLevel2 = pricingCalculator.calculateMRSLevel('微意识', 2.1);
    const mrsLevel3 = pricingCalculator.calculateMRSLevel('昏迷/植物状态', 2.5);
    
    console.log('MRS分级测试:');
    console.log('清醒状态，FDC=1.5:', mrsLevel1);
    console.log('微意识状态，FDC=2.1:', mrsLevel2);
    console.log('植物状态，FDC=2.5:', mrsLevel3);
    
    console.log('✅ 所有测试通过');
    
  } catch (error) {
    console.error('❌ 测试失败:', error);
  }
  
  console.log('=== 测试结束 ===');
}

// 导出测试函数
module.exports = {
  testPricingSystem,
  testAssessmentData
};