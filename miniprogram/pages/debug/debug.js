// debug.js
Page({
  data: {
    result: '',
    loading: false
  },

  onLoad() {
    console.log('调试页面加载完成');
  },

  // 测试云函数调用
  async testCloudFunction() {
    this.setData({ loading: true, result: '' });
    
    try {
      console.log('开始测试云函数调用...');
      
      // 详细的环境检查
      const envCheck = {
        hasCloud: !!wx.cloud,
        cloudInit: false,
        envId: null
      };
      
      if (wx.cloud) {
        try {
          envCheck.cloudInit = true;
          envCheck.envId = wx.cloud.DYNAMIC_CURRENT_ENV;
        } catch (e) {
          envCheck.cloudInit = false;
          envCheck.error = e.message;
        }
      }
      
      // 测试数据
      const testData = {
        patientName: '测试患者',
        gender: '男',
        strokeType: '缺血型',
        paralysisType: '左侧偏瘫（左上下肢瘫痪）',
        consciousness: '清醒'
      };

      console.log('调用参数:', { name: 'pricing-engine-v2', data: { assessmentData: testData } });
      
      const res = await wx.cloud.callFunction({
        name: 'pricing-engine-v2',
        data: {
          assessmentData: testData,
          userId: 'test-user-001'
        }
      });

      console.log('云函数调用成功:', res);
      
      if (res.result && res.result.success) {
        this.setData({
          result: `✅ 云函数调用成功！\n环境检查: ${envCheck.hasCloud ? '支持云能力' : '不支持云能力'}\n初始化状态: ${envCheck.cloudInit ? '已初始化' : '未初始化'}\n环境ID: ${envCheck.envId || '未设置'}\n\n评估ID: ${res.result.data.assessmentId}\n最终价格: ${res.result.data.finalPrice}元`
        });
      } else {
        this.setData({
          result: `❌ 云函数返回错误\n环境检查: ${envCheck.hasCloud ? '支持云能力' : '不支持云能力'}\n初始化状态: ${envCheck.cloudInit ? '已初始化' : '未初始化'}\n环境ID: ${envCheck.envId || '未设置'}\n\n错误信息: ${res.result ? res.result.message : '未知错误'}`
        });
      }
    } catch (err) {
      console.error('云函数调用失败:', err);
      
      // 详细错误分析
      let errorAnalysis = '未知错误类型';
      if (err.errMsg) {
        if (err.errMsg.includes('function not found')) errorAnalysis = '云函数未部署或名称错误';
        else if (err.errMsg.includes('network')) errorAnalysis = '网络连接问题';
        else if (err.errMsg.includes('timeout')) errorAnalysis = '请求超时';
        else if (err.errMsg.includes('permission')) errorAnalysis = '权限不足';
        else if (err.errMsg.includes('environment')) errorAnalysis = '环境配置错误';
        else errorAnalysis = '其他云函数错误';
      }
      
      this.setData({
        result: `❌ 云函数调用失败\n错误类型: ${errorAnalysis}\n错误信息: ${err.errMsg || err.message || '未知错误'}\n\n建议解决方案:\n1. 检查云函数是否已部署\n2. 检查网络连接\n3. 检查环境配置是否正确`
      });
    } finally {
      this.setData({ loading: false });
    }
  },

  // 检查云开发环境
  checkCloudEnvironment() {
    const result = {
      hasCloud: !!wx.cloud,
      cloudInit: false
    };

    if (wx.cloud) {
      try {
        // 尝试获取当前环境信息
        result.cloudInit = true;
        result.env = wx.cloud.DYNAMIC_CURRENT_ENV;
      } catch (e) {
        result.cloudInit = false;
        result.error = e.message;
      }
    }

    this.setData({
      result: `云开发环境检查:\n- 是否有云能力: ${result.hasCloud}\n- 是否已初始化: ${result.cloudInit}\n- 当前环境: ${result.env || '未设置'}\n- 错误信息: ${result.error || '无'}`
    });
  }
})