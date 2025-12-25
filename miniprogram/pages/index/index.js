Page({
  data: {
    title: '脑卒中康复评估系统',
    description: '智能评估 · 精准定价 · 专业康复',
    statusList: [
      { 
        name: '清醒', 
        desc: '适用于意识清醒患者，评估14项功能', 
        items: 14,
        icon: '👁️',
        background: 'linear-gradient(135deg, #52c41a, #389e0d)'
      },
      { 
        name: '模糊', 
        desc: '适用于意识模糊患者，评估10项功能', 
        items: 10,
        icon: '😴',
        background: 'linear-gradient(135deg, #faad14, #d48806)'
      },
      { 
        name: '微意识', 
        desc: '适用于微意识状态患者，评估8项功能', 
        items: 8,
        icon: '🌫️',
        background: 'linear-gradient(135deg, #fa8c16, #d46b08)'
      },
      { 
        name: '昏迷/植物状态', 
        desc: '适用于无意识患者，评估6项核心生命功能', 
        items: 6,
        icon: '🚨',
        background: 'linear-gradient(135deg, #ff4d4f, #cf1322)'
      }
    ]
  },

  onLoad() {
    console.log('首页加载成功');
  },

  // 点击开始评估
  startAssessment(e) {
    const index = e.currentTarget.dataset.index;
    const consciousnessType = this.data.statusList[index].name;
    
    console.log('选择的意识状态:', consciousnessType);
    
    // 保存到本地存储
    wx.setStorageSync('consciousness', consciousnessType);
    
    // 导航到患者信息页面
    wx.navigateTo({
      url: `/pages/patient-info/patient-info?consciousnessType=${encodeURIComponent(consciousnessType)}`
    });
  }
})