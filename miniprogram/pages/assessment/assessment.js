Page({
  data: {
    consciousness: '',
    assessmentItems: [],
    currentIndex: 0,
    selectedOptions: {}, // 存储用户选择的选项值（如1.0、1.1等）
    showInstructions: true,
    currentItem: {}
  },
  
  onLoad: function() {
    const consciousness = wx.getStorageSync('currentConsciousness') || '清醒';
    const config = require('../../utils/config/consciousnessConfig.js');
    const currentConfig = config[consciousness];
    
    // 初始化选项，默认选择第一个
    const selectedOptions = {};
    currentConfig.assessmentItems.forEach(item => {
      selectedOptions[item.key] = item.options[0].value;
    });
    
    this.setData({
      consciousness: consciousness,
      assessmentItems: currentConfig.assessmentItems,
      itemCount: currentConfig.itemCount,
      selectedOptions: selectedOptions,
      currentItem: currentConfig.assessmentItems[0]
    });
  },
  
  // 开始评估按钮
  startAssessment: function() {
    this.setData({
      showInstructions: false
    });
  },
  
  // 处理选项选择
  handleOptionSelect: function(e) {
    const value = parseFloat(e.detail.value);
    const currentKey = this.data.currentItem.key;
    
    const selectedOptions = this.data.selectedOptions;
    selectedOptions[currentKey] = value;
    
    this.setData({ selectedOptions });
  },
  
  // 下一项
  nextItem: function() {
    if (this.data.currentIndex < this.data.assessmentItems.length - 1) {
      const nextIndex = this.data.currentIndex + 1;
      
      this.setData({
        currentIndex: nextIndex,
        currentItem: this.data.assessmentItems[nextIndex]
      });
    }
  },
  
  // 上一项
  prevItem: function() {
    if (this.data.currentIndex > 0) {
      const prevIndex = this.data.currentIndex - 1;
      
      this.setData({
        currentIndex: prevIndex,
        currentItem: this.data.assessmentItems[prevIndex]
      });
    }
  },
  
  // 提交评估
  submitAssessment: function() {
    // 计算总分
    const totalScore = Object.values(this.data.selectedOptions).reduce((sum, score) => sum + score, 0);
    
    // 构造评估数据，符合reportModel期望的格式
    const assessmentData = {
      totalScore: totalScore,
      details: this.data.assessmentItems.map((item, index) => ({
        category: item.category,
        description: item.description,
        score: this.data.selectedOptions[item.key],
        maxScore: item.maxScore || 5
      }))
    };
    
    // 保存到缓存
    wx.setStorageSync('currentAssessmentData', assessmentData);
    
    console.log('评估数据已保存:', {
      consciousness: this.data.consciousness,
      totalScore: totalScore,
      itemsCount: this.data.assessmentItems.length
    });
    
    // 跳转到患者信息页面
    wx.navigateTo({
      url: '/pages/patient-info/patient-info'
    });
  },

  // 计算总分（辅助函数）
  calculateTotalScore: function() {
    return Object.values(this.data.selectedOptions).reduce((sum, score) => sum + score, 0);
  },
});