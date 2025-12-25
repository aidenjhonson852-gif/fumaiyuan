Page({
  data: {
    logs: [],
    testResult: null
  },

  onLoad() {
    this.addLog('快速测试页面加载完成', 'success');
    this.addLog('请点击按钮测试云函数状态', 'info');
  },

  addLog(message, type = 'info') {
    const time = new Date().toLocaleTimeString();
    const logs = [...this.data.logs, { time, message, type }];
    this.setData({ logs });
  },

  onClearLogs() {
    this.setData({ logs: [] });
    this.addLog('日志已清空', 'info');
  },

  onTestOldFunction() {
    this.testCloudFunction('pricing-engine-v2');
  },

  onTestEnhancedFunction() {
    this.testCloudFunction('pricing-engine-enhanced');
  },

  onTestBasicFunction() {
    this.testCloudFunction('calculatePricing');
  },

  onTestCriticalFunctions() {
    this.testCriticalFunctionRules();
  },

  testCloudFunction(functionName) {
    this.addLog(`开始测试云函数: ${functionName}`, 'info');
    
    const testData = {
      test: true,
      consciousness: '清醒',
      patientInfo: {
        patientName: '测试患者',
        birthDate: '1980-01-01'
      },
      functionalAssessment: {
        assessmentData: {
          motorFunction: { index: 3, score: 2 },
          cognitiveFunction: { index: 2, score: 3 }
        }
      }
    };
    
    wx.cloud.callFunction({
      name: functionName,
      data: testData
    }).then(res => {
      this.addLog(`✅ ${functionName} 调用成功: ${res.errMsg}`, 'success');
      
      let resultData = {
        functionName,
        success: true,
        message: res.errMsg,
        data: res.result
      };
      
      // 如果返回的是result.data，说明是增强版格式
      if (res.result && res.result.data) {
        resultData.data = res.result.data;
      }
      
      this.setData({
        testResult: resultData
      });
      
      this.addLog(`📊 云函数返回数据: ${JSON.stringify(resultData.data)}`, 'success');
      
    }).catch(err => {
      const errorMsg = err.errMsg || err.message || JSON.stringify(err);
      this.addLog(`❌ ${functionName} 调用失败: ${errorMsg}`, 'error');
      this.setData({
        testResult: {
          functionName,
          success: false,
          error: errorMsg
        }
      });
    });
  },

  // 测试关键功能直接定级规则
  async testCriticalFunctionRules() {
    this.addLog('🧪 开始测试关键功能直接定级规则...', 'info');
    
    const testCases = [
      {
        name: '完全卧床患者',
        data: {
          consciousness: '清醒',
          functionalAssessment: {
            assessmentData: {
              walkingFunction: 2.1,  // 完全卧床
              swallowingSafety: 1.5,
              standingBalance: 1.5,
              selfCareAbility: 1.2
            }
          }
        },
        expectedGrade: '5级',
        expectedMethod: 'clinical_direct'
      },
      {
        name: '完全鼻饲依赖患者',
        data: {
          consciousness: '清醒',
          functionalAssessment: {
            assessmentData: {
              walkingFunction: 1.9,
              swallowingSafety: 2.2,  // 完全鼻饲依赖
              standingBalance: 1.8,
              selfCareAbility: 1.8
            }
          }
        },
        expectedGrade: '5级',
        expectedMethod: 'clinical_direct'
      },
      {
        name: '不能站立+不能自理',
        data: {
          consciousness: '清醒',
          functionalAssessment: {
            assessmentData: {
              walkingFunction: 1.9,
              swallowingSafety: 1.5,
              standingBalance: 2.0,  // 完全不能站立
              selfCareAbility: 1.9   // 完全不能自理
            }
          }
        },
        expectedGrade: '4级（重）',
        expectedMethod: 'clinical_direct'
      },
      {
        name: '重度失语+不能自理',
        data: {
          consciousness: '清醒',
          functionalAssessment: {
            assessmentData: {
              walkingFunction: 1.6,
              swallowingSafety: 1.7,
              standingBalance: 1.5,
              selfCareAbility: 1.9,  // 完全不能自理
              speakingAbility: 1.8   // 重度失语
            }
          }
        },
        expectedGrade: '4级（重）',
        expectedMethod: 'clinical_direct'
      },
      {
        name: '微意识+重度功能障碍',
        data: {
          consciousness: '微意识',
          functionalAssessment: {
            assessmentData: {
              walkingFunction: 2.1,
              swallowingSafety: 1.8,
              standingBalance: 1.9,
              selfCareAbility: 1.7
            }
          }
        },
        expectedGrade: '5级',
        expectedMethod: 'clinical_direct'
      },
      {
        name: '普通患者（走Excel逻辑）',
        data: {
          consciousness: '清醒',
          functionalAssessment: {
            assessmentData: {
              walkingFunction: 1.4,
              swallowingSafety: 1.2,
              standingBalance: 1.3,
              selfCareAbility: 1.3,
              transferAbility: 1.2,
              bowelBladderControl: 1.1
            }
          }
        },
        expectedMethod: 'excel_weighted'
      }
    ];
    
    let passed = 0;
    let failed = 0;
    
    for (const testCase of testCases) {
      this.addLog(`🔍 测试: ${testCase.name}`, 'info');
      
      try {
        const result = await wx.cloud.callFunction({
          name: 'pricing-engine-enhanced',
          data: testCase.data
        });
        
        const actualGrade = result.result.data.mrsLevel;
        const actualMethod = result.result.data.gradingMethod;
        
        let casePassed = true;
        
        // 验证定级方法
        if (actualMethod !== testCase.expectedMethod) {
          this.addLog(`❌ 定级方法错误：预期 ${testCase.expectedMethod}，实际 ${actualMethod}`, 'error');
          casePassed = false;
        } else {
          this.addLog(`✅ 定级方法正确：${actualMethod}`, 'success');
        }
        
        // 验证分级结果（如果有预期分级）
        if (testCase.expectedGrade && actualGrade !== testCase.expectedGrade) {
          this.addLog(`❌ 分级错误：预期 ${testCase.expectedGrade}，实际 ${actualGrade}`, 'error');
          casePassed = false;
        } else if (testCase.expectedGrade) {
          this.addLog(`✅ 分级正确：${actualGrade}`, 'success');
        }
        
        // 显示定级原因
        if (result.result.data.gradingReason) {
          this.addLog(`📝 定级原因：${result.result.data.gradingReason}`, 'info');
        }
        
        if (casePassed) passed++;
        else failed++;
        
      } catch (error) {
        this.addLog(`❌ 测试失败：${error.message}`, 'error');
        failed++;
      }
      
      this.addLog('', 'info'); // 空行分隔
    }
    
    this.addLog('📊 关键功能直接定级测试结果：', 'info');
    this.addLog(`   通过：${passed}，失败：${failed}，成功率：${((passed/(passed+failed))*100).toFixed(1)}%`, 
      failed === 0 ? 'success' : 'error');
    
    return { passed, failed };
  }
});