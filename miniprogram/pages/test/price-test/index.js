// pages/test/price-test/index.js
const priceCalculator = require('../../utils/priceCalculator.js');

Page({
  data: {
    testResults: []
  },

  onLoad() {
    this.runPriceTests();
  },

  runPriceTests() {
    const results = [];
    
    // 测试1：昏迷/植物状态
    const test1 = {
      consciousness: '昏迷/植物状态',
      functionScores: {
        '躯干控制': 2.0,
        '站立平衡': 2.0,
        '肢体感觉': 2.0,
        '吞咽安全': 2.0,
        '面部功能': 2.0,
        '转移能力': 2.0
      },
      patientInfo: {
        strokeType: '缺血型',
        lesionLocation: '单发病灶',
        paralysisSide: '左侧',
        illnessDuration: 3,
        age: 65,
        familySupport: '良好'
      }
    };
    
    const result1 = priceCalculator.calculateCompletePrice(test1);
    results.push({
      name: '昏迷/植物状态测试',
      result: result1,
      config: test1
    });

    // 测试2：模糊状态
    const test2 = {
      consciousness: '模糊',
      functionScores: {
        '吞咽安全': 1.8,
        '转移能力': 1.5,
        '躯干控制': 1.2,
        '站立平衡': 1.5,
        '听懂能力': 1.0,
        '说话能力': 1.2,
        '认知功能': 1.5,
        '自理能力': 1.8,
        '二便控制': 1.0,
        '肢体感觉': 1.2
      },
      patientInfo: {
        strokeType: '缺血型',
        lesionLocation: '单发病灶',
        paralysisSide: '左侧',
        illnessDuration: 3,
        age: 65,
        familySupport: '良好'
      }
    };
    
    const result2 = priceCalculator.calculateCompletePrice(test2);
    results.push({
      name: '模糊状态测试',
      result: result2,
      config: test2
    });

    // 测试3：微意识状态
    const test3 = {
      consciousness: '微意识',
      functionScores: {
        '吞咽安全': 2.0,
        '转移能力': 1.8,
        '躯干控制': 1.5,
        '肢体感觉': 1.2,
        '面部功能': 1.0,
        '听懂能力': 1.5,
        '说话能力': 1.8,
        '二便控制': 1.2
      },
      patientInfo: {
        strokeType: '缺血型',
        lesionLocation: '单发病灶',
        paralysisSide: '左侧',
        illnessDuration: 3,
        age: 65,
        familySupport: '良好'
      }
    };
    
    const result3 = priceCalculator.calculateCompletePrice(test3);
    results.push({
      name: '微意识状态测试',
      result: result3,
      config: test3
    });

    this.setData({
      testResults: results
    });

    console.log('价格测试结果:', results);
  }
});