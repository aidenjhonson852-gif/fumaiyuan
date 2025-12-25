// pages/assessment/function/index.js
const CONSCIOUSNESS_CONFIG = require('../../../config/consciousnessConfig');
const priceCalculator = require('../../../utils/priceCalculator.js');

Page({
  data: {
    consciousness: '', // 意识状态
    assessmentItems: [], // 当前需要评估的项目
    weights: {}, // 权重配置
    currentItemIndex: 0, // 当前评估项索引
    scores: {}, // 存储评分
    fdcCoefficient: 0, // FDC系数
    isCompleted: false // 是否完成评估
  },
  
  onLoad(options) {
    console.log('=== 功能评估页面开始加载 ===');
    console.log('传入参数:', options);
    console.log('全局数据:', getApp().globalData);
    
    // 1. 获取选择的意识状态
    const consciousness = options.consciousness || getApp().globalData.consciousness || '清醒';
    console.log('使用的意识状态:', consciousness);
    
    // 2. 根据意识状态获取评估项
    const config = CONSCIOUSNESS_CONFIG[consciousness];
    console.log('获取到的配置:', config);
    
    if (!config) {
      console.error('❌ 意识状态配置错误:', consciousness);
      console.error('可用的意识状态:', Object.keys(CONSCIOUSNESS_CONFIG));
      wx.showToast({
        title: '意识状态配置错误',
        icon: 'error'
      });
      return;
    }
    
    console.log('✅ 配置加载成功:', {
      consciousness,
      assessmentItems: config.assessmentItems,
      itemCount: config.assessmentItems.length,
      weights: config.weights
    });
    
    this.setData({
      consciousness,
      assessmentItems: config.assessmentItems,
      weights: config.weights
    });
  },
  
  // 选择评分
  selectScore(e) {
    const { item, score } = e.currentTarget.dataset;
    const { scores } = this.data;
    
    // 更新评分
    scores[item] = score;
    
    this.setData({
      scores
    });
    
    console.log('评分更新:', { item, score, scores });
    
    // 自动进入下一项或完成
    setTimeout(() => {
      this.goToNextItem();
    }, 300);
  },
  
  // 进入下一项
  goToNextItem() {
    const { currentItemIndex, assessmentItems } = this.data;
    
    if (currentItemIndex < assessmentItems.length - 1) {
      this.setData({
        currentItemIndex: currentItemIndex + 1
      });
    } else {
      // 所有项目评估完成
      this.calculateAllScores();
    }
  },
  
  // 返回上一项
  goToPrevItem() {
    const { currentItemIndex } = this.data;
    
    if (currentItemIndex > 0) {
      this.setData({
        currentItemIndex: currentItemIndex - 1
      });
    }
  },
  
  // 跳转到指定项
  goToItem(e) {
    const { index } = e.currentTarget.dataset;
    this.setData({
      currentItemIndex: index
    });
  },
  
  // 计算所有评分和FDC系数
  calculateAllScores() {
    console.log('=== 开始计算FDC系数 ===');
    const { scores, consciousness } = this.data;
    
    console.log('当前数据:', {
      consciousness,
      scores,
      expectedItems: this.data.assessmentItems.length,
      actualScores: Object.keys(scores).length
    });
    
    try {
      // 使用价格计算工具计算FDC系数
      const fdcCoefficient = priceCalculator.calculateFDCCoefficient(scores, consciousness);
      
      console.log('✅ FDC系数计算完成:', {
        consciousness,
        scores,
        fdcCoefficient
      });

      // 计算完整价格（与昏迷状态页面保持一致）
      const assessmentData = {
        consciousness,
        functionScores: scores,
        patientInfo: {
          age: 65,
          illnessDuration: 3,
          familySupport: '良好'
        }
      };
      
      console.log('开始计算完整价格，数据:', assessmentData);
      const priceResult = priceCalculator.calculateCompletePrice(assessmentData);
      console.log('✅ 完整价格计算完成:', priceResult);

      // 保存结果到全局数据
      getApp().globalData.functionScores = scores;
      getApp().globalData.fdcCoefficient = fdcCoefficient;
      getApp().globalData.priceResult = priceResult;
      
      this.setData({
        fdcCoefficient: fdcCoefficient,
        priceResult: priceResult,
        isCompleted: true
      });
      
      console.log('✅ 数据设置完成，评估完成');
    } catch (error) {
      console.error('❌ 计算失败:', error);
      wx.showToast({
        title: '计算失败',
        icon: 'error'
      });
    }
  },
  
  // 重新评估
  reassess() {
    this.setData({
      currentItemIndex: 0,
      scores: {},
      fdcCoefficient: 0,
      isCompleted: false
    });
  },
  
  // 返回评估主页
  goBack() {
    wx.navigateBack();
  },
  
  // 完成评估，返回主页
  completeAssessment() {
    // 返回评估主页，并传递FDC系数
    const pages = getCurrentPages();
    const prevPage = pages[pages.length - 2]; // 上一页
    
    if (prevPage) {
      prevPage.setData({
        functionScores: this.data.scores,
        fdcCoefficient: this.data.fdcCoefficient
      });
    }
    
    wx.navigateBack();
  },
  
  // 查看详细结果
  viewDetails() {
    wx.showModal({
      title: 'FDC系数详情',
      content: `功能状态维度系数(FDC): ${this.data.fdcCoefficient.toFixed(3)}\n\n评估项目数: ${this.data.assessmentItems.length}\n已完成评分: ${Object.keys(this.data.scores).length}`,
      showCancel: false,
      confirmText: '知道了'
    });
  }
});