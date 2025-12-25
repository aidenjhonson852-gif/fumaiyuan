// pages/result/result.js
Page({
  data: {
    patientInfo: null,
    loading: true
  },
  
  onLoad: function(options) {
    // 从本地存储获取患者信息
    const patientInfo = wx.getStorageSync('patientInfo');
    
    if (patientInfo) {
      this.setData({
        patientInfo: patientInfo,
        loading: false
      });
    } else {
      wx.showToast({
        title: '未找到患者信息',
        icon: 'error',
        complete: () => {
          wx.navigateBack();
        }
      });
    }
  },
  
  // 继续到评估页面
  goToAssessment: function() {
    wx.navigateTo({
      url: '/pages/assessment/assessment'
    });
  },
  
  // 直接生成报告（用于测试）
  generateReport: function() {
    // 创建模拟评估数据，符合reportModel期望的格式
    const mockAssessmentData = {
      totalScore: 65,
      details: [
        { category: '日常活动能力', description: '进食', score: 2, maxScore: 5 },
        { category: '日常活动能力', description: '梳洗', score: 2, maxScore: 5 },
        { category: '日常活动能力', description: '穿衣', score: 2, maxScore: 5 },
        { category: '日常活动能力', description: '如厕', score: 2, maxScore: 5 },
        { category: '日常活动能力', description: '床椅转移', score: 2, maxScore: 5 },
        { category: '日常活动能力', description: '移动', score: 2, maxScore: 5 },
        { category: '日常活动能力', description: '行走', score: 2, maxScore: 5 },
        { category: '日常活动能力', description: '上下楼梯', score: 1, maxScore: 5 },
        { category: '认知交流', description: '语言表达', score: 3, maxScore: 5 },
        { category: '认知交流', description: '语言理解', score: 3, maxScore: 5 },
        { category: '认知交流', description: '社交', score: 3, maxScore: 5 },
        { category: '认知交流', description: '解决问题', score: 2, maxScore: 5 },
        { category: '认知交流', description: '记忆力', score: 2, maxScore: 5 },
        { category: '认知交流', description: '定向力', score: 3, maxScore: 5 }
      ]
    };
    
    // 保存模拟数据到本地存储
    wx.setStorageSync('currentAssessmentData', mockAssessmentData);
    
    console.log('模拟评估数据已保存，总分:', mockAssessmentData.totalScore);
    
    // 跳转到报告提交页面
    wx.navigateTo({
      url: '/pages/reportSubmit/reportSubmit'
    });
  },
  
  onReturnHome: function() {
    wx.reLaunch({
      url: '/pages/index/index'
    });
  }
});