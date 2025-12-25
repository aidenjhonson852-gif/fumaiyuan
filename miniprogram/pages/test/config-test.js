// pages/test/config-test.js
// 配置文件加载测试页面

const CONSCIOUSNESS_CONFIG = require('../../../config/consciousnessConfig');

Page({
  data: {
    configStatus: '未加载',
    assessmentItems: [],
    itemCount: 0,
    errorMessage: ''
  },
  
  onLoad() {
    console.log('=== 配置文件测试页面开始加载 ===');
    console.log('当前文件路径：pages/test/config-test');
    
    try {
      console.log('1. 尝试加载配置文件...');
      
      if (typeof CONSCIOUSNESS_CONFIG === 'undefined') {
        throw new Error('CONSCIOUSNESS_CONFIG 未定义');
      }
      
      console.log('2. 配置文件对象类型：', typeof CONSCIOUSNESS_CONFIG);
      console.log('3. 配置文件内容：', CONSCIOUSNESS_CONFIG);
      
      const config = CONSCIOUSNESS_CONFIG['昏迷/植物状态'];
      
      if (!config) {
        throw new Error('找不到昏迷/植物状态配置');
      }
      
      console.log('4. 昏迷/植物状态配置：', config);
      
      const assessmentItems = config.assessmentItems || [];
      
      console.log('5. 评估项数量：', assessmentItems.length);
      console.log('6. 评估项列表：', assessmentItems);
      
      this.setData({
        configStatus: '加载成功',
        assessmentItems: assessmentItems,
        itemCount: assessmentItems.length
      });
      
      console.log('✅ 配置文件加载成功！');
      
    } catch (error) {
      console.error('❌ 配置文件加载失败：', error);
      
      this.setData({
        configStatus: '加载失败',
        errorMessage: error.message
      });
    }
    
    console.log('=== 配置文件测试页面加载完成 ===');
  },
  
  // 重新加载测试
  reloadConfig() {
    this.onLoad();
  }
});