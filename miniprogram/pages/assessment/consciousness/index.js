// pages/assessment/consciousness/index.js
Page({
  data: {
    consciousnessOptions: [
      { 
        id: '清醒', 
        name: '清醒', 
        desc: '患者意识清楚，可配合完成全部功能评估',
        icon: '👁️',
        color: '#52c41a',
        assessmentItems: 14
      },
      { 
        id: '模糊', 
        name: '模糊', 
        desc: '患者意识模糊，配合度有限，评估10项核心功能',
        icon: '😴',
        color: '#faad14',
        assessmentItems: 10
      },
      { 
        id: '微意识', 
        name: '微意识', 
        desc: '患者处于微意识状态，配合度差，评估8项基础功能',
        icon: '🌫️',
        color: '#fa8c16',
        assessmentItems: 8
      },
      { 
        id: '昏迷/植物状态', 
        name: '昏迷/植物状态', 
        desc: '患者无意识，仅评估基本生命功能和严重障碍',
        icon: '😵',
        color: '#ff4d4f',
        assessmentItems: 6
      }
    ],
    selectedConsciousness: '',
    isAnimating: false
  },
  
  onLoad(options) {
    // 如果从其他页面传入意识状态，自动选中
    if (options.consciousness) {
      this.setData({
        selectedConsciousness: options.consciousness
      });
      
      // 保存到全局数据
      getApp().globalData.consciousness = options.consciousness;
    }
    
    // 如果全局数据中已有意识状态，自动选中
    if (getApp().globalData.consciousness && !options.consciousness) {
      this.setData({
        selectedConsciousness: getApp().globalData.consciousness
      });
    }
  },
  
  // 选择意识状态
  selectConsciousness(e) {
    const consciousness = e.currentTarget.dataset.id;
    
    // 添加动画效果
    this.setData({
      isAnimating: true
    });
    
    setTimeout(() => {
      this.setData({
        selectedConsciousness: consciousness,
        isAnimating: false
      });
      
      // 保存到全局数据
      getApp().globalData.consciousness = consciousness;
      
      // 震动反馈
      wx.vibrateShort({
        type: 'light'
      });
    }, 150);
  },
  
  // 进入对应评估
  goToAssessment() {
    const { selectedConsciousness } = this.data;
    
    if (!selectedConsciousness) {
      wx.showToast({
        title: '请先选择意识状态',
        icon: 'none',
        duration: 2000
      });
      return;
    }
    
    // 显示确认信息
    const selectedOption = this.data.consciousnessOptions.find(
      option => option.id === selectedConsciousness
    );
    
    wx.showModal({
      title: '确认选择',
      content: `您选择了"${selectedOption.name}"状态，将评估${selectedOption.assessmentItems}个项目。确定继续吗？`,
      confirmText: '开始评估',
      cancelText: '重新选择',
      success: (res) => {
        if (res.confirm) {
          this.startAssessment(selectedConsciousness);
        }
      }
    });
  },
  
  // 开始评估
  startAssessment(consciousness) {
    // 调试信息
    console.log('开始评估，意识状态：', consciousness);
    
    wx.showLoading({
      title: '准备评估...',
      mask: true
    });
    
    setTimeout(() => {
      wx.hideLoading();
      
      // 根据意识状态跳转到对应的功能评估页面
      let assessmentUrl;
      if (consciousness === '昏迷/植物状态') {
        // 昏迷/植物状态使用简化评估页面（6项）
        assessmentUrl = `/pages/assessment/function-minimal/index?consciousness=${consciousness}`;
        console.log('跳转到简化评估页面：', assessmentUrl);
      } else if (consciousness === '模糊') {
        // 模糊状态使用模糊状态评估页面（10项）
        assessmentUrl = `/pages/assessment/function/index?consciousness=${consciousness}`;
        console.log('跳转到完整评估页面（模糊状态）：', assessmentUrl);
      } else if (consciousness === '微意识') {
        // 微意识状态使用微意识状态评估页面（8项）
        assessmentUrl = `/pages/assessment/function/index?consciousness=${consciousness}`;
        console.log('跳转到完整评估页面（微意识状态）：', assessmentUrl);
      } else {
        // 清醒状态使用完整评估页面（14项）
        assessmentUrl = `/pages/assessment/function/index?consciousness=${consciousness}`;
        console.log('跳转到完整评估页面（清醒状态）：', assessmentUrl);
      }
      
      console.log('最终跳转URL：', assessmentUrl);
      
      wx.navigateTo({
        url: assessmentUrl
      });
    }, 800);
  },
  
  // 查看评估说明
  showInstructions() {
    wx.showModal({
      title: '评估说明',
      content: '请根据患者的实际意识状态选择合适的选项。不同意识状态将影响评估项目和计算权重，请务必准确选择。',
      showCancel: false,
      confirmText: '知道了'
    });
  },
  
  // 返回上一页
  goBack() {
    wx.navigateBack();
  },
  
  // 重置选择
  resetSelection() {
    this.setData({
      selectedConsciousness: ''
    });
    
    // 清除全局数据
    getApp().globalData.consciousness = '';
    
    wx.showToast({
      title: '已重置',
      icon: 'success',
      duration: 1500
    });
  }
});