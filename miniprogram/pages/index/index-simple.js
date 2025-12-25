// 最简化的首页
Page({
  data: {
    title: '脑卒中康复评估系统',
    version: '1.0.0'
  },

  onLoad: function (options) {
    console.log('简化版首页加载完成');
  },

  // 跳转到患者信息页面
  gotoPatientInfo: function() {
    console.log('跳转到患者信息页面');
    wx.navigateTo({
      url: '/pages/patient-info/patient-info'
    });
  },

  onShareAppMessage: function() {
    return {
      title: '脑卒中康复评估系统',
      path: '/pages/index/index'
    };
  }
});