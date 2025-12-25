// 定价计算器 - 严格按照Excel公式
module.exports = {
  calculatePrice: function(sessionData) {
    console.log('=== 开始Excel标准定价计算 ===');
    
    // 1. 提取所有数据
    const consciousness = sessionData.consciousness;
    const patientInfo = sessionData.patientInfo;
    const neural = sessionData.neuralAssessment;
    const physical = sessionData.physicalAssessment;
    const functional = sessionData.functionalAssessment;
    
    // 2. 计算病龄
    const onsetDate = new Date(patientInfo.onsetDate);
    const today = new Date();
    const illnessMonths = (today.getFullYear() - onsetDate.getFullYear()) * 12 + 
                         (today.getMonth() - onsetDate.getMonth());
    
    let illnessDurationValue;
    if (illnessMonths < 3) {
      illnessDurationValue = 0.8;
    } else if (illnessMonths <= 6) {
      illnessDurationValue = 0.9;
    } else if (illnessMonths <= 24) {
      illnessDurationValue = 1;
    } else {
      illnessDurationValue = 1.1;
    }
    
    // 3. 计算年龄区间
    const birthDate = new Date(patientInfo.birthDate);
    const age = today.getFullYear() - birthDate.getFullYear();
    let ageCategoryValue;
    if (age < 55) ageCategoryValue = 0.9;
    else if (age <= 60) ageCategoryValue = 1;
    else if (age <= 65) ageCategoryValue = 1.05;
    else if (age <= 70) ageCategoryValue = 1.1;
    else if (age <= 75) ageCategoryValue = 1.15;
    else if (age <= 80) ageCategoryValue = 1.2;
    else ageCategoryValue = 1.25;
    
    // 4. 计算神经损伤维度系数
    const neuralValues = [
      neural.strokeLocationValue,
      neural.lesionScopeValue,
      neural.complicationsValue,
      neural.recurrenceValue,
      neural.paralysisRangeValue
    ];
    const maxNeuralValue = Math.max(...neuralValues);
    
    let strokeTypeCoefficient = 1;
    if (patientInfo.strokeType === '出血型') strokeTypeCoefficient = 1.15;
    else if (patientInfo.strokeType === '混合型') strokeTypeCoefficient = 1.08;
    
    const neuralCoefficient = maxNeuralValue * strokeTypeCoefficient;
    
    // 5. 计算身体基础维度系数
    let physicalCoefficient;
    if (consciousness === '清醒') {
      physicalCoefficient = 
        physical.basicDiseasesValue * 0.3 +
        physical.nutritionValue * 0.15 +
        physical.emotionValue * 0.25 +
        physical.vitalSignsValue * 0.3;
    } else if (consciousness === '模糊' || consciousness === '微意识') {
      physicalCoefficient = 
        physical.basicDiseasesValue * 0.2 +
        physical.nutritionValue * 0.25 +
        physical.emotionValue * 0.05 +
        physical.vitalSignsValue * 0.5;
    } else if (consciousness === '昏迷/植物状态') {
      physicalCoefficient = 
        physical.basicDiseasesValue * 0.15 +
        physical.nutritionValue * 0.3 +
        physical.emotionValue * 0 +
        physical.vitalSignsValue * 0.55;
    } else {
      physicalCoefficient = 1;
    }
    
    // 6. 计算功能状态维度系数
    let functionalCoefficient;
    if (consciousness === '清醒') {
      functionalCoefficient = 
        functional.speech * 0.06 +
        functional.comprehension * 0.09 +
        functional.cognition * 0.07 +
        functional.upperLimbFunction * 0.07 +
        functional.handFunction * 0.08 +
        functional.trunkControl * 0.03 +
        functional.standingBalance * 0.02 +
        functional.walkingAbility * 0.12 +
        functional.limbSensation * 0 +
        functional.swallowingSafety * 0.15 +
        functional.facialFunction * 0 +
        functional.transferAbility * 0.1 +
        functional.bowelBladderControl * 0.06 +
        functional.selfCare * 0.07;
    } else if (consciousness === '模糊') {
      functionalCoefficient = 
        functional.speech * 0.05 +
        functional.comprehension * 0.08 +
        functional.cognition * 0.05 +
        functional.upperLimbFunction * 0.05 +
        functional.handFunction * 0.05 +
        functional.trunkControl * 0.05 +
        functional.standingBalance * 0.05 +
        functional.walkingAbility * 0.1 +
        functional.limbSensation * 0.05 +
        functional.swallowingSafety * 0.2 +
        functional.facialFunction * 0.05 +
        functional.transferAbility * 0.12 +
        functional.bowelBladderControl * 0.05 +
        functional.selfCare * 0.05;
    } else if (consciousness === '微意识') {
      functionalCoefficient = 
        functional.speech * 0.03 +
        functional.comprehension * 0.05 +
        functional.cognition * 0.03 +
        functional.upperLimbFunction * 0.03 +
        functional.handFunction * 0.03 +
        functional.trunkControl * 0.05 +
        functional.standingBalance * 0.05 +
        functional.walkingAbility * 0.08 +
        functional.limbSensation * 0.08 +
        functional.swallowingSafety * 0.25 +
        functional.facialFunction * 0.08 +
        functional.transferAbility * 0.15 +
        functional.bowelBladderControl * 0.05 +
        functional.selfCare * 0.03;
    } else if (consciousness === '昏迷/植物状态') {
      functionalCoefficient = 
        functional.trunkControl * 0.1 +
        functional.standingBalance * 0.1 +
        functional.limbSensation * 0.15 +
        functional.swallowingSafety * 0.35 +
        functional.facialFunction * 0.15 +
        functional.transferAbility * 0.15;
    } else {
      functionalCoefficient = 1;
    }
    
    // 7. 计算FDC系数（Excel中的FDC系数就是功能状态维度系数）
    const fdcCoefficient = functionalCoefficient;
    
    // 8. 计算TDC系数
    const tdcCoefficient = 
      neuralCoefficient * 0.15 +
      physicalCoefficient * 0.25 +
      functionalCoefficient * 0.4 +
      illnessDurationValue * 0.1 +
      (ageCategoryValue * 0.4 + physical.familySupportValue * 0.6) * 0.1;
    
    // 9. 计算CDC系数（核心障碍系数）
    const cdcCoefficient = Math.min(1.5, 
      (functional.bowelBladderControl >= 1.8 ? 1.25 : 1) *
      (functional.cognition >= 1.5 ? 1.2 : 1) *
      (functional.transferAbility >= 1.9 ? 1.15 : 1) *
      (functional.walkingAbility >= 1.9 ? 1.1 : 1) *
      (functional.handFunction >= 1.5 ? 1.05 : 1)
    );
    
    // 10. 计算MRS分级
    let mrsLevel;
    if (consciousness === '昏迷/植物状态') {
      mrsLevel = '6级（植物状态）';
    } else if (consciousness === '微意识') {
      if (functionalCoefficient >= 2.1) {
        mrsLevel = '5级+（最小意识）';
      } else if (functionalCoefficient >= 2) {
        mrsLevel = '5级';
      } else if (functionalCoefficient >= 1.7) {
        mrsLevel = '4级（重）';
      } else if (functionalCoefficient >= 1.5) {
        mrsLevel = '4级（轻）';
      } else if (functionalCoefficient >= 1.3) {
        mrsLevel = '3级（重）';
      } else if (functionalCoefficient >= 1.1) {
        mrsLevel = '3级（轻）';
      } else {
        mrsLevel = '2级';
      }
    } else if (consciousness === '清醒' || consciousness === '模糊') {
      if (functionalCoefficient >= 2) {
        mrsLevel = '5级';
      } else if (functionalCoefficient >= 1.7) {
        mrsLevel = '4级（重）';
      } else if (functionalCoefficient >= 1.5) {
        mrsLevel = '4级（轻）';
      } else if (functionalCoefficient >= 1.3) {
        mrsLevel = '3级（重）';
      } else if (functionalCoefficient >= 1.1) {
        mrsLevel = '3级（轻）';
      } else if (functionalCoefficient >= 1) {
        mrsLevel = '2级';
      } else {
        mrsLevel = '1级';
      }
    } else {
      mrsLevel = '未知意识状态';
    }
    
    // 11. 查找基础价格
    const basePriceMap = {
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
    
    const basePrice = basePriceMap[mrsLevel] || 0;
    
    // 12. 计算最终价格
    const finalPrice = Math.round(basePrice * fdcCoefficient * tdcCoefficient * cdcCoefficient);
    
    // 13. 返回完整结果
    return {
      mrsLevel,
      basePrice,
      finalPrice,
      tdcCoefficient: parseFloat(tdcCoefficient.toFixed(4)),
      fdcCoefficient: parseFloat(fdcCoefficient.toFixed(4)),
      cdcCoefficient: parseFloat(cdcCoefficient.toFixed(4)),
      neuralCoefficient: parseFloat(neuralCoefficient.toFixed(4)),
      physicalCoefficient: parseFloat(physicalCoefficient.toFixed(4)),
      functionalCoefficient: parseFloat(functionalCoefficient.toFixed(4)),
      illnessDurationValue,
      ageSupportCoefficient: parseFloat((ageCategoryValue * 0.4 + physical.familySupportValue * 0.6).toFixed(4)),
      calculationDetails: {
        illnessMonths,
        age,
        neuralValues,
        maxNeuralValue,
        strokeTypeCoefficient
      }
    };
  }
};