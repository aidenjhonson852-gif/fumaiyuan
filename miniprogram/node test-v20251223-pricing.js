// 这是一个虚拟页面，用于兼容旧配置
Page({
  onLoad: function() {
    console.log('虚拟页面加载，立即跳转到首页');
    wx.redirectTo({
      url: '/pages/index/index'
    });
  }
})