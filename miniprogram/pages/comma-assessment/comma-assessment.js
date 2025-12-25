// pages/comma-assessment/comma-assessment.js
// 使用统一配置加载器
const { getConfig } = require('../../utils/config-loader.js');

Page({
  data: {
    consciousness: '昏迷/植物状态',
    assessmentItems: [],
    currentIndex: 0,
    scores: {},
    isCompleted: false,
    fdcCoefficient: 0,
    priceResult: null,
    debugInfo: '页面未加载'
  },
  
  onLoad(options) {
    console.log('========== 昏迷/植物状态评估页面加载 ==========');
    console.log('参数options:', options);
    
    try {
      // 使用统一配置加载器
      const config = getConfig();
      console.log('✅ 配置文件加载成功！');
      
      const items = config['昏迷/植物状态']?.assessmentItems || [];
      console.log('评估项数量:', items.length);
      console.log('评估项:', items);
      
      this.setData({
        assessmentItems: items,
        debugInfo: `加载成功: ${items.length}个评估项`
      });
      
    } catch (error) {
      console.error('❌ 配置文件加载失败:', error);
      
      // 提供默认值
      this.setData({
        assessmentItems: ['躯干控制', '站立平衡', '肢体感觉', '吞咽安全', '面部功能', '转移能力'],
        debugInfo: '使用默认值（6项）'
      });
    }
  },

  // 评分处理
  onScoreSelect(e) {
    const score = parseInt(e.currentTarget.dataset.score);
    const currentItem = this.data.assessmentItems[this.data.currentIndex];
    
    const scores = { ...this.data.scores };
    scores[currentItem] = score;
    
    this.setData({
      scores: scores
    });
    
    console.log(`评分更新: ${currentItem} = ${score}`);
  },

  // 下一项
  nextItem() {
    const { currentIndex, assessmentItems } = this.data;
    
    if (currentIndex < assessmentItems.length - 1) {
      this.setData({
        currentIndex: currentIndex + 1
      });
    } else {
      // 完成评估
      this.completeAssessment();
    }
  },

  // 上一项
  prevItem() {
    const { currentIndex } = this.data;
    
    if (currentIndex > 0) {
      this.setData({
        currentIndex: currentIndex - 1
      });
    }
  },

  // 完成评估
  completeAssessment() {
    const { scores, assessmentItems } = this.data;
    
    // 计算总分
    const totalScore = Object.values(scores).reduce((sum, score) => sum + (score || 0), 0);
    const maxScore = assessmentItems.length * 3; // 每项最高3分
    
    // 计算FDC系数
    const fdcCoefficient = totalScore / maxScore;
    
    this.setData({
      isCompleted: true,
      fdcCoefficient: fdcCoefficient.toFixed(2)
    });
    
    console.log('评估完成，FDC系数:', fdcCoefficient);
  },

  // 查看结果
  viewResults() {
    wx.navigateTo({
      url: `/pages/assessment/result/index?consciousness=昏迷/植物状态&fdcCoefficient=${this.data.fdcCoefficient}`
    });
  },

  // 重新开始
  restartAssessment() {
    this.setData({
      currentIndex: 0,
      scores: {},
      isCompleted: false,
      fdcCoefficient: 0
    });
  }
});