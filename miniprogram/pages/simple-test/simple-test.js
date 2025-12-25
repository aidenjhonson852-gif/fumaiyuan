// 最简单的测试页面
Page({
  data: {
    message: '测试页面加载成功！'
  },

  onLoad: function (options) {
    console.log('简单测试页面加载完成');
  },

  goBack: function() {
    wx.navigateBack()
  }
});