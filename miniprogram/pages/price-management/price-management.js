// pages/price-management/price-management.js
const EnhancedPriceConstraints = require('../../utils/priceConstraints');
const { calculatePricing } = require('../../utils/pricingCalculator');

Page({
  data: {
    priceHierarchy: [],
    validationResult: null,
    batchTestResults: null,
    testCases: [],
    currentTab: 'hierarchy'
  },

  onLoad() {
    this.loadPriceHierarchy();
    this.generateTestCases();
  },

  // 加载价格层级数据
  loadPriceHierarchy() {
    const hierarchy = [
      { grade: "0-1级", basePrice: 49800 },
      { grade: "2级", basePrice: 59800 },
      { grade: "3级（轻）", basePrice: 69800 },
      { grade: "3级（重）", basePrice: 110000 },
      { grade: "4级（轻）", basePrice: 115000 },
      { grade: "4级（重）", basePrice: 180000 },
      { grade: "5级", basePrice: 250000 }
    ];
    
    this.setData({
      priceHierarchy: hierarchy
    });
  },

  // 生成测试用例
  generateTestCases() {
    const testCases = [];
    
    // 清醒状态各级别测试用例
    const awakeConfigs = [
      { grade: '0-1级', basePrice: 49800, tdc: [0.8, 1.0, 1.2], cdc: [1.0, 1.0, 1.3] },
      { grade: '2级', basePrice: 59800, tdc: [0.8, 1.0, 1.2], cdc: [1.0, 1.0, 1.3] },
      { grade: '3级（轻）', basePrice: 69800, tdc: [0.8, 1.0, 1.2], cdc: [1.0, 1.0, 1.3] },
      { grade: '3级（重）', basePrice: 110000, tdc: [0.8, 1.0, 1.2], cdc: [1.0, 1.0, 1.3] },
      { grade: '4级（轻）', basePrice: 115000, tdc: [0.8, 1.0, 1.2], cdc: [1.0, 1.0, 1.3] },
      { grade: '4级（重）', basePrice: 180000, tdc: [0.8, 1.0, 1.2], cdc: [1.0, 1.0, 1.3] },
      { grade: '5级', basePrice: 250000, tdc: [0.8, 1.0, 1.2], cdc: [1.0, 1.0, 1.3] }
    ];
    
    awakeConfigs.forEach(config => {
      for (let i = 0; i < 3; i++) {
        testCases.push({
          consciousnessState: '清醒',
          mrsGrade: config.grade,
          basePrice: config.basePrice,
          tdc: config.tdc[i],
          cdc: config.cdc[i]
        });
      }
    });
    
    // 微意识和昏迷状态测试用例
    testCases.push(
      { consciousnessState: '微意识', mrsGrade: '5级+（最小意识）', basePrice: 375000, tdc: 0.8, cdc: 1.0 },
      { consciousnessState: '微意识', mrsGrade: '5级+（最小意识）', basePrice: 375000, tdc: 1.0, cdc: 1.0 },
      { consciousnessState: '微意识', mrsGrade: '5级+（最小意识）', basePrice: 375000, tdc: 1.2, cdc: 1.3 },
      { consciousnessState: '昏迷/植物状态', mrsGrade: '6级（植物状态）', basePrice: 550000, tdc: 0.8, cdc: 1.0 },
      { consciousnessState: '昏迷/植物状态', mrsGrade: '6级（植物状态）', basePrice: 550000, tdc: 1.0, cdc: 1.0 },
      { consciousnessState: '昏迷/植物状态', mrsGrade: '6级（植物状态）', basePrice: 550000, tdc: 1.2, cdc: 1.3 }
    );
    
    this.setData({ testCases });
  },

  // 运行梯度验证
  runValidation() {
    const constraints = new EnhancedPriceConstraints();
    const validationResult = constraints.validatePriceHierarchy(this.data.priceHierarchy);
    
    this.setData({ validationResult });
    
    wx.showToast({
      title: validationResult.isValid ? '验证通过' : '发现问题',
      icon: validationResult.isValid ? 'success' : 'none'
    });
  },

  // 运行批量测试
  runBatchTest() {
    const constraints = new EnhancedPriceConstraints();
    const results = [];
    
    this.data.testCases.forEach((testCase, index) => {
      const { consciousnessState, mrsGrade, basePrice, tdc, cdc } = testCase;
      
      // 计算原始价格
      const rawPrice = Math.round(basePrice * tdc * cdc);
      
      // 应用约束
      const finalPrice = constraints.applyConstraints(consciousnessState, mrsGrade, rawPrice);
      
      const adjusted = rawPrice !== finalPrice;
      
      // 检查是否在目标区间内
      let inTargetRange = true;
      let targetCheck = 'N/A';
      
      // 重点市场价格检查
      if (consciousnessState === '清醒' && ['3级（重）', '4级（重）', '5级'].includes(mrsGrade)) {
        const ranges = {
          '3级（重）': { min: 100000, max: 150000 },
          '4级（重）': { min: 150000, max: 200000 },
          '5级': { min: 200000, max: 300000 }
        };
        
        const range = ranges[mrsGrade];
        inTargetRange = finalPrice >= range.min && finalPrice <= range.max;
        targetCheck = `${range.min/10000}-${range.max/10000}万`;
      }
      
      results.push({
        id: index + 1,
        state: consciousnessState,
        grade: mrsGrade,
        basePrice: `¥${(basePrice/10000).toFixed(1)}万`,
        tdc,
        cdc,
        rawPrice: `¥${(rawPrice/10000).toFixed(1)}万`,
        finalPrice: `¥${(finalPrice/10000).toFixed(1)}万`,
        adjusted,
        inTargetRange,
        targetCheck
      });
    });
    
    this.setData({ batchTestResults: results });
    
    const passed = results.filter(r => r.inTargetRange).length;
    const passRate = ((passed / results.length) * 100).toFixed(1);
    
    wx.showToast({
      title: `测试完成，通过率${passRate}%`,
      icon: 'success'
    });
  },

  // 切换标签页
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ currentTab: tab });
  },

  // 获取通过率
  getPassRate() {
    if (!this.data.batchTestResults) return 0;
    const passed = this.data.batchTestResults.filter(r => r.inTargetRange).length;
    return ((passed / this.data.batchTestResults.length) * 100).toFixed(1);
  },

  // 格式化价格
  formatPrice(price) {
    return '¥' + (parseFloat(price.replace(/[^0-9.]/g, ''))).toFixed(1) + '万';
  }
});