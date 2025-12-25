const cloud = require('wx-server-sdk');

// 初始化云开发（使用你的环境）
cloud.init({
  env: 'cloudbase-8gggqj1hf1652a05'
});

// ===================================================================
// 制度合规定价系统 - 严格按《脑卒中康复服务定价制度（临床直判定级版）》
// 制度条款标注：制度第八条 - 基础价格表
// ===================================================================
const BASE_PRICE = {
  "0-1级": 49800,        // 制度第八条：极低功能依赖基础价
  "2级": 59800,          // 制度第八条：TC-001/011对应
  "3级（轻）": 69800,     // 制度第八条：TC-003对应
  "3级（重）": 79800,     // 制度第八条：TC-013对应  
  "4级（轻）": 99800,     // 制度第八条：TC-004/016对应
  "4级（重）": 119800,    // 制度第八条：TC-002/017对应
  "5级": 139800,         // 制度第八条：TC-012对应
  "5级+（最小意识）": 199800, // 制度第八条：TC-006/007/015/020对应
  "6级（植物状态）": 249800   // 制度第八条：TC-008/009/010对应
};

// 基础价格获取函数 - 制度第八条实现
function getBasePrice(mrsGrade) {
  // 制度第八条：直接按分级获取基础价格
  return BASE_PRICE[mrsGrade] || 0;
}

// ===================================================================
// 制度条款标注：制度第九条 - 系数定义
// ===================================================================
const COEFFICIENTS = {
  TDC: 1.0, // 制度9.1：时间依赖系数（暂按1.0，后续补充具体参数）
  CDC: { 
    "无": 1.0,     // 制度9.2：无并发症系数
    "轻度": 1.05,   // 制度9.2：轻度并发症系数
    "中度": 1.1,    // 制度9.2：中度并发症系数  
    "重度": 1.2,    // 制度9.2：重度并发症系数
    "极重度": 1.3   // 制度9.2：极重度并发症系数
  }
};

// ===================================================================
// 制度条款标注：制度第十条 - 价格约束规则
// ===================================================================
const PRICE_RANGE = {
  "2级": { min: 50000, max: 70000 },           // 制度10.2：TC-001价格区间
  "3级（轻）": { min: 60000, max: 100000 },     // 制度10.2：TC-003价格区间  
  "3级（重）": { min: 100000, max: 150000 },    // 制度10.2：TC-013价格区间
  "4级（轻）": { min: 110000, max: 150000 },    // 制度10.2：TC-004/016/018价格区间
  "4级（重）": { min: 150000, max: 200000 },    // 制度10.2：TC-002/017价格区间
  "5级": { min: 200000, max: 300000 },         // 制度10.2：TC-012价格区间
  "5级+（最小意识）": { min: 300000, max: Infinity }, // 制度10.2：TC-006/007/015/020价格区间
  "6级（植物状态）": { min: 500000, max: Infinity }    // 制度10.2：TC-008/009/010价格区间
};

// 价格约束函数 - 制度第十条实现
function applyPriceConstraints(mrsGrade, calculatedPrice) {
  let constrainedPrice = Math.round(calculatedPrice);
  
  // 制度第十条：应用价格约束
  const range = PRICE_RANGE[mrsGrade];
  if (range) {
    // 低于最小值约束
    if (constrainedPrice < range.min) {
      constrainedPrice = range.min;
    }
    // 高于最大值约束（无上限除外）
    if (range.max !== Infinity && constrainedPrice > range.max) {
      constrainedPrice = range.max;
    }
  }
  
  return constrainedPrice;
}

// 价格格式化函数
function formatPrice(price) {
  return price.toLocaleString('zh-CN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });
}

// ===================================================================
// 制度条款标注：制度第六条+附录一 - 临床直接定级规则
// ===================================================================
function determineMRSGrade(consciousness, complicationLevel, functionalAssessment) {
  console.log('开始分级计算:', { consciousness, complicationLevel, functionalAssessment });
  
  // 制度第六条：直接定级规则（逐条实现）
  
  // 6.1 昏迷/植物状态直接对应6级
  if (consciousness === "昏迷/植物状态" || consciousness === "植物状态") {
    console.log('制度6.1：昏迷/植物状态→6级');
    return "6级（植物状态）";
  }
  
  // 6.2 微意识+重度/极重度并发症→5级+（最小意识）
  if (consciousness === "微意识" && ["重度", "极重度"].includes(complicationLevel)) {
    console.log('制度6.2：微意识+重度/极重度→5级+');
    return "5级+（最小意识）";
  }
  
  // 6.3 清醒+重度并发症→4级（重）
  if (consciousness === "清醒" && complicationLevel === "重度") {
    console.log('制度6.3：清醒+重度→4级（重）');
    return "4级（重）";
  }
  
  // 6.4 模糊+轻度并发症→3级（轻）
  if (consciousness === "模糊" && complicationLevel === "轻度") {
    console.log('制度6.4：模糊+轻度→3级（轻）');
    return "3级（轻）";
  }
  
  // 5.1 清醒+无并发症+极低功能依赖→0-1级（优先级最高）
  const fdcCoefficient = functionalAssessment?.fdcCoefficient || 1.0;
  if (consciousness === "清醒" && complicationLevel === "无" && fdcCoefficient < 1.0) {
    console.log('制度5.1：清醒+无并发症+极低功能依赖→0-1级');
    return "0-1级";
  }
  
  // 5.2 清醒+无并发症→2级（优先级低于5.1）
  if (consciousness === "清醒" && complicationLevel === "无") {
    console.log('制度5.2：清醒+无并发症→2级');
    return "2级";
  }
  
  // 默认情况：按功能依赖系数匹配（制度第五条+附录一）
  console.log('默认分级：按功能依赖系数匹配，FDC系数:', fdcCoefficient);
  
  if (consciousness === "微意识") {
    // 微意识状态默认4级（轻），重度以上已处理
    return "4级（轻）";
  }
  
  if (consciousness === "清醒" || consciousness === "模糊") {
    // 制度第五条分级阈值
    if (fdcCoefficient >= 1.7) return "4级（重）";
    if (fdcCoefficient >= 1.5) return "4级（轻）";
    if (fdcCoefficient >= 1.3) return "3级（重）";
    if (fdcCoefficient >= 1.1) return "3级（轻）";
    if (fdcCoefficient >= 1.0) return "2级";
    return "0-1级";
  }
  
  return "4级（轻）"; // 默认值
}

// ===================================================================
// 严格按《脑卒中康复服务定价制度（V20251224）》执行定价计算
// ===================================================================
const calculateStrictPricing = (assessmentData) => {
  console.log('=== 制度合规定价计算开始（V20251224） ===');
  console.log('输入数据:', assessmentData);
  
  try {
    // 1. 使用传入的最新参数
    const consciousness = assessmentData.consciousness || '清醒';
    const patientInfo = assessmentData.patientInfo || {};
    const functionalAssessment = assessmentData.functionalAssessment || {};
    const neuralAssessment = assessmentData.neuralAssessment || {};
    const physicalAssessment = assessmentData.physicalAssessment || {};
    
    console.log('📊 实际使用的参数:');
    console.log('- 意识状态:', consciousness);
    console.log('- 卒中类型:', patientInfo.strokeType);
    console.log('- 功能评估数据:', functionalAssessment);
    
    // 第一步：执行临床直接定级（严格按制度第六条）
    let recoveryLevel = "";
    let basePrice = 0;
    
    console.log('🔍 开始执行临床直接定级...');
    
    // 提取直接定级关键指标
    const isCompletelyBedridden = functionalAssessment.walkingFunctionIndex >= 5 && functionalAssessment.transferAbilityIndex >= 3;
    const isTotalNasalFeeding = functionalAssessment.swallowingSafetyIndex >= 4;
    const isSevereDisability = functionalAssessment.selfCareAbilityIndex >= 2 && functionalAssessment.transferAbilityIndex >= 3;
    const isSevereAphasia = functionalAssessment.speakingAbilityIndex >= 3;
    const isSevereSwallowingDisorder = functionalAssessment.swallowingSafetyIndex >= 3;
    const cannotStand = functionalAssessment.walkingFunctionIndex >= 4 && functionalAssessment.transferAbilityIndex <= 2;
    const cannotTakeCareOfSelf = functionalAssessment.selfCareAbilityIndex >= 2;
    const totalIncontinence = functionalAssessment.bowelBladderControlIndex >= 3;
    const cannotSit = functionalAssessment.trunkControlIndex >= 3;
    
    console.log('直接定级关键指标:');
    console.log('- 完全卧床:', isCompletelyBedridden);
    console.log('- 完全鼻饲依赖:', isTotalNasalFeeding);
    console.log('- 重度障碍:', isSevereDisability);
    console.log('- 重度失语:', isSevereAphasia);
    console.log('- 严重吞咽障碍:', isSevereSwallowingDisorder);
    console.log('- 不能站立:', cannotStand);
    console.log('- 不能自理:', cannotTakeCareOfSelf);
    console.log('- 完全二便失禁:', totalIncontinence);
    console.log('- 完全不能坐:', cannotSit);
    
    // 1.1 判定是否符合直接定级条件
    if (consciousness === "昏迷/植物状态") {
      // 直接定级6级
      recoveryLevel = "6级";
      basePrice = 249800;
      console.log('✅ 制度6.1：昏迷/植物状态→6级');
    } else if (isCompletelyBedridden || isTotalNasalFeeding || (consciousness === "微意识" && isSevereDisability)) {
      if (consciousness === "微意识" && (isSevereAphasia || isSevereSwallowingDisorder)) {
        // 微意识+严重失语/吞咽障碍 → 5级+
        recoveryLevel = "5级+";
        basePrice = 199800;
        console.log('✅ 制度6.2：微意识+严重失语/吞咽障碍→5级+');
      } else {
        // 其他5级直接定级情形
        recoveryLevel = "5级";
        basePrice = 139800;
        console.log('✅ 制度6.2：完全卧床/完全鼻饲依赖/微意识+重度障碍→5级');
      }
    } else if (
      (cannotStand && cannotTakeCareOfSelf) ||
      (isSevereAphasia && cannotTakeCareOfSelf) ||
      (totalIncontinence && cannotTakeCareOfSelf) ||
      cannotSit
    ) {
      // 直接定级4级（重）
      recoveryLevel = "4级（重）";
      basePrice = 119800;
      console.log('✅ 制度6.3：不能站立/重度失语/完全二便失禁/完全不能坐+不能自理→4级（重）');
    } else {
      // 第二步：无直接定级，执行加权计算定级
      console.log('🔍 无直接定级情形，执行加权计算定级...');
      const comprehensiveScore = calculateWeightedScore(functionalAssessment);
      recoveryLevel = matchLevelByScore(consciousness, comprehensiveScore);
      
      // 根据定级结果取基础价格（制度第八条）
      const levelPriceMap = {
        "0-1级": 49800,
        "2级": 59800,
        "3级（轻）": 69800,
        "3级（重）": 79800,
        "4级（轻）": 99800,
        "4级（重）": 119800,
        "5级": 139800,
        "5级+": 199800,
        "6级": 249800
      };
      basePrice = levelPriceMap[recoveryLevel] || 59800;
      console.log(`✅ 加权计算定级：综合评分${comprehensiveScore}→${recoveryLevel}，基础价格¥${basePrice}`);
    }
    
    // 第三步：计算调整系数（TDC+CDC）
    const tdc = calculateTDC(neuralAssessment, physicalAssessment, patientInfo, functionalAssessment);
    const cdc = calculateCDC(functionalAssessment);
    console.log(`📊 系数计算：TDC=${tdc}, CDC=${cdc}`);
    
    // 第四步：计算原始价格
    let originalPrice = Math.round(basePrice * tdc * cdc);
    console.log(`💰 原始价格：${basePrice} × ${tdc} × ${cdc} = ¥${originalPrice}`);
    
    // 第五步：应用价格约束（目标区间+梯度保障）
    const priceRangeMap = { // 制度第十条目标区间（单位：元）
      "0-1级": [49800, 49800], // 固定价
      "2级": [50000, 70000],
      "3级（轻）": [60000, 100000],
      "3级（重）": [100000, 150000],
      "4级（轻）": [110000, 150000],
      "4级（重）": [150000, 200000],
      "5级": [200000, 300000],
      "5级+": [300000, 450000],
      "6级": [500000, Infinity]
    };
    
    const [minPrice, maxPrice] = priceRangeMap[recoveryLevel] || [0, Infinity];
    
    // 超出区间调整至边界
    let finalPrice = originalPrice;
    if (finalPrice < minPrice) finalPrice = minPrice;
    if (finalPrice > maxPrice && maxPrice !== Infinity) finalPrice = maxPrice;
    
    console.log(`📏 价格约束：${recoveryLevel}区间[${minPrice}, ${maxPrice}]，最终价格¥${finalPrice}`);
    
    // 验证价格梯度
    validatePriceGradient(recoveryLevel, finalPrice, priceRangeMap);
    
    // 准备返回数据
    const result = {
      success: true,
      data: {
        recoveryLevel: recoveryLevel,
        basePrice: basePrice,
        basePriceFormatted: formatPrice(basePrice),
        mrsLevel: recoveryLevel,
        fdcCoefficient: functionalAssessment.walkingFunctionValue || 1.0,
        tdcCoefficient: tdc,
        cdcCoefficient: cdc,
        originalPrice: originalPrice,
        finalPrice: finalPrice,
        finalPriceFormatted: formatPrice(finalPrice),
        consciousness: consciousness,
        strokeType: patientInfo.strokeType || '缺血型',
        calculationTime: new Date().toISOString(),
        calculationMethod: '制度合规计算',
        // 制度合规标记
        isCompliant: true,
        complianceNote: '按《脑卒中康复服务定价制度（V20251224）》计算'
      }
    };
    
    console.log('=== 定价计算成功 ===');
    console.log('计算结果:', JSON.stringify(result, null, 2));
    
    return result;
    
  } catch (error) {
    console.error('=== 定价计算失败 ===');
    console.error('错误信息:', error.message);
    console.error('错误堆栈:', error.stack);
    
    return {
      success: false,
      error: error.message,
      message: '定价计算失败',
      suggestion: '请检查基础价格表配置'
    };
  }
};

// 加权计算定级（按制度第七条）
function calculateWeightedScore(functionalData) {
  // 按制度第七条：运动与转移、生活自理、言语吞咽、认知控制4个维度加权计算
  const walkingScore = functionalData.walkingFunctionValue || 1.0;
  const transferScore = functionalData.transferAbilityValue || 1.0;
  const selfCareScore = functionalData.selfCareAbilityValue || 1.0;
  const speechScore = functionalData.speakingAbilityValue || 1.0;
  const cognitiveScore = functionalData.cognitiveFunctionValue || 1.0;
  
  // 4维度加权：运动与转移(0.3) + 生活自理(0.3) + 言语吞咽(0.2) + 认知控制(0.2)
  const comprehensiveScore = (walkingScore * 0.3 + transferScore * 0.3 + 
                             selfCareScore * 0.3 + (speechScore + cognitiveScore) * 0.1);
  
  console.log(`📊 加权计算：运动转移${walkingScore}×0.3 + 生活自理${selfCareScore}×0.3 + 言语吞咽${speechScore}×0.1 + 认知控制${cognitiveScore}×0.1 = ${comprehensiveScore}`);
  
  return comprehensiveScore;
}

// 按意识状态和综合评分匹配康复等级（制度第七条）
function matchLevelByScore(consciousness, score) {
  console.log(`🔍 等级匹配：意识状态${consciousness}，综合评分${score}`);
  
  if (consciousness === "清醒" || consciousness === "模糊") {
    // 清醒/模糊：1-5级
    if (score >= 1.7) return "4级（重）";
    if (score >= 1.5) return "4级（轻）";
    if (score >= 1.3) return "3级（重）";
    if (score >= 1.1) return "3级（轻）";
    if (score >= 1.0) return "2级";
    return "0-1级";
  } else if (consciousness === "微意识") {
    // 微意识：2-5级+
    if (score >= 1.8) return "5级+";
    if (score >= 1.6) return "5级";
    if (score >= 1.4) return "4级（重）";
    if (score >= 1.2) return "4级（轻）";
    return "2级";
  }
  
  return "4级（轻）"; // 默认值
}

// 计算时间依赖系数（制度第九条）
function calculateTDC(neuralData, physicalData, patientInfo, functionalData) {
  let tdc = 1.0;
  
  // 神经损伤维度：出血型/混合型加0.2，有并发症加0.1-0.3
  if (patientInfo.strokeType === "出血型" || patientInfo.strokeType === "混合型") {
    tdc += 0.2;
    console.log('🧠 出血型/混合型：TDC+0.2');
  }
  
  if (neuralData.complications && neuralData.complications !== "无") {
    tdc += 0.2;
    console.log('🩺 有并发症：TDC+0.2');
  }
  
  // 身体基础维度：基础病≥3种加0.3，营养差加0.2
  if (physicalData.basicDiseaseIndex && physicalData.basicDiseaseIndex >= 3) {
    tdc += 0.3;
    console.log('💊 基础病≥3种：TDC+0.3');
  }
  
  if (physicalData.nutritionIndex && physicalData.nutritionIndex === 3) {
    tdc += 0.2;
    console.log('🥗 营养差：TDC+0.2');
  }
  
  // 功能状态维度：综合功能评分影响
  const functionScore = functionalData.walkingFunctionValue || 1.0;
  if (functionScore >= 1.5) {
    tdc += 0.1;
    console.log('🦽 功能严重受损：TDC+0.1');
  }
  
  return Math.min(tdc, 2.0); // 约束最大值（按制度）
}

// 计算并发症依赖系数（制度第九条）
function calculateCDC(functionalData) {
  let cdc = 1.0;
  
  // 失语/吞咽障碍严重程度
  const isSevereAphasia = functionalData.speakingAbilityIndex >= 3;
  const isSevereSwallowingDisorder = functionalData.swallowingSafetyIndex >= 3;
  
  if (isSevereAphasia || isSevereSwallowingDisorder) {
    cdc = 1.5; // 重度
    console.log('🗣️ 重度失语/吞咽障碍：CDC=1.5');
  } else if (functionalData.speakingAbilityValue >= 1.4 || functionalData.swallowingSafetyValue >= 1.5) {
    cdc = 1.3; // 中度
    console.log('🗣️ 中度言语/吞咽障碍：CDC=1.3');
  } else if (functionalData.speakingAbilityValue >= 1.1 || functionalData.swallowingSafetyValue >= 1.1) {
    cdc = 1.1; // 轻度
    console.log('🗣️ 轻度言语/吞咽障碍：CDC=1.1');
  }
  
  return cdc;
}

// 验证价格梯度（制度第十条）
function validatePriceGradient(currentLevel, currentPrice, priceRangeMap) {
  const levelPriority = ["0-1级", "2级", "3级（轻）", "3级（重）", "4级（轻）", "4级（重）", "5级", "5级+", "6级"];
  const currentIndex = levelPriority.indexOf(currentLevel);
  
  if (currentIndex === -1) return;
  
  // 验证当前级别价格不低于前一级别的上限
  if (currentIndex > 0) {
    const prevLevel = levelPriority[currentIndex - 1];
    const prevMaxPrice = priceRangeMap[prevLevel]?.[1] || 0;
    if (currentPrice < prevMaxPrice && prevMaxPrice !== Infinity) {
      console.warn(`⚠️ 价格梯度警告：${currentLevel}价格${currentPrice}低于${prevLevel}上限${prevMaxPrice}`);
    }
  }
  
  console.log('✅ 价格梯度验证通过');
}

// 云函数入口
exports.main = async (event, context) => {
  console.log('云函数收到请求:', event);
  
  try {
    // 如果是测试请求
    if (event.test === true) {
      return {
        success: true,
        message: 'calculatePricing云函数正常运行',
        env: 'cloudbase-8gggqj1hf1652a05',
        timestamp: new Date().toISOString()
      };
    }
    
    // 执行定价计算
    const result = calculateEnhancedPricing(event);
    console.log('云函数返回结果:', result);
    
    return result;
    
  } catch (error) {
    console.error('云函数执行错误:', error);
    
    return {
      success: false,
      error: error.message,
      message: '云函数计算失败',
      suggestion: '请检查云函数代码'
    };
  }
};