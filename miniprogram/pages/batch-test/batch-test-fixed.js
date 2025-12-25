// pages/batch-test/batch-test-fixed.js
Page({
  data: {
    testResults: [],
    currentTest: 0,
    totalTests: 20,
    isTesting: false,
    progress: 0,
    successCount: 0,
    successRate: 0
  },

  // 20组测试用例数据 - 修正格式
  testCases: [
    {
      id: "TC-001",
      description: "清醒状态基础定价验证",
      data: {
        consciousness: "清醒",
        patientInfo: { strokeType: "缺血型" },
        functionalAssessment: { fdcCoefficient: 1.0 },
        complicationLevel: "无"
      },
      expectedLevel: "2级",
      expectedPrice: "59800"
    },
    {
      id: "TC-002",
      description: "清醒状态重度并发症定价",
      data: {
        consciousness: "清醒",
        patientInfo: { strokeType: "出血型" },
        functionalAssessment: { fdcCoefficient: 1.8 },
        complicationLevel: "重度"
      },
      expectedLevel: "4级（重）",
      expectedPrice: "119800"
    },
    {
      id: "TC-003",
      description: "模糊状态基础定价",
      data: {
        consciousness: "模糊",
        patientInfo: { strokeType: "缺血型" },
        functionalAssessment: { fdcCoefficient: 1.2 },
        complicationLevel: "轻度"
      },
      expectedLevel: "3级（轻）",
      expectedPrice: "69800"
    },
    {
      id: "TC-004",
      description: "模糊状态中度并发症",
      data: {
        consciousness: "模糊",
        patientInfo: { strokeType: "混合型" },
        functionalAssessment: { fdcCoefficient: 1.6 },
        complicationLevel: "中度"
      },
      expectedLevel: "4级（轻）",
      expectedPrice: "99800"
    },
    {
      id: "TC-005",
      description: "微意识状态基础定价（1.5倍系数）",
      data: {
        consciousness: "微意识",
        patientInfo: { strokeType: "缺血型" },
        functionalAssessment: { fdcCoefficient: 1.5 },
        complicationLevel: "无"
      },
      expectedLevel: "4级（轻）",
      expectedPrice: "149700"
    },
    {
      id: "TC-006",
      description: "微意识状态重度并发症",
      data: {
        consciousness: "微意识",
        patientInfo: { strokeType: "出血型" },
        functionalAssessment: { fdcCoefficient: 2.0 },
        complicationLevel: "重度"
      },
      expectedLevel: "5级",
      expectedPrice: "209700"
    },
    {
      id: "TC-007",
      description: "最小意识状态无上限定价验证",
      data: {
        consciousness: "微意识",
        patientInfo: { strokeType: "混合型" },
        functionalAssessment: { fdcCoefficient: 2.3 },
        complicationLevel: "极重度"
      },
      expectedLevel: "5级+（最小意识）",
      expectedPrice: "199800"
    },
    {
      id: "TC-008",
      description: "昏迷状态最低保障价格",
      data: {
        consciousness: "昏迷/植物状态",
        patientInfo: { strokeType: "缺血型" },
        functionalAssessment: { fdcCoefficient: 1.0 },
        complicationLevel: "无"
      },
      expectedLevel: "6级（植物状态）",
      expectedPrice: "500000"
    },
    {
      id: "TC-009",
      description: "昏迷状态无上限定价验证",
      data: {
        consciousness: "昏迷/植物状态",
        patientInfo: { strokeType: "出血型" },
        functionalAssessment: { fdcCoefficient: 2.5 },
        complicationLevel: "重度"
      },
      expectedLevel: "6级（植物状态）",
      expectedPrice: "超过500000"
    },
    {
      id: "TC-010",
      description: "极端昏迷病例定价验证",
      data: {
        consciousness: "昏迷/植物状态",
        patientInfo: { strokeType: "混合型" },
        functionalAssessment: { fdcCoefficient: 3.0 },
        complicationLevel: "极重度"
      },
      expectedLevel: "6级（植物状态）",
      expectedPrice: "大幅超过500000"
    },
    {
      id: "TC-011",
      description: "清醒状态最低分级定价",
      data: {
        consciousness: "清醒",
        patientInfo: { strokeType: "缺血型" },
        functionalAssessment: { fdcCoefficient: 0.9 },
        complicationLevel: "无"
      },
      expectedLevel: "0-1级",
      expectedPrice: "49800"
    },
    {
      id: "TC-012",
      description: "清醒状态最高分级定价",
      data: {
        consciousness: "清醒",
        patientInfo: { strokeType: "出血型" },
        functionalAssessment: { fdcCoefficient: 2.1 },
        complicationLevel: "重度"
      },
      expectedLevel: "5级",
      expectedPrice: "139800"
    },
    {
      id: "TC-013",
      description: "模糊状态中间分级定价",
      data: {
        consciousness: "模糊",
        patientInfo: { strokeType: "缺血型" },
        functionalAssessment: { fdcCoefficient: 1.4 },
        complicationLevel: "中度"
      },
      expectedLevel: "3级（重）",
      expectedPrice: "79800"
    },
    {
      id: "TC-014",
      description: "微意识状态基础边界",
      data: {
        consciousness: "微意识",
        patientInfo: { strokeType: "缺血型" },
        functionalAssessment: { fdcCoefficient: 1.5 },
        complicationLevel: "轻度"
      },
      expectedLevel: "4级（轻）",
      expectedPrice: "149700"
    },
    {
      id: "TC-015",
      description: "最小意识状态边界定价",
      data: {
        consciousness: "微意识",
        patientInfo: { strokeType: "出血型" },
        functionalAssessment: { fdcCoefficient: 2.1 },
        complicationLevel: "重度"
      },
      expectedLevel: "5级+（最小意识）",
      expectedPrice: "199800"
    },
    {
      id: "TC-016",
      description: "中度并发症系数（1.1倍）验证",
      data: {
        consciousness: "清醒",
        patientInfo: { strokeType: "缺血型" },
        functionalAssessment: { fdcCoefficient: 1.5 },
        complicationLevel: "中度"
      },
      expectedLevel: "4级（轻）",
      expectedPrice: "99800"
    },
    {
      id: "TC-017",
      description: "重度并发症系数（1.2倍）验证",
      data: {
        consciousness: "清醒",
        patientInfo: { strokeType: "出血型" },
        functionalAssessment: { fdcCoefficient: 1.7 },
        complicationLevel: "重度"
      },
      expectedLevel: "4级（重）",
      expectedPrice: "119800"
    },
    {
      id: "TC-018",
      description: "卒中类型对定价影响验证",
      data: {
        consciousness: "模糊",
        patientInfo: { strokeType: "出血型" },
        functionalAssessment: { fdcCoefficient: 1.6 },
        complicationLevel: "中度"
      },
      expectedLevel: "4级（轻）",
      expectedPrice: "99800"
    },
    {
      id: "TC-019",
      description: "极低功能依赖系数验证",
      data: {
        consciousness: "清醒",
        patientInfo: { strokeType: "混合型" },
        functionalAssessment: { fdcCoefficient: 0.5 },
        complicationLevel: "重度"
      },
      expectedLevel: "0-1级",
      expectedPrice: "49800"
    },
    {
      id: "TC-020",
      description: "极高功能依赖系数验证",
      data: {
        consciousness: "微意识",
        patientInfo: { strokeType: "出血型" },
        functionalAssessment: { fdcCoefficient: 3.5 },
        complicationLevel: "极重度"
      },
      expectedLevel: "5级+（最小意识）",
      expectedPrice: "199800"
    }
  ],

  // 开始批量测试
  startBatchTest() {
    this.setData({
      testResults: [],
      currentTest: 0,
      isTesting: true,
      progress: 0,
      successCount: 0,
      successRate: 0
    });

    this.runNextTest();
  },

  // 执行单个测试
  runNextTest() {
    if (this.data.currentTest >= this.testCases.length) {
      this.setData({ isTesting: false });
      wx.showToast({
        title: '测试完成',
        icon: 'success'
      });
      return;
    }

    const testCase = this.testCases[this.data.currentTest];
    
    console.log('执行测试:', testCase.id, testCase.data);
    
    wx.cloud.callFunction({
      name: 'pricing-engine-v2',
      data: testCase.data
    }).then(res => {
      console.log('测试结果:', testCase.id, res);
      const result = this.analyzeResult(testCase, res);
      
      const testResults = this.data.testResults;
      testResults.push(result);
      
      const progress = Math.round((this.data.currentTest + 1) / this.testCases.length * 100);
      
      // 计算成功数量和通过率
      const successCount = testResults.filter(r => r.status === 'success').length;
      const successRate = testResults.length > 0 ? Math.round(successCount / testResults.length * 100) : 0;
      
      this.setData({
        testResults: testResults,
        currentTest: this.data.currentTest + 1,
        progress: progress,
        successCount: successCount,
        successRate: successRate
      });
      
      // 继续下一个测试
      setTimeout(() => {
        this.runNextTest();
      }, 500);
      
    }).catch(err => {
      console.error('测试错误:', testCase.id, err);
      const result = {
        id: testCase.id,
        description: testCase.description,
        status: 'error',
        error: err.errMsg,
        actualPrice: 'N/A',
        actualLevel: 'N/A',
        priceMatch: false,
        levelMatch: false
      };
      
      const testResults = this.data.testResults;
      testResults.push(result);
      
      // 计算成功数量和通过率
      const successCount = testResults.filter(r => r.status === 'success').length;
      const successRate = testResults.length > 0 ? Math.round(successCount / testResults.length * 100) : 0;
      
      this.setData({
        testResults: testResults,
        currentTest: this.data.currentTest + 1,
        successCount: successCount,
        successRate: successRate
      });
      
      // 继续下一个测试
      setTimeout(() => {
        this.runNextTest();
      }, 500);
    });
  },

  // 分析测试结果
  analyzeResult(testCase, cloudResult) {
    if (!cloudResult.success) {
      return {
        id: testCase.id,
        description: testCase.description,
        status: 'error',
        error: cloudResult.error,
        actualPrice: 'N/A',
        actualLevel: 'N/A',
        priceMatch: false,
        levelMatch: false
      };
    }

    const data = cloudResult.data;
    const actualPrice = data.finalPriceFormatted.replace(/[^0-9]/g, '');
    const expectedPrice = testCase.expectedPrice.replace(/[^0-9]/g, '');
    
    let priceMatch = false;
    
    // 特殊处理无上限定价的情况
    if (testCase.expectedPrice.includes('超过')) {
      priceMatch = parseInt(actualPrice) > parseInt(expectedPrice);
    } else if (testCase.expectedPrice.includes('大幅超过')) {
      priceMatch = parseInt(actualPrice) > parseInt(expectedPrice) * 1.5;
    } else {
      priceMatch = actualPrice === expectedPrice;
    }
    
    const levelMatch = data.mrsLevel === testCase.expectedLevel;
    
    return {
      id: testCase.id,
      description: testCase.description,
      status: priceMatch && levelMatch ? 'success' : 'failed',
      expectedPrice: testCase.expectedPrice,
      actualPrice: data.finalPriceFormatted,
      expectedLevel: testCase.expectedLevel,
      actualLevel: data.mrsLevel,
      priceMatch: priceMatch,
      levelMatch: levelMatch,
      rawData: data
    };
  },

  // 查看详细结果
  viewDetail(e) {
    const index = e.currentTarget.dataset.index;
    const result = this.data.testResults[index];
    
    wx.showModal({
      title: `测试详情 - ${result.id}`,
      content: JSON.stringify(result.rawData || result, null, 2),
      showCancel: false,
      confirmText: '关闭'
    });
  },

  // 导出测试结果
  exportResults() {
    const results = this.data.testResults;
    const successCount = results.filter(r => r.status === 'success').length;
    const totalCount = results.length;
    
    let content = `定价系统一致性测试报告\n`;
    content += `测试时间: ${new Date().toLocaleString()}\n`;
    content += `通过率: ${successCount}/${totalCount} (${Math.round(successCount/totalCount*100)}%)\n\n`;
    
    results.forEach(result => {
      content += `${result.id}: ${result.description}\n`;
      content += `状态: ${result.status === 'success' ? '✅ 通过' : result.status === 'failed' ? '❌ 失败' : '⚠️ 错误'}\n`;
      content += `预期价格: ${result.expectedPrice} | 实际价格: ${result.actualPrice}\n`;
      content += `预期分级: ${result.expectedLevel} | 实际分级: ${result.actualLevel}\n`;
      content += `---\n`;
    });
    
    wx.setClipboardData({
      data: content,
      success: () => {
        wx.showToast({
          title: '结果已复制到剪贴板',
          icon: 'success'
        });
      }
    });
  }
})