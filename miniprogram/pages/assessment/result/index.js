// pages/assessment/result/index.js
// 评估结果页面

// 导入价格计算器
const priceCalculator = require('../../../utils/priceCalculator.js');
// 导入评分描述工具
const { getFunctionDescription } = require('../../../utils/scoreToDescription.js');

Page({
  data: {
    // 评估结果数据
    assessmentResult: null,
    
    // 计算结果
    mrsLevel: '',
    fdcCoefficient: 0,
    finalPrice: 0,
    
    // 显示状态
    loading: false,
    
    // 解析后的数据
    parsedData: {
      consciousness: '',
      scores: {},
      assessmentItems: []
    }
  },

  onLoad(options) {
    console.log('结果页面加载，参数:', options);
    
    this.setData({ loading: true });
    
    try {
      // 优先从本地存储获取评估结果
      const assessmentResult = wx.getStorageSync('assessmentResult');
      const patientInfo = wx.getStorageSync('patientInfo');
      
      if (assessmentResult) {
        console.log('获取到评估结果:', assessmentResult);
        console.log('获取到患者信息:', patientInfo);
        
        // 转换评估结果数据格式
        const resultData = {
          consciousness: assessmentResult.consciousness,
          selectedOptions: assessmentResult.selectedOptions,
          scores: assessmentResult.selectedOptions,
          patientInfo: patientInfo || {},
          completedAt: assessmentResult.completedAt
        };
        
        console.log('转换后的数据:', resultData);
        
        // 解析数据
        this.parseAssessmentData(resultData);
      } else {
        throw new Error('评估结果不存在，请重新评估');
      }
      
    } catch (error) {
      console.error('结果页面初始化失败:', error);
      wx.showToast({
        title: error.message || '数据加载失败',
        icon: 'error'
      });
      
      // 提供默认数据用于测试
      this.setDefaultTestData();
    }
  },

  // 解析评估数据
  parseAssessmentData(data) {
    console.log('开始解析评估数据...');
    
    try {
      let parsedData = {
        consciousness: '',
        scores: {},
        assessmentItems: [],
        patientInfo: {}
      };
      
      if (data.consciousness) {
        parsedData.consciousness = data.consciousness;
      }
      
      if (data.scores) {
        parsedData.scores = data.scores;
        parsedData.assessmentItems = Object.keys(data.scores);
      } else if (data.selectedOptions) {
        parsedData.scores = data.selectedOptions;
        parsedData.assessmentItems = Object.keys(data.selectedOptions);
      }
      
      if (data.patientInfo) {
        parsedData.patientInfo = data.patientInfo;
      }
      
      console.log('解析后的数据:', parsedData);
      
      // 计算价格
      this.calculatePrice(parsedData);
      
    } catch (error) {
      console.error('数据解析失败:', error);
      this.setDefaultTestData();
    }
  },

  // 计算价格
  calculatePrice(parsedData) {
    try {
      console.log('开始计算价格...');
      
      // 使用价格计算器，优先使用真实患者信息
      const patientInfo = {
        age: parsedData.patientInfo?.age || 65,
        diseaseAge: parsedData.patientInfo?.diseaseAge || 3,
        strokeType: parsedData.patientInfo?.strokeType || '缺血型',
        paralysisSide: parsedData.patientInfo?.paralysisSide || '左侧偏瘫'
      };
      
      const result = priceCalculator.calculateCompletePrice({
        consciousness: parsedData.consciousness,
        functionScores: parsedData.scores,
        patientInfo: patientInfo
      });
      
      console.log('价格计算结果:', result);
      
      // 生成评分描述 - 修复undefined问题
      const descriptions = {};
      if (parsedData.scores && Object.keys(parsedData.scores).length > 0) {
        Object.keys(parsedData.scores).forEach(itemName => {
          const score = parsedData.scores[itemName];
          if (score !== undefined && score !== null) {
            descriptions[itemName] = getFunctionDescription(itemName, score);
          } else {
            descriptions[itemName] = '未评估';
          }
        });
      }
      
      // 确保assessmentItems存在
      if (!parsedData.assessmentItems || parsedData.assessmentItems.length === 0) {
        parsedData.assessmentItems = Object.keys(parsedData.scores || {});
      }
      
      this.setData({
        parsedData: {
          ...parsedData,
          descriptions
        },
        mrsLevel: result.mrsLevel,
        fdcCoefficient: result.coefficients.functionState,
        finalPrice: result.finalPrice,
        assessmentResult: result,
        loading: false
      });
      
    } catch (error) {
      console.error('价格计算失败:', error);
      this.setDefaultTestData();
    }
  },

  // 设置默认测试数据
  setDefaultTestData() {
    const defaultData = {
      consciousness: '昏迷/植物状态',
      scores: {
        '躯干控制': 1.5,
        '站立平衡': 1.6,
        '肢体感觉': 1.4,
        '吞咽安全': 1.8,
        '面部功能': 1.3,
        '转移能力': 1.7
      },
      assessmentItems: ['躯干控制', '站立平衡', '肢体感觉', '吞咽安全', '面部功能', '转移能力']
    };
    
    this.calculatePrice(defaultData);
  },

  // 重新评估
  reassess() {
    wx.navigateBack();
  },

  // 返回首页
  goHome() {
    wx.reLaunch({
      url: '/pages/index/index'
    });
  },

  // 查看详情
  viewDetails() {
    if (!this.data.assessmentResult) {
      wx.showToast({
        title: '暂无详细数据',
        icon: 'none'
      });
      return;
    }
    
    const details = {
      mrsLevel: this.data.mrsLevel,
      fdcCoefficient: this.data.fdcCoefficient,
      finalPrice: this.data.finalPrice,
      consciousness: this.data.parsedData.consciousness,
      scores: this.data.parsedData.scores,
      coefficients: this.data.assessmentResult.coefficients
    };
    
    console.log('查看详情:', details);
    
    wx.showModal({
      title: '评估详情',
      content: `MRS分级：${details.mrsLevel}\nFDC系数：${details.fdcCoefficient.toFixed(3)}\n最终价格：¥${details.finalPrice}`,
      showCancel: false
    });
  },

  // 分享结果
  onShareAppMessage() {
    return {
      title: '卒中康复评估结果',
      path: '/pages/assessment/result/index'
    };
  }
});