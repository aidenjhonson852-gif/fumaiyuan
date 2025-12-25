Page({
  data: {
    currentTime: '',
    clicked: false,
    clickTime: ''
  },

  onLoad() {
    console.log('页面加载了！');
    this.updateTime();
  },

  updateTime() {
    this.setData({
      currentTime: new Date().toLocaleTimeString()
    });
  },

  testClick() {
    console.log('按钮被点击了！');
    this.setData({
      clicked: true,
      clickTime: new Date().toLocaleTimeString()
    });
    
    wx.showToast({
      title: '点击成功！',
      icon: 'success'
    });
  }
});