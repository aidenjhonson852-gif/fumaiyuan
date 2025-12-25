Page({
  onLoad() {
    console.log('测试页面加载...');
    this.runTests();
  },
  
  // 运行测试
  runTests() {
    try {
      // 测试新的路径 - 配置文件在miniprogram/config下
      console.log('尝试路径1: ../config/consciousnessConfig');
      const config1 = require('../config/consciousnessConfig');
      console.log('✅ 路径1成功:', Object.keys(config1));
      
      // 测试昏迷状态配置
      const comaConfig = config1['昏迷/植物状态'];
      console.log('✅ 昏迷状态配置:', {
        items: comaConfig.assessmentItems,
        count: comaConfig.assessmentItems.length,
        weights: Object.keys(comaConfig.weights)
      });
      
    } catch (e1) {
      console.error('❌ 路径1失败:', e1.message);
    }
    
    try {
      // 测试相对路径
      console.log('尝试路径2: ../../config/consciousnessConfig');
      const config2 = require('../../config/consciousnessConfig');
      console.log('✅ 路径2成功:', Object.keys(config2));
    } catch (e2) {
      console.error('❌ 路径2失败:', e2.message);
    }
  },
  
  // 返回主页
  gotoMainPage() {
    wx.navigateTo({
      url: '/pages/index/index'
    });
  },
  
  // 开始评估
  gotoAssessment() {
    wx.navigateTo({
      url: '/pages/assessment/index'
    });
  },
  
  // 重新测试
  runTests() {
    this.runTests();
  }
});