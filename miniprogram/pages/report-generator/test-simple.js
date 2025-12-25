// 简单测试页面
Page({
  data: {
    testValue: '初始值',
    selected: null,
    allSelected: false
  },
  
  onLoad() {
    console.log('测试页面加载完成');
  },
  
  testClick() {
    console.log('点击测试按钮');
    this.setData({
      testValue: '点击了！时间：' + new Date().toLocaleTimeString()
    });
  },
  
  selectTest(e) {
    const value = e.currentTarget.dataset.value;
    console.log('选择选项:', value);
    
    this.setData({
      selected: value,
      allSelected: true
    });
  },
  
  generateTest() {
    if (this.data.allSelected) {
      wx.showToast({
        title: '测试成功！',
        icon: 'success'
      });
    }
  }
});