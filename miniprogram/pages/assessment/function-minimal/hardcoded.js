// 硬编码配置 - 终极解决方案
Page({
  data: {
    consciousness: '昏迷/植物状态',
    assessmentItems: [
      '躯干控制', '站立平衡', '肢体感觉',
      '吞咽安全', '面部功能', '转移能力'
    ],
    currentIndex: 0,
    scores: {},
    isCompleted: false
  },
  
  onLoad(options) {
    console.log('使用硬编码配置');
    console.log('评估项数量:', this.data.assessmentItems.length);
    
    // 不加载外部配置文件，直接使用硬编码
    this.setData({
      consciousness: options.consciousness || '昏迷/植物状态'
    });
    
    console.log('硬编码配置加载完成:', {
      consciousness: this.data.consciousness,
      assessmentItems: this.data.assessmentItems
    });
  },
  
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
  
  goToPrev() {
    const { currentIndex } = this.data;
    
    if (currentIndex > 0) {
      this.setData({
        currentIndex: currentIndex - 1
      });
    }
  },
  
  completeAssessment() {
    this.setData({
      isCompleted: true
    });
    
    wx.showToast({
      title: '评估完成',
      icon: 'success'
    });
  }
});