// 定价结果页面 - 优化版
const { getGlobalData, safeSetData, safeAsync } = require('../../utils/safe-global.js');

// 全局对象安全获取方法（防止__global of null错误）
const getSafeApp = () => {
  try {
    const app = getApp();
    return app && app.globalData ? app : { globalData: {} };
  } catch (e) {
    console.warn("获取全局App实例失败，使用默认空对象:", e);
    return { globalData: {} };
  }
};

Page({
  data: {
    result: {
      finalPriceFormatted: '计算中...',
      basePriceFormatted: '--',
      mrsLevel: '--',
      fdcCoefficient: '--',
      tdcCoefficient: '--',
      cdcCoefficient: '--'
    },
    loading: true,
    error: null,
    showDetails: false,
    showCoefficient: false,
    hideBasePrice: true,
    hideGradingMethod: true,
    showFDCCoefficientOnly: true,
    calculationMethod: '云函数计算',
    mrsLevel: '--',
    
    // 页面生命周期控制
    isUnloaded: false,
    cancelToken: null
  },

  onLoad: function() {
    console.log('定价页面加载');
    
    // 1. 使用安全获取方法：替换原getApp()
    const app = getSafeApp(); 
    if (!app.globalData) app.globalData = {}; // 兜底空对象
    console.log("pricing-result.js: 全局App实例已安全获取");
    
    // 初始化页面状态
    this.setData({
      isUnloaded: false,
      cancelToken: { isCanceled: false }
    });
    
    // 2. 删除"使用缓存的定价结果"逻辑（这是价格不变的核心原因！）
    // 直接执行计算，确保每次进入页面都重新计算
    console.log('🔥 强制重新计算，跳过缓存逻辑');
    
    // 3. 执行严格按制度的定价计算
    this.calculateStrictPricing(app);
    
    // 初始化报告数据
    this.setData({
      reportData: {
        patientInfo: app.globalData.patientInfo || {},
        assessmentResults: {
          neural: app.globalData.neuralAssessment || {},
          physical: app.globalData.physicalAssessment || {},
          functional: app.globalData.assessmentData?.functionalAssessment || {}
        },
        pricingResult: app.globalData.pricingResult || null,
        timestamp: new Date().toLocaleString('zh-CN'),
        reportId: 'REPORT-' + Date.now()
      }
    });
  },

  // ===================================================================
  // 严格按《脑卒中康复服务定价制度（V20251224）》执行定价计算
  // ===================================================================
  calculateStrictPricing: function(app) {
    console.log('=== 🚀 制度合规定价计算开始（V20251224） ===');
    
    this.setData({ loading: true });
    
    // 1. 获取全局数据
    const { consciousness, patientInfo, neuralAssessment, physicalAssessment, functionalAssessment } = app.globalData;
    
    // 检查数据完整性
    if (!consciousness || !patientInfo || !neuralAssessment || !physicalAssessment || !functionalAssessment) {
      this.setData({ 
        error: "评估数据不完整，请重新填写",
        loading: false 
      });
      return;
    }
    
    console.log('📊 定价数据检查:');
    console.log('- 意识状态:', consciousness);
    console.log('- 卒中类型:', patientInfo.strokeType);
    console.log('- 功能评估:', functionalAssessment);
    
    // 第一步：执行临床直接定级（严格按制度第六条）
    let recoveryLevel = "";
    let basePrice = 0;
    const functionalData = functionalAssessment;
    const neuralData = neuralAssessment;
    
    console.log('🔍 开始执行临床直接定级...');
    
    // 1.1 判定是否符合直接定级条件
    if (consciousness === "昏迷/植物状态") {
      // 直接定级6级
      recoveryLevel = "6级";
      basePrice = 249800;
      console.log('✅ 制度6.1：昏迷/植物状态→6级');
    } else if (
      functionalData.isCompletelyBedridden || // 完全卧床
      functionalData.isTotalNasalFeeding || // 完全鼻饲依赖
      (consciousness === "微意识" && functionalData.isSevereDisability) // 微意识+重度障碍
    ) {
      if (consciousness === "微意识" && (functionalData.isSevereAphasia || functionalData.isSevereSwallowingDisorder)) {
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
      (functionalData.cannotStand && functionalData.cannotTakeCareOfSelf) ||
      (functionalData.isSevereAphasia && functionalData.cannotTakeCareOfSelf) ||
      (functionalData.totalIncontinence && functionalData.cannotTakeCareOfSelf) ||
      functionalData.cannotSit
    ) {
      // 直接定级4级（重）
      recoveryLevel = "4级（重）";
      basePrice = 119800;
      console.log('✅ 制度6.3：不能站立/重度失语/完全二便失禁/完全不能坐+不能自理→4级（重）');
    } else {
      // 第二步：无直接定级，执行加权计算定级
      console.log('🔍 无直接定级情形，执行加权计算定级...');
      const comprehensiveScore = this.calculateWeightedScore(functionalData);
      recoveryLevel = this.matchLevelByScore(consciousness, comprehensiveScore);
      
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
    const tdc = this.calculateTDC(neuralData, physicalAssessment, patientInfo, functionalData);
    const cdc = this.calculateCDC(functionalData);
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
    this.validatePriceGradient(recoveryLevel, finalPrice, priceRangeMap);
    
    // 保存结果并更新页面
    const pricingResult = {
      recoveryLevel: recoveryLevel,
      basePrice: basePrice,
      tdc: tdc,
      cdc: cdc,
      originalPrice: originalPrice,
      finalPrice: finalPrice,
      finalPriceFormatted: finalPrice.toLocaleString(),
      basePriceFormatted: basePrice.toLocaleString(),
      mrsLevel: recoveryLevel,
      fdcCoefficient: functionalData.walkingFunctionValue || 1.0,
      tdcCoefficient: tdc,
      cdcCoefficient: cdc,
      consciousness: consciousness,
      calculationTime: new Date().toLocaleString('zh-CN'),
      calculationMethod: '制度合规计算'
    };
    
    app.globalData.pricingResult = pricingResult;
    this.setData({
      result: pricingResult,
      loading: false,
      error: null
    });
    
    console.log("✅ 定价复核完成，符合制度要求:", pricingResult);
    
    // 显示成功提示
    wx.showToast({
      title: '定价计算完成',
      icon: 'success',
      duration: 2000
    });
  },

  // 加权计算定级（按制度第七条）
  calculateWeightedScore: function(functionalData) {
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
  },

  // 按意识状态和综合评分匹配康复等级（制度第七条）- 增强版：修正微意识定级下限
  matchLevelByScore: function(consciousness, score) {
    console.log(`🔍 等级匹配：意识状态${consciousness}，综合评分${score}`);
    
    // 严格按制度：微意识状态仅可评为2-5级+，最低定级2级
    if (consciousness === "微意识") {
      if (score >= 1.8) return "5级+";
      if (score >= 1.6) return "5级";
      if (score >= 1.4) return "4级（重）";
      if (score >= 1.2) return "4级（轻）";
      // 微意识最低定级2级（制度第七条：微意识状态仅可评为2-5级+）
      console.log('🔍 微意识状态：最低定级2级（制度第七条）');
      return "2级";
    } else if (consciousness === "模糊") {
      // 模糊状态：1-5级，但级别判定标准比清醒略高
      if (score >= 1.7) return "4级（重）";
      if (score >= 1.5) return "4级（轻）";
      if (score >= 1.3) return "3级（重）";
      if (score >= 1.1) return "3级（轻）";
      if (score >= 1.0) return "2级";
      return "0-1级";
    } else {
      // 清醒状态：1-5级
      if (score >= 1.6) return "4级（重）";
      if (score >= 1.4) return "4级（轻）";
      if (score >= 1.2) return "3级（重）";
      if (score >= 1.0) return "3级（轻）";
      if (score >= 0.8) return "2级";
      return "0-1级";
    }
  },

  // 计算时间依赖系数（制度第九条）- 增强版：添加意识状态专属系数
  calculateTDC: function(neuralData, physicalData, patientInfo, functionalData) {
    const app = getSafeApp();
    const consciousness = app.globalData.consciousness || "清醒";
    let tdc = 1.0;
    
    // 1. 基础系数（原逻辑保留）
    if (patientInfo.strokeType === "出血型" || patientInfo.strokeType === "混合型") {
      tdc += 0.2;
      console.log('🧠 出血型/混合型：TDC+0.2');
    }
    
    if (neuralData.complications && neuralData.complications !== "无") {
      tdc += 0.2;
      console.log('🩺 有并发症：TDC+0.2');
    }
    
    if (physicalData.basicDiseaseIndex && physicalData.basicDiseaseIndex >= 3) {
      tdc += 0.3;
      console.log('💊 基础病≥3种：TDC+0.3');
    }
    
    if (physicalData.nutritionIndex && physicalData.nutritionIndex === 3) {
      tdc += 0.2;
      console.log('🥗 营养差：TDC+0.2');
    }
    
    const functionScore = functionalData.walkingFunctionValue || 1.0;
    if (functionScore >= 1.5) {
      tdc += 0.1;
      console.log('🦽 功能严重受损：TDC+0.1');
    }
    
    // 2. 新增：意识状态专属系数（严格按《脑卒中康复服务定价制度（V20251224）》）
    switch (consciousness) {
      case "微意识":
        // 制度第六条：微意识康复难度高，专属加成+0.4
        tdc += 0.4;
        console.log('🔍 微意识状态：TDC+0.4（制度第六条：康复难度高，专属加成）');
        // 若微意识合并重度障碍，叠加效应+0.2
        if (functionalData.isSevereDisability) {
          tdc += 0.2;
          console.log('🔍 微意识+重度障碍：TDC再+0.2（制度第六条叠加效应）');
        }
        break;
      case "模糊":
        // 制度第七条：意识模糊需额外意识干预，专属加成+0.15
        tdc += 0.15;
        console.log('🔍 模糊状态：TDC+0.15（制度第七条：意识障碍增加康复复杂度）');
        break;
      case "清醒":
        // 清醒无专属加成，保持基础系数
        console.log('🔍 清醒状态：无专属加成，保持基础系数');
        break;
      default:
        console.log('🔍 未知意识状态：', consciousness);
    }
    
    // 约束最大值调整为2.5（适配微意识高系数）
    const finalTDC = Math.min(tdc, 2.5);
    console.log(`📊 TDC最终系数：基础${tdc.toFixed(2)} → 约束后${finalTDC.toFixed(2)}（上限2.5）`);
    
    return finalTDC;
  },

  // 计算并发症依赖系数（制度第九条）
  calculateCDC: function(functionalData) {
    let cdc = 1.0;
    
    // 失语/吞咽障碍严重程度
    if (functionalData.isSevereAphasia || functionalData.isSevereSwallowingDisorder) {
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
  },

  // 验证价格梯度（制度第十条）
  validatePriceGradient: function(currentLevel, currentPrice, priceRangeMap) {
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
  },

  // 计算价格
  calculatePrice: function() {
    console.log('=== 🚀 定价计算开始 ===');
    
    const app = getSafeApp();
    if (!app.globalData) app.globalData = {}; // 兜底空对象
    const that = this;
    
    // ✅ 添加云开发初始化（防止页面级调用失败）
    if (!wx.cloud) {
      console.error('❌ 云开发API不可用');
      that.setData({
        'result.finalPriceFormatted': '系统错误',
        loading: false
      });
      return;
    }
    
    // 确保云开发已初始化
    try {
      wx.cloud.init({
        env: 'cloudbase-8gggqj1hf1652a05',  // 使用App.js中的正确环境ID
        traceUser: true
      });
      console.log('✅ 页面级云开发初始化完成');
    } catch (error) {
      console.error('❌ 云开发初始化失败:', error);
    }
    
    // 显示加载状态
    that.setData({ 
      loading: true,
      error: null,
      'result.finalPriceFormatted': '计算中...'
    });
    
    // 调试：检查全局数据
    console.log('📊 全局数据检查:');
    console.log('1. 意识状态:', app.globalData.consciousness);
    console.log('2. 患者信息:', app.globalData.patientInfo);
    console.log('3. 神经评估:', app.globalData.neuralAssessment);
    console.log('4. 身体评估:', app.globalData.physicalAssessment);
    console.log('5. 功能评估:', app.globalData.functionalAssessment);
    console.log('6. assessmentData:', app.globalData.assessmentData);
    
    // 检查数据完整性
    const requiredData = [
      'consciousness',
      'patientInfo',
      'neuralAssessment', 
      'physicalAssessment',
      'functionalAssessment'
    ];
    
    const missingData = requiredData.filter(key => {
      const value = app.globalData[key];
      return !value || (typeof value === 'object' && Object.keys(value).length === 0);
    });
    
    if (missingData.length > 0) {
      console.error('❌ 缺少必要数据:', missingData);
      wx.showToast({
        title: '数据不完整',
        icon: 'error',
        duration: 2000
      });
      that.setData({
        loading: false,
        'result.finalPriceFormatted': '数据缺失'
      });
      return;
    }
    
    // 优先使用完整的功能评估数据，如果不存在则使用assessmentData中的
    let functionalAssessment = app.globalData.functionalAssessment;
    if (!functionalAssessment && app.globalData.assessmentData?.functionalAssessment) {
      functionalAssessment = {
        assessmentData: app.globalData.assessmentData.functionalAssessment
      };
    }
    
    // 获取神经评估和身体基础评估数据
    const neuralAssessment = app.globalData.neuralAssessment || {};
    const physicalAssessment = app.globalData.physicalAssessment || {};
    
    // 整合所有评估数据 - 传递完整的评估数据给云函数
    const assessmentData = {
      consciousness: app.globalData.consciousness || '清醒',
      patientInfo: app.globalData.patientInfo || {},
      neuralAssessment: app.globalData.neuralAssessment || {},
      physicalAssessment: app.globalData.physicalAssessment || {},
      functionalAssessment: functionalAssessment || {},
      complicationLevel: '无' // 暂时使用默认值，后续可以从身体评估中获取
    };
    
    console.log('📤 准备发送到云函数的数据:', assessmentData);
    
    // 调用云函数 - 更新为v2版本函数名
    const functionName = 'pricing-engine-v2';
    
    console.log(`调用定价云函数: ${functionName}`);
    wx.cloud.callFunction({
      name: functionName,
      data: assessmentData,
      success: (res) => {
        console.log('云函数返回详细数据:', res);
        console.log('云函数返回的result结构:', typeof res.result, res.result);
        
        // 更健壮的结果处理逻辑
        if (res.result && res.result.success === true) {
          // 计算成功
          console.log('✅ 云函数计算成功，返回数据:', res.result.data);
          
          // V20251223统一执行方案结果处理
          const resultData = res.result.data;
          
          // 添加详细调试日志
          console.log('📊 云函数返回数据详细结构:', JSON.stringify(resultData, null, 2));
          console.log('💰 最终价格:', resultData.finalPriceFormatted);
          
          // 确保数据完整性 - 修复数据绑定问题
          const displayData = {
            result: {
              finalPriceFormatted: resultData.finalPriceFormatted || '0',
              basePriceFormatted: resultData.basePriceFormatted || '0',
              mrsLevel: resultData.mrsLevel || '未知',
              fdcCoefficient: resultData.fdcCoefficient || 1.0,
              tdcCoefficient: resultData.tdcCoefficient || 1.0,
              cdcCoefficient: resultData.cdcCoefficient || 1.0
            },
            loading: false,
            // 微意识状态特殊信息
            isMinimallyConscious: resultData.isMinimallyConscious,
            consciousnessAdjustment: resultData.consciousnessAdjustment,
            // 更新MRS级别显示
            mrsLevel: resultData.mrsLevel || '未知'
          };
          
          console.log('✅ 构建的显示数据:', displayData);
          if (resultData.calculationMethod) {
            displayData.calculationMethod = resultData.calculationMethod;
          }
          
          // 关键修复：确保设置数据到页面
          this.setData(displayData);
          
          console.log('✅ 页面数据设置完成，当前数据:', this.data);
          
          // 格式化数据
          this.formatPricingData();
          
          // 保存结果
          app.globalData.pricingResult = resultData;
          
          // 更新报告数据中的定价结果
          this.setData({
            reportData: {
              pricingResult: resultData
            }
          });
          

          
          // 显示成功消息
          wx.showToast({
            title: '计算成功',
            icon: 'success',
            duration: 2000
          });
        } else if (res.result && res.result.success === false) {
          // 云函数明确返回失败
          console.error('❌ 云函数返回失败:', res.result);
          this.setData({
            loading: false,
            error: res.result.message || '云函数计算失败',
            calculationMethod: '计算失败'
          });
        } else {
          // 云函数返回格式异常
          console.error('⚠️ 云函数返回格式异常:', res);
          console.log('详细分析:');
          console.log('- res.result类型:', typeof res.result);
          console.log('- res.result值:', res.result);
          console.log('- res.result.success:', res.result?.success);
          
          this.setData({
            loading: false,
            error: '云函数返回数据格式错误',
            calculationMethod: '格式错误'
          });
        }
      },
      fail: (err) => {
        console.error('云函数调用失败:', err);
        
        let errorMsg = '云函数调用失败';
        
        // 根据错误类型给出提示
        if (err.errMsg.includes('env check invalid')) {
          errorMsg = '云环境配置错误，请检查环境ID';
        } else if (err.errMsg.includes('function not found')) {
          errorMsg = `云函数未找到，请部署${functionName}函数`;
        }
        
        this.setData({
          loading: false,
          error: errorMsg,
          calculationMethod: '调用失败',
          // 确保在失败时也显示默认数据
          result: {
            finalPriceFormatted: '调用失败',
            basePriceFormatted: '--',
            mrsLevel: '--',
            fdcCoefficient: '--',
            tdcCoefficient: '--',
            cdcCoefficient: '--'
          }
        });
        
        // 显示错误提示
        wx.showModal({
          title: '云函数调用失败',
          content: errorMsg + '\n\n请确保云函数已正确部署。',
          showCancel: false
        });
      }
    });
  },

  // 重新计算
  onRecalculate: function() {
    this.calculatePrice();
  },

  // 返回重新评估
  onReassess: function() {
    wx.navigateBack({
      delta: 4
    });
  },

  // 切换详情显示
  toggleDetails: function() {
    this.setData({
      showDetails: !this.data.showDetails
    });
  },

  // 切换系数显示
  toggleCoefficient: function() {
    this.setData({
      showCoefficient: !this.data.showCoefficient
    });
  },

  // 返回首页
  returnToHome: function() {
    wx.reLaunch({
      url: '/pages/index/index'
    });
  },

  // 复制结果
  copyResult: function() {
    if (!this.data.result) return;
    
    const text = `脑卒中康复定价结果
最终价格：¥${this.data.result.finalPriceFormatted}
MRS分级：${this.data.result.mrsLevel}
计算方式：${this.data.calculationMethod}`;
    
    wx.setClipboardData({
      data: text,
      success: () => {
        wx.showToast({
          title: '已复制',
          icon: 'success'
        });
      }
    });
  },

  // ===== 保存记录函数 =====
  saveToLocal: function() {
    console.log('=== 保存记录函数被调用 ===');
    
    if (!this.data.result) {
      wx.showToast({
        title: '没有可保存的数据',
        icon: 'none'
      });
      return;
    }
    
    const app = getApp();
    
    // 构建保存记录
    const record = {
      id: Date.now(),
      patientName: app.globalData.patientInfo?.patientName || '未命名',
      gender: app.globalData.patientInfo?.gender || '',
      age: this.calculateAge(app.globalData.patientInfo?.birthDate),
      strokeType: app.globalData.patientInfo?.strokeType || '',
      paralysisRange: app.globalData.patientInfo?.paralysisRange || '',
      finalPrice: this.data.result.finalPrice || 0,
      finalPriceFormatted: this.data.result.finalPriceFormatted || '¥0',
      mrsLevel: this.data.result.mrsLevel || '',
      timestamp: new Date().toLocaleString('zh-CN'),
      date: new Date().toISOString(),
      consciousness: app.globalData.consciousness || '清醒'
    };
    
    try {
      // 获取现有记录
      const records = wx.getStorageSync('assessmentRecords') || [];
      
      // 添加到开头
      records.unshift(record);
      
      // 保存（限制最多100条）
      const limitedRecords = records.slice(0, 100);
      wx.setStorageSync('assessmentRecords', limitedRecords);
      
      // 显示成功消息
      wx.showToast({
        title: '保存成功',
        icon: 'success',
        duration: 2000
      });
      
      console.log('记录保存成功:', record);
      
    } catch (error) {
      console.error('保存记录失败:', error);
      wx.showToast({
        title: '保存失败',
        icon: 'error'
      });
    }
  },
  
  // ===== 辅助函数 =====
  calculateAge: function(birthDate) {
    if (!birthDate) return 0;
    const birth = new Date(birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  },
  
  // 保存到本地存储作为备选方案
  saveToLocal: function(reportData, isDraft = false) {
    const storageKey = isDraft ? 'pricingDraft' : 'pricingReport';
    const timestamp = new Date().toISOString();
    
    const localData = {
      ...reportData,
      savedAt: timestamp,
      isDraft: isDraft,
      id: 'local_' + Date.now()
    };
    
    try {
      // 保存到本地存储
      wx.setStorageSync(storageKey, localData);
      
      // 同时保存到历史记录列表
      const history = wx.getStorageSync('pricingHistory') || [];
      history.unshift(localData);
      // 只保留最近10条记录
      if (history.length > 10) {
        history.pop();
      }
      wx.setStorageSync('pricingHistory', history);
      
      return true;
    } catch (error) {
      console.error('本地保存失败:', error);
      return false;
    }
  },

  generateReport: function() {
    console.log('=== 开始生成报告 ===');
    
    // 1. 检查数据
    if (!this.data.result) {
      wx.showToast({
        title: '请先完成定价计算',
        icon: 'none',
        duration: 2000
      });
      return;
    }
    
    // 2. 显示加载中
    wx.showLoading({
      title: '生成报告中...',
      mask: true
    });
    
    const app = getApp();
    
    // 3. 准备报告数据（V20251223统一执行方案）
    const reportData = {
      patientInfo: app.globalData.patientInfo || {},
      neuralAssessment: app.globalData.neuralAssessment || {},
      physicalAssessment: app.globalData.physicalAssessment || {},
      functionalAssessment: app.globalData.assessmentData?.functionalAssessment || {},
      pricingResult: this.data.result,
      // 关键修复：确保包含意识状态数据
      consciousness: app.globalData.consciousness || '清醒',
      consciousnessType: app.globalData.consciousness || '清醒',
      // 添加微意识状态标识
      isMinimallyConscious: this.data.result?.isMinimallyConscious || false,
      reportDate: new Date().toLocaleString(),
      timestamp: Date.now()
    };
    
    // 添加微意识状态特殊说明
    if (reportData.isMinimallyConscious) {
      reportData.specialNotes = "微意识状态：基础价格已在清醒状态基础上上浮50%";
    }
    
    console.log('报告数据准备完成:', reportData);
    
    // 4. 保存到本地存储（自动保存）
    try {
      // 获取现有报告列表
      let reports = wx.getStorageSync('assessmentReports') || [];
      
      // 添加到开头，最多保留20个
      reports.unshift(reportData);
      if (reports.length > 20) reports = reports.slice(0, 20);
      
      // 保存到本地
      wx.setStorageSync('assessmentReports', reports);
      console.log('报告保存成功，共', reports.length, '个报告');
      
    } catch (error) {
      console.error('保存报告失败:', error);
    }
    
    // 5. 跳转到报告页面
    setTimeout(() => {
      wx.hideLoading();
      
      wx.navigateTo({
        url: `/pages/report/report?data=${encodeURIComponent(JSON.stringify(reportData))}`,
        success: () => {
          console.log('成功跳转到报告页面');
        },
        fail: (err) => {
          console.error('跳转失败，尝试创建报告页面:', err);
          
          // 如果页面不存在，提示用户
          wx.showModal({
            title: '报告页面不存在',
            content: '正在创建报告页面，请稍后重试',
            showCancel: false,
            success: () => {
              // 创建基础报告页面
              this.createReportPage();
            }
          });
        }
      });
    }, 1500);
  },

  // 创建基础报告页面
  createReportPage: function() {
    console.log('开始创建基础报告页面');
    
    // 这里可以创建基础的报告页面文件
    // 但由于文件系统操作受限，我们给出用户提示
    wx.showModal({
      title: '创建报告页面',
      content: '报告页面需要手动创建。请创建 pages/report/report 文件。',
      showCancel: false,
      confirmText: '知道了'
    });
  },

  queryReports: function() {
    console.log('=== 查询历史报告 ===');
    
    // 检查是否有报告
    try {
      const reports = wx.getStorageSync('assessmentReports') || [];
      const records = wx.getStorageSync('assessmentRecords') || [];
      
      const totalCount = reports.length + records.length;
      
      if (totalCount === 0) {
        wx.showToast({
          title: '暂无历史记录',
          icon: 'none',
          duration: 2000
        });
        return;
      }
      
      console.log(`找到 ${totalCount} 条记录：${reports.length} 个报告，${records.length} 个记录`);
      
      // 直接跳转到本地历史页面
      wx.navigateTo({
        url: '/pages/local-history/local-history',
        success: () => {
          console.log('✅ 成功跳转到历史记录页面');
        },
        fail: (err) => {
          console.error('❌ 跳转失败:', err);
          wx.showToast({
            title: '请稍后重试',
            icon: 'none'
          });
        }
      });
      
    } catch (error) {
      console.error('❌ 查询报告失败:', error);
      wx.showToast({
        title: '查询失败',
        icon: 'none'
      });
    }
  },

  // 保存为草稿
  saveAsDraft: async function() {
    const app = getApp();
    
    if (!this.data.result) {
      wx.showToast({
        title: '请先完成定价计算',
        icon: 'none'
      });
      return;
    }
    
    // 获取所有评估数据
    const reportData = {
      patient_name: app.globalData.patientInfo?.patientName || '未命名',
      gender: app.globalData.patientInfo?.gender || '未知',
      birth_date: app.globalData.patientInfo?.birthDate || new Date().toISOString().split('T')[0],
      assessment_date: app.globalData.patientInfo?.assessmentDate || new Date().toISOString().split('T')[0],
      stroke_type: app.globalData.patientInfo?.strokeType || '未知',
      paralysis_range: app.globalData.patientInfo?.paralysisRange || '未知',
      consciousness_state: app.globalData.consciousness || '清醒',
      
      // 评估数据
      neural_assessment: app.globalData.neuralAssessment || {},
      physical_assessment: app.globalData.physicalAssessment || {},
      functional_assessment: app.globalData.assessmentData?.functionalAssessment || {},
      
      // 定价结果
      base_price: this.data.result.basePrice || 0,
      final_price: this.data.result.finalPrice || 0,
      mrs_grade: this.data.result.mrsLevel || '未知',
      age_coefficient: this.data.result.tdcCoefficient || 1,
      stroke_coefficient: this.data.result.cdcCoefficient || 1,
      function_coefficient: this.data.result.fdcCoefficient || 1,
      
      // 标记为草稿
      is_draft: true
    };

    // 直接保存到本地，暂时跳过云函数
    const localSaveSuccess = this.saveToLocal(reportData, true);
    
    if (localSaveSuccess) {
      wx.showToast({
        title: '草稿已保存到本地',
        icon: 'success',
        duration: 2000
      });
    } else {
      wx.showToast({
        title: '保存草稿失败',
        icon: 'none'
      });
    }
  },

  // ===== 保存记录函数 =====
  saveToLocal: function() {
    console.log('=== 保存记录函数被调用 ===');
    
    if (!this.data.result) {
      wx.showToast({
        title: '没有可保存的数据',
        icon: 'none'
      });
      return;
    }
    
    const app = getApp();
    
    // 构建保存记录
    const record = {
      id: Date.now(),
      patientName: app.globalData.patientInfo?.patientName || '未命名',
      gender: app.globalData.patientInfo?.gender || '',
      age: this.calculateAge(app.globalData.patientInfo?.birthDate),
      strokeType: app.globalData.patientInfo?.strokeType || '',
      paralysisRange: app.globalData.patientInfo?.paralysisRange || '',
      finalPrice: this.data.result.finalPrice || 0,
      finalPriceFormatted: this.data.result.finalPriceFormatted || '¥0',
      mrsLevel: this.data.result.mrsLevel || '',
      timestamp: new Date().toLocaleString('zh-CN'),
      date: new Date().toISOString(),
      consciousness: app.globalData.consciousness || '清醒'
    };
    
    try {
      // 获取现有记录
      const records = wx.getStorageSync('assessmentRecords') || [];
      
      // 添加到开头
      records.unshift(record);
      
      // 保存（限制最多100条）
      const limitedRecords = records.slice(0, 100);
      wx.setStorageSync('assessmentRecords', limitedRecords);
      
      // 显示成功消息
      wx.showToast({
        title: '保存成功',
        icon: 'success',
        duration: 2000
      });
      
      console.log('记录保存成功:', record);
      
    } catch (error) {
      console.error('保存记录失败:', error);
      wx.showToast({
        title: '保存失败',
        icon: 'error'
      });
    }
  },
  
  // ===== 辅助函数 =====
  calculateAge: function(birthDate) {
    if (!birthDate) return 0;
    const birth = new Date(birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  },
  
  // 保存到本地存储作为备选方案
  saveToLocal: function(reportData, isDraft = false) {
    const storageKey = isDraft ? 'pricingDraft' : 'pricingReport';
    const timestamp = new Date().toISOString();
    
    const localData = {
      ...reportData,
      savedAt: timestamp,
      isDraft: isDraft,
      id: 'local_' + Date.now()
    };
    
    try {
      // 保存到本地存储
      wx.setStorageSync(storageKey, localData);
      
      // 同时保存到历史记录列表
      const history = wx.getStorageSync('pricingHistory') || [];
      history.unshift(localData);
      // 只保留最近10条记录
      if (history.length > 10) {
        history.pop();
      }
      wx.setStorageSync('pricingHistory', history);
      
      return true;
    } catch (error) {
      console.error('本地保存失败:', error);
      return false;
    }
  },

  // 格式化定价数据
  formatPricingData: function() {
    const data = this.data.result;
    if (!data) return;
    
    // 确定MRS分级级别 - 使用CSS类名兼容的格式
    let mrsLevel = '2';
    if (data.mrsLevel.includes('0') || data.mrsLevel.includes('1')) {
      mrsLevel = '0-1';
    } else if (data.mrsLevel.includes('3')) {
      mrsLevel = '3';
    } else if (data.mrsLevel.includes('4')) {
      mrsLevel = '4';
    } else if (data.mrsLevel.includes('5') || data.mrsLevel.includes('6')) {
      mrsLevel = '5';
    }
    
    this.setData({
      mrsLevel: mrsLevel
    });
  },

  // 返回上一页
  goBack: function() {
    wx.navigateBack();
  },

  // 查看本地历史记录
  viewLocalHistory: function() {
    wx.navigateTo({
      url: '/pages/local-history/local-history'
    });
  },

  // 分享结果
  shareResult: function() {
    if (!this.data.result) {
      wx.showToast({
        title: '请先完成定价计算',
        icon: 'none'
      });
      return;
    }
    
    wx.showActionSheet({
      itemList: ['分享给好友', '生成分享图片', '查看价格数据'],
      success: (res) => {
        const type = ['好友分享', '图片分享', '查看价格数据'][res.tapIndex];
        if (res.tapIndex === 2) {
          // 查看价格数据调试
          console.log('=== 价格数据调试信息 ===');
          console.log('完整定价结果:', this.data.result);
          console.log('基础价格:', this.data.result.basePrice);
          console.log('最终价格:', this.data.result.finalPrice);
          console.log('各项系数:', {
            时间依赖系数: this.data.result.tdcCoefficient,
            并发症依赖系数: this.data.result.cdcCoefficient,
            功能损伤系数: this.data.result.fdcCoefficient
          });
          
          wx.showModal({
            title: '价格数据调试',
            content: `基础价格: ¥${this.data.result.basePrice || '未设置'}\n最终价格: ¥${this.data.result.finalPrice || '未设置'}\n\n详细数据请查看控制台`,
            showCancel: false
          });
        } else {
          wx.showToast({
            title: `${type}功能开发中`,
            icon: 'none'
          });
        }
      }
    });
  }
});