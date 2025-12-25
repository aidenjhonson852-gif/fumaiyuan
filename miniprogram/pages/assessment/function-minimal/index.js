// pages/assessment/function-minimal/index.js
// 使用统一配置加载器
const { getConfig } = require('../../../utils/config-loader.js');

Page({
  data: {
    consciousness: '',
    assessmentItems: [],
    currentIndex: 0,
    scores: {},
    isCompleted: false,
    fdcCoefficient: 0,
    priceResult: null,
    debugInfo: '页面未加载'
  },
  
  onLoad(options) {
    console.log('========== 昏迷状态页面加载 ==========');
    console.log('参数options:', options);
    
    // 获取意识状态
    const consciousness = options.consciousness || '昏迷/植物状态';
    console.log('意识状态:', consciousness);
    
    try {
      // 使用统一配置加载器
      const config = getConfig();
      console.log('✅ 配置文件加载成功！');
      console.log('配置内容:', config);
      
      const items = config[consciousness]?.assessmentItems || [];
      console.log('评估项数量:', items.length);
      console.log('评估项:', items);
      
      this.setData({
        consciousness,
        assessmentItems: items,
        debugInfo: `加载成功: ${items.length}个评估项`
      });
      
    } catch (error) {
      console.error('❌ 配置文件加载失败:', error);
      
      // 提供默认值
      this.setData({
        consciousness,
        assessmentItems: ['躯干控制', '站立平衡', '肢体感觉', '吞咽安全', '面部功能', '转移能力'],
        debugInfo: '使用默认值（6项）'
      });
    }
    
    console.log('页面data:', this.data);
    console.log('========== 页面加载完成 ==========');
  },

  // 选择评分
  selectOption(e) {
    const { value } = e.currentTarget.dataset;
    const { scores, currentIndex, assessmentItems } = this.data;
    
    const currentItem = assessmentItems[currentIndex];
    scores[currentItem] = parseFloat(value);
    
    this.setData({
      scores
    });
    
    setTimeout(() => {
      this.goToNextItem();
    }, 300);
  },

  // 下一项
  goToNextItem() {
    const { currentIndex, assessmentItems } = this.data;
    
    if (currentIndex < assessmentItems.length - 1) {
      this.setData({
        currentIndex: currentIndex + 1
      });
    } else {
      this.completeAssessment();
    }
  },

  // 上一项
  goToPrev() {
    const { currentIndex } = this.data;
    
    if (currentIndex > 0) {
      this.setData({
        currentIndex: currentIndex - 1
      });
    }
  },

  // 完成评估
  completeAssessment() {
    console.log('=== 开始完成评估 ===');
    console.log('当前数据:', {
      consciousness: this.data.consciousness,
      scores: this.data.scores,
      assessmentItems: this.data.assessmentItems
    });
    
    const { scores, assessmentItems, consciousness } = this.data;
    
    // 检查是否所有项都已评分
    const allScored = assessmentItems.every(item => scores[item] !== undefined);
    console.log('评分检查:', {
      allScored,
      missingItems: assessmentItems.filter(item => scores[item] === undefined)
    });
    
    if (!allScored) {
      wx.showToast({
        title: '请完成所有评估项',
        icon: 'none'
      });
      return;
    }
    
    // 计算价格
    try {
      console.log('开始加载价格计算器...');
      const priceCalculator = require('../../../utils/priceCalculator.js');
      console.log('✅ 价格计算器加载成功');
      
      const assessmentData = {
        consciousness,
        functionScores: scores,
        patientInfo: {
          age: 65,
          illnessDuration: 3,
          familySupport: '良好'
        }
      };
      
      console.log('开始计算价格，数据:', assessmentData);
      const result = priceCalculator.calculateCompletePrice(assessmentData);
      console.log('✅ 价格计算完成:', result);
      
      this.setData({
        isCompleted: true,
        priceResult: result,
        fdcCoefficient: result.coefficients.functionState
      });
      
      console.log('✅ 评估完成，数据已设置');
    } catch (error) {
      console.error('❌ 价格计算失败:', error);
      wx.showToast({
        title: '价格计算失败',
        icon: 'none'
      });
    }
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  }
});