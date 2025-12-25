// pages/test-cloud-function/test-cloud-function.js
Page({
  data: {
    testResult: ''
  },

  // 测试云函数
  testCloudFunction() {
    this.setData({ testResult: '正在测试云函数...' })
    
    wx.cloud.callFunction({
      name: 'pricing-engine-v2',
      data: { test: true }
    }).then(res => {
      console.log('✅ 云函数测试成功:', res)
      this.setData({ 
        testResult: '✅ 云函数正常: ' + JSON.stringify(res.result, null, 2)
      })
    }).catch(err => {
      console.error('❌ 云函数测试失败:', err)
      this.setData({ 
        testResult: '❌ 云函数错误: ' + err.errMsg
      })
    })
  },

  // 测试实际定价计算
  testPricing() {
    this.setData({ testResult: '正在测试定价计算...' })
    
    wx.cloud.callFunction({
      name: 'pricing-engine-v2',
      data: {
        consciousness: "清醒",
        strokeType: "缺血型",
        complicationLevel: "轻度",
        fdcCoefficient: 1.2
      }
    }).then(res => {
      console.log('✅ 定价测试成功:', res)
      this.setData({ 
        testResult: '✅ 定价计算正常: ' + JSON.stringify(res.result.data, null, 2)
      })
    }).catch(err => {
      console.error('❌ 定价测试失败:', err)
      this.setData({ 
        testResult: '❌ 定价计算错误: ' + err.errMsg
      })
    })
  }
})