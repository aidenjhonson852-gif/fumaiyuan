// 最终验证脚本 - 确保所有修复都正确
console.log("=== 最终验证 - 卒中评估报告系统 ===\n");

// 模拟完整的页面逻辑
class StrokeAssessment {
  constructor() {
    this.selectedAnswers = {};
    this.optionTexts = {
      'consciousness': {
        '清醒': '清醒',
        '模糊': '模糊',
        '微意识': '微意识',
        '昏迷': '昏迷或植物状态'
      },
      '9': {
        '1.0': '腔隙性梗死（小于1.5cm），非关键功能区',
        '1.2': '基底节或放射冠区梗死，导致轻度偏瘫',
        '1.4': '大脑中动脉流域皮层支梗死，导致中度偏瘫',
        '1.6': '大脑中动脉流域主干梗死，导致重度偏瘫',
        '1.7': '脑干或丘脑梗死'
      },
      '10': {
        '1.0': '单发病灶',
        '1.1': '2至3个病灶',
        '1.2': '多发腔隙性梗死',
        '1.4': '双侧半球受累'
      },
      '11': {
        '1.0': '无并发症',
        '1.1': '轻度脑水肿',
        '1.3': '中线移位或脑疝风险',
        '1.5': '继发出血或癫痫',
        '1.6': '意识障碍合并脑疝风险'
      },
      '12': {
        '1.0': '首次发病',
        '1.15': '复发2次，新发病灶非关键区',
        '1.3': '复发大于等于3次，或多发腔隙状态',
        '1.5': '新旧病灶累及双侧半球'
      }
    };
    
    this.basePrices = {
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
  }
  
  selectOption(question, value) {
    this.selectedAnswers[question] = value;
    console.log(`选择: ${question} = ${value}`);
  }
  
  calculateDimensionCoefficients() {
    console.log('\n=== 计算系数 ===');
    console.log('当前选择:', this.selectedAnswers);
    
    // 直接使用选项值作为系数 - 修复后的逻辑
    const strokeTypeCoeff = parseFloat(this.selectedAnswers['9']) || 1.0;
    const lesionRangeCoeff = parseFloat(this.selectedAnswers['10']) || 1.0;
    const acuteComplicationCoeff = parseFloat(this.selectedAnswers['11']) || 1.0;
    const recurrenceCoeff = parseFloat(this.selectedAnswers['12']) || 1.0;
    
    // 神经损伤维度平均值
    const neurologicalCoeff = (strokeTypeCoeff + lesionRangeCoeff + acuteComplicationCoeff + recurrenceCoeff) / 4;
    
    // 身体基础维度系数 (权重0.25)
    const bodyBasicCoeff = 1.1;
    
    // 功能状态维度系数 (权重0.4) - 基于意识状态
    const paralysisMap = {
      "清醒": 1.0,
      "模糊": 1.1,
      "微意识": 1.3,
      "昏迷": 1.8
    };
    const bodyFunctionCoeff = paralysisMap[this.selectedAnswers['consciousness']] || 1.2;
    
    // 病龄维度系数 (权重0.1)
    const diseaseAgeCoeff = 0.9;
    
    // 年龄支持维度系数 (权重0.1)
    const ageSupportCoeff = 1.0;
    
    // 按照Excel权重计算康复难度系数
    const difficultyCoefficient = 
      (neurologicalCoeff * 0.15) + 
      (bodyBasicCoeff * 0.25) + 
      (bodyFunctionCoeff * 0.4) + 
      (diseaseAgeCoeff * 0.1) + 
      (ageSupportCoeff * 0.1);
    
    console.log('系数详情:', {
      神经损伤: neurologicalCoeff.toFixed(2),
      身体基础: bodyBasicCoeff.toFixed(2),
      功能状态: bodyFunctionCoeff.toFixed(2),
      病龄: diseaseAgeCoeff.toFixed(2),
      年龄支持: ageSupportCoeff.toFixed(2),
      康复难度: difficultyCoefficient.toFixed(2)
    });
    
    return {
      neurological: neurologicalCoeff,
      bodyFunction: bodyFunctionCoeff,
      difficulty: difficultyCoefficient
    };
  }
  
  calculateMRSLevel(consciousness, functionalCoefficient) {
    console.log('\n=== MRS分级计算 ===');
    console.log(`意识状态: ${consciousness}, 功能系数: ${functionalCoefficient}`);
    
    if (consciousness === "昏迷") {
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
      return "0-1级";
    }
    
    return "未知意识状态";
  }
  
  generateReport() {
    console.log('\n=== 生成报告 ===');
    
    // 检查是否所有问题都已回答
    const requiredQuestions = ['consciousness', '9', '10', '11', '12'];
    const unansweredQuestions = requiredQuestions.filter(q => !this.selectedAnswers[q]);
    
    if (unansweredQuestions.length > 0) {
      console.log('❌ 未回答的问题:', unansweredQuestions);
      return null;
    }
    
    // 计算系数
    const coefficients = this.calculateDimensionCoefficients();
    
    // 计算MRS分级
    const consciousness = this.selectedAnswers['consciousness'];
    const functionalCoefficient = coefficients.bodyFunction;
    const mrsLevel = this.calculateMRSLevel(consciousness, functionalCoefficient);
    
    // 计算价格
    const basePrice = this.basePrices[mrsLevel] || 69800;
    const finalPrice = Math.round(basePrice * coefficients.difficulty);
    
    console.log('📊 报告结果:');
    console.log(`MRS分级: ${mrsLevel}`);
    console.log(`基础价格: ¥${basePrice.toLocaleString()}`);
    console.log(`康复难度系数: ${coefficients.difficulty}`);
    console.log(`最终价格: ¥${finalPrice.toLocaleString()}`);
    
    return {
      mrsLevel,
      basePrice,
      finalPrice,
      coefficients
    };
  }
}

// 测试轻度患者
console.log('🩺 轻度患者测试:');
const mildPatient = new StrokeAssessment();
mildPatient.selectOption('consciousness', '清醒');
mildPatient.selectOption('9', '1.0');
mildPatient.selectOption('10', '1.0');
mildPatient.selectOption('11', '1.0');
mildPatient.selectOption('12', '1.0');
const mildReport = mildPatient.generateReport();

console.log('\n' + '='.repeat(50));

// 测试重度患者
console.log('🩺 重度患者测试:');
const severePatient = new StrokeAssessment();
severePatient.selectOption('consciousness', '昏迷');
severePatient.selectOption('9', '1.7');
severePatient.selectOption('10', '1.4');
severePatient.selectOption('11', '1.6');
severePatient.selectOption('12', '1.5');
const severeReport = severePatient.generateReport();

console.log('\n' + '='.repeat(50));
console.log('📈 价格差异分析:');
if (mildReport && severeReport) {
  const priceRatio = severeReport.finalPrice / mildReport.finalPrice;
  console.log(`轻度患者价格: ¥${mildReport.finalPrice.toLocaleString()}`);
  console.log(`重度患者价格: ¥${severeReport.finalPrice.toLocaleString()}`);
  console.log(`价格差异: ${priceRatio.toFixed(2)} 倍`);
  
  if (Math.abs(priceRatio - 4.95) < 0.1) {
    console.log('✅ 价格差异符合预期 (4.95倍)');
  } else {
    console.log('❌ 价格差异不符合预期');
  }
}

console.log('\n=== 验证完成 ===');
console.log('如果这个脚本显示正确的价格差异，说明修复成功！');
console.log('如果小程序中仍有问题，请检查:');
console.log('1. 是否选择了所有5个必需的选项');
console.log('2. 微信开发者工具是否已重新编译');
console.log('3. 控制台是否显示调试日志');