// 测试首页 - 简化版本
Page({
  data: {
    title: '脑卒中康复评估系统',
    version: '1.0.0'
  },

  onLoad: function (options) {
    console.log('测试首页加载完成');
  },

  // 跳转到患者信息页面
  gotoPatientInfo: function() {
    wx.navigateTo({
      url: '/pages/patient-info/patient-info'
    });
  }
});