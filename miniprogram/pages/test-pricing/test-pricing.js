// 增强版定价引擎测试页面
Page({
  data: {
    testCases: [
      {
        name: '清醒患者（2级）',
        description: '测试清醒状态下2级患者的定价逻辑',
        data: {
          consciousness: '清醒',
          patientInfo: {
            patientName: '测试患者',
            gender: '男',
            birthDate: '1960-01-01',
            diseaseAge: '6',
            strokeType: '缺血型',
            paralysisRange: '左侧偏瘫'
          },
          neuralAssessment: {
            strokeLocation: { location: '基底节/放射冠区梗死，导致轻度偏瘫', index: '2' },
            lesionRange: { range: '单发病灶', index: '1' },
            complications: {
              infections: '否',
              thrombosis: '否',
              hydrocephalus: '否',
              seizures: '否',
              hemorrhage: '否'
            },
            recurrence: { isRecurrent: '否' }
          },
          physicalAssessment: {
            basicDiseaseIndex: '1',
            nutritionIndex: '1',
            emotionIndex: '1',
            vitalSignsIndex: '1'
          },
          functionalAssessment: {
            assessmentData: {
              walkingFunction: { index: '2' },
              transferAbility: { index: '2' },
              upperLimbProximal: { index: '2' },
              handFineMotor: { index: '1' },
              swallowingSafety: { index: '1' },
              listeningAbility: { index: '1' },
              speakingAbility: { index: '1' },
              cognitiveFunction: { index: '1' },
              selfCareAbility: { index: '1' },
              bowelBladderControl: { index: '1' },
              trunkControl: { index: '1' },
              standingBalance: { index: '1' }
            }
          }
        }
      },
      {
        name: '昏迷患者（6级）',
        description: '测试昏迷/植物状态患者的定价逻辑和价格约束',
        data: {
          consciousness: '昏迷/植物状态',
          patientInfo: {
            patientName: '昏迷患者',
            gender: '男',
            birthDate: '1970-01-01',
            strokeType: '出血型',
            paralysisRange: '全身瘫痪'
          },
          functionalAssessment: {
            assessmentData: {
              transferAbility: { index: '5' },
              swallowingSafety: { index: '5' },
              bowelBladderControl: { index: '5' },
              selfCareAbility: { index: '5' },
              trunkControl: { index: '5' },
              standingBalance: { index: '5' }
            }
          }
        }
      },
      {
        name: '微意识患者（5级+）',
        description: '测试微意识状态下5级+患者的定价逻辑和价格区间约束',
        data: {
          consciousness: '微意识',
          patientInfo: {
            patientName: '微意识患者',
            gender: '女',
            birthDate: '1980-01-01',
            strokeType: '混合型',
            paralysisRange: '双侧偏瘫'
          },
          functionalAssessment: {
            assessmentData: {
              walkingFunction: { index: '5' },
              transferAbility: { index: '5' },
              upperLimbProximal: { index: '5' },
              handFineMotor: { index: '5' },
              swallowingSafety: { index: '5' },
              listeningAbility: { index: '5' },
              speakingAbility: { index: '5' },
              cognitiveFunction: { index: '5' },
              selfCareAbility: { index: '5' },
              bowelBladderControl: { index: '5' },
              trunkControl: { index: '5' },
              standingBalance: { index: '5' }
            }
          }
        }
      }
    ],
    currentCaseIndex: 0,
    testDataJson: '',
    loading: false,
    testStatus: '就绪',
    testResult: null,
    logs: []
  },

  onLoad() {
    this.updateTestData();
    this.addLog('测试页面加载完成', 'info');
  },

  onShow() {
    // 检查云函数状态
    this.checkCloudFunction();
  },

  updateTestData() {
    const { testCases, currentCaseIndex } = this.data;
    const testData = testCases[currentCaseIndex].data;
    this.setData({
      testDataJson: JSON.stringify(testData, null, 2)
    });
  },

  onTestCaseChange(e) {
    const index = parseInt(e.detail.value);
    this.setData({
      currentCaseIndex: index,
      testResult: null,
      testStatus: '就绪'
    });
    this.updateTestData();
    this.addLog(`切换到测试用例: ${this.data.testCases[index].name}`, 'info');
  },

  addLog(message, type = 'info') {
    const time = new Date().toLocaleTimeString('zh-CN', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    const logs = [...this.data.logs, { time, message, type }];
    this.setData({ logs });
  },

  checkCloudFunction() {
    this.addLog('检查云函数状态...', 'info');
    wx.cloud.callFunction({
      name: 'pricing-engine-enhanced',
      data: { test: true }
    }).then(res => {
      if (res.result && res.result.success) {
        this.addLog('云环境正常，pricing-engine-enhanced云函数可用', 'success');
      } else {
        this.addLog('云函数检查返回异常', 'warning');
      }
    }).catch(err => {
      this.addLog(`云函数检查失败: ${err.errMsg || err.message}`, 'error');
    });
  },

  onRunTest() {
    this.setData({ 
      loading: true, 
      testStatus: '测试中...',
      logs: []
    });
    
    const testCase = this.data.testCases[this.data.currentCaseIndex];
    this.addLog(`开始测试: ${testCase.name}`, 'info');
    this.addLog(`测试描述: ${testCase.description}`, 'info');
    this.addLog('正在调用定价引擎...', 'info');
    
    wx.cloud.callFunction({
      name: 'pricing-engine-enhanced',
      data: testCase.data
    }).then(res => {
      this.addLog(`云函数调用完成: ${res.errMsg}`, 'info');
      
      if (res.result && res.result.success) {
        this.setData({
          testResult: res.result.data,
          testStatus: '测试成功 ✅'
        });
        
        this.addLog(`✅ 测试成功！最终价格: ¥${res.result.data.finalPriceFormatted}`, 'success');
        this.addLog(`   MRS分级: ${res.result.data.mrsLevel}`, 'success');
        this.addLog(`   FDC系数: ${res.result.data.fdcCoefficient}`, 'success');
        this.addLog(`   基础价格: ¥${res.result.data.basePriceFormatted}`, 'success');
        this.addLog(`   价格版本: ${res.result.data.priceVersion}`, 'success');
        
        // 验证价格约束
        this.validatePriceConstraints(testCase, res.result.data);
        
      } else {
        this.setData({ testStatus: '测试失败 ❌' });
        this.addLog(`❌ 测试失败: ${res.result?.message || '未知错误'}`, 'error');
      }
    }).catch(err => {
      this.setData({ testStatus: '云函数调用失败 ❌' });
      this.addLog(`❌ 云函数调用失败: ${err.errMsg || err.message}`, 'error');
      this.addLog('💡 提示: 请确保pricing-engine-enhanced云函数已正确部署', 'warning');
    }).finally(() => {
      this.setData({ loading: false });
    });
  },

  validatePriceConstraints(testCase, result) {
    const { consciousness, mrsLevel, finalPrice } = result;
    
    if (consciousness === '昏迷/植物状态') {
      const expectedMin = 500000;
      if (finalPrice >= expectedMin) {
        this.addLog(`✅ 昏迷患者价格约束验证通过: ${finalPrice} >= ${expectedMin}`, 'success');
      } else {
        this.addLog(`❌ 昏迷患者价格约束验证失败: ${finalPrice} < ${expectedMin}`, 'error');
      }
    }
    
    if (consciousness === '微意识' && mrsLevel.includes('5级+')) {
      const minPrice = 300000;
      const maxPrice = 450000;
      if (finalPrice >= minPrice && finalPrice <= maxPrice) {
        this.addLog(`✅ 微意识患者价格约束验证通过: ${minPrice} <= ${finalPrice} <= ${maxPrice}`, 'success');
      } else {
        this.addLog(`❌ 微意识患者价格约束验证失败: ${finalPrice} 不在区间[${minPrice}, ${maxPrice}]内`, 'error');
      }
    }
    
    if (consciousness === '清醒' || consciousness === '模糊') {
      if (mrsLevel.includes('5级') && finalPrice >= 200000 && finalPrice <= 300000) {
        this.addLog(`✅ 清醒5级患者价格约束验证通过`, 'success');
      } else if (mrsLevel.includes('4级（重）') && finalPrice >= 150000 && finalPrice <= 200000) {
        this.addLog(`✅ 清醒4级(重)患者价格约束验证通过`, 'success');
      }
    }
  },

  onClearLog() {
    this.setData({ logs: [] });
    this.addLog('日志已清除', 'info');
  },

  onBack() {
    wx.navigateBack();
  }
})