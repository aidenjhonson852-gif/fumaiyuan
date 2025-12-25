Page({
  data: {
    // 测试状态
    testStatus: 'ready',
    testLogs: [],
    
    // 基础数据
    patientName: '',
    gender: '男',
    
    // 选项数据
    strokeType: '',
    paralysisType: '',
    
    // 所有选项配置
    options: {
      strokeTypeOptions: [
        { label: "缺血型", value: "缺血型" },
        { label: "出血型（<30ml），非关键区", value: "出血型（<30ml），非关键区" },
        { label: "出血型（30-60ml）或关键区出血", value: "出血型（30-60ml）或关键区出血" },
        { label: "出血型（>60ml）或原发性脑干出血", value: "出血型（>60ml）或原发性脑干出血" },
        { label: "混合型", value: "混合型" }
      ],
      paralysisTypeOptions: [
        { label: "左侧偏瘫（左上下肢瘫痪）", value: "左侧偏瘫（左上下肢瘫痪）" },
        { label: "右侧偏瘫（右上下肢瘫痪）", value: "右侧偏瘫（右上下肢瘫痪）" },
        { label: "双侧偏瘫（双侧肢体瘫痪，程度可不对称）", value: "双侧偏瘫（双侧肢体瘫痪，程度可不对称）" },
        { label: "四肢瘫/全瘫（四肢完全性瘫痪）", value: "四肢瘫/全瘫（四肢完全性瘫痪）" },
        { label: "交叉瘫（一侧上肢+对侧下肢瘫痪）", value: "交叉瘫（一侧上肢+对侧下肢瘫痪）" },
        { label: "单瘫（单个肢体瘫痪）", value: "单瘫（单个肢体瘫痪）" },
        { label: "无明确肢体瘫痪（仅感觉/语言/认知障碍）", value: "无明确肢体瘫痪（仅感觉/语言/认知障碍）" }
      ]
    }
  },

  onLoad() {
    console.log('✅ 终极解决方案页面加载成功！');
    this.addLog('页面加载完成');
    
    // 设置初始数据
    this.setData({
      patientName: '测试患者',
      strokeType: '缺血型',
      paralysisType: '左侧偏瘫（左上下肢瘫痪）'
    });
    
    this.addLog('初始数据设置完成');
  },

  // 添加日志
  addLog(message) {
    const timestamp = new Date().toLocaleTimeString();
    const newLog = `${timestamp}: ${message}`;
    const logs = this.data.testLogs;
    logs.push(newLog);
    
    this.setData({
      testLogs: logs
    });
    
    console.log(newLog);
  },

  // 测试按钮点击
  testButtonClick() {
    this.addLog('测试按钮被点击！');
    
    // 显示Toast
    wx.showToast({
      title: '按钮点击成功！',
      icon: 'success',
      duration: 2000
    });
    
    // 更新状态
    this.setData({
      testStatus: 'success'
    });
    
    this.addLog('状态更新为：success');
  },

  // 输入框变化
  onInputChange(e) {
    const field = e.currentTarget.dataset.field;
    const value = e.detail.value;
    
    this.setData({
      [field]: value
    });
    
    this.addLog(`${field} 更新为：${value}`);
  },

  // 单选按钮变化
  onRadioChange(e) {
    const field = e.currentTarget.dataset.field;
    const value = e.currentTarget.dataset.value;
    
    this.setData({
      [field]: value
    });
    
    this.addLog(`${field} 更新为：${value}`);
  },

  // 重置测试
  resetTest() {
    this.setData({
      testStatus: 'ready',
      testLogs: [],
      patientName: '',
      gender: '男',
      strokeType: '',
      paralysisType: ''
    });
    
    this.addLog('测试已重置');
  },

  // 生成报告
  generateReport() {
    this.addLog('开始生成报告...');
    
    // 模拟计算过程
    const price = this.calculatePrice();
    
    this.addLog(`计算完成，价格：${price}元`);
    
    // 显示结果
    wx.showModal({
      title: '评估报告',
      content: `患者：${this.data.patientName}\n类型：${this.data.strokeType}\n价格：${price}元`,
      showCancel: false
    });
  },

  // 计算价格
  calculatePrice() {
    // 简化的价格计算逻辑
    let basePrice = 100;
    
    if (this.data.strokeType === '缺血型') {
      basePrice *= 1.2;
    } else if (this.data.strokeType.includes('出血型')) {
      basePrice *= 1.5;
    }
    
    return Math.round(basePrice);
  }
});