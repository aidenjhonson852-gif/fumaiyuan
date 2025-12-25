// pages/neural-assessment/neural-assessment.js
Page({
  data: {
    // 修复：使用数组直接存储选项字符串，不要用对象
    strokeLocationOptions: [
      '腔隙性梗死 (＜1.5cm)，非关键功能区',
      '基底节 / 放射冠区梗死，导致轻度偏瘫',
      '大脑中动脉流域皮层支梗死，导致中度偏瘫',
      '大脑中动脉流域主干梗死，导致重度偏瘫',
      '脑干 / 丘脑梗死',
      '脑出血 (＜30ml)，非关键区',
      '脑出血 (30-60ml) 或关键区出血',
      '脑出血 (＞60ml) 或原发性脑干出血'
    ],
    lesionRangeOptions: [
      '单发病灶',
      '2-3 个散在病灶',
      '多发腔隙性梗死',
      '双侧半球受累'
    ],
    complicationsOptions: [
      '无并发症',
      '轻度脑水肿',
      '中线移位 / 脑疝风险',
      '继发出血 / 癫痫',
      '意识障碍合并脑疝风险'
    ],
    recurrenceOptions: [
      '首次发病',
      '复发 2 次，新发病灶非关键区',
      '复发≥3 次，或多发腔隙状态',
      '新旧病灶累及双侧半球'
    ],
    // 存储评估值
    strokeLocationValue: 0,
    lesionRangeValue: 0,
    complicationsValue: 0,
    recurrenceValue: 0,
    
    // 存储显示文本
    strokeLocationText: '请选择卒中类型与部位',
    lesionRangeText: '请选择病灶范围与数量',
    complicationsText: '请选择急性期并发症',
    recurrenceText: '请选择复发与累积损伤'
  },

  onLoad: function(options) {
    console.log('🔥 神经评估页面强制默认值修复开始');
    
    // 1. 彻底清空缓存（避免干扰）
    wx.removeStorageSync('neuralAssessment');
    console.log('✅ 神经评估缓存已清空');
    
    // 2. 接收意识状态参数
    const consciousnessType = options?.consciousnessType ? decodeURIComponent(options.consciousnessType) : '清醒';
    const app = getApp();
    app.globalData.consciousness = consciousnessType;
    console.log('接收到的意识状态:', consciousnessType);
    
    // 3. 🔥 强制设置默认值（无视缓存，优先级最高）
    const defaultFormData = {
      strokeLocationValue: 1.2, // 基底节第二项
      lesionRangeValue: 1.2, // 多发腔隙性梗死
      complicationsValue: 1.0, // 无并发症
      recurrenceValue: 1.15, // 复发2次
      strokeLocationText: '基底节 / 放射冠区梗死，导致轻度偏瘫',
      lesionRangeText: '多发腔隙性梗死',
      complicationsText: '无并发症',
      recurrenceText: '复发 2 次，新发病灶非关键区'
    };
    
    // 4. 🔥 强制赋值到页面
    this.setData(defaultFormData, () => {
      console.log('🔥 神经评估强制默认值已赋值:', {
        卒中部位: this.data.strokeLocationText,
        病灶范围: this.data.lesionRangeText,
        并发症: this.data.complicationsText,
        复发次数: this.data.recurrenceText
      });
    });
    
    console.log('🔥 神经评估强制默认值修复完成');
  },

  // 卒中类型与部位选择
  onStrokeLocationChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.strokeLocationOptions[index];
    
    // 根据选择计算评估值
    let value = 1;
    if (selectedText === '腔隙性梗死 (＜1.5cm)，非关键功能区') value = 1;
    else if (selectedText === '基底节 / 放射冠区梗死，导致轻度偏瘫') value = 1.2;
    else if (selectedText === '大脑中动脉流域皮层支梗死，导致中度偏瘫') value = 1.4;
    else if (selectedText === '大脑中动脉流域主干梗死，导致重度偏瘫') value = 1.6;
    else if (selectedText === '脑干 / 丘脑梗死') value = 1.7;
    else if (selectedText === '脑出血 (＜30ml)，非关键区') value = 1.3;
    else if (selectedText === '脑出血 (30-60ml) 或关键区出血') value = 1.6;
    else if (selectedText === '脑出血 (＞60ml) 或原发性脑干出血') value = 1.9;
    
    this.setData({
      strokeLocationValue: value,
      strokeLocationText: selectedText
    });
  },

  // 病灶范围与数量选择
  onLesionRangeChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.lesionRangeOptions[index];
    
    let value = 1;
    if (selectedText === '单发病灶') value = 1;
    else if (selectedText === '2-3 个散在病灶') value = 1.1;
    else if (selectedText === '多发腔隙性梗死') value = 1.2;
    else if (selectedText === '双侧半球受累') value = 1.4;
    
    this.setData({
      lesionRangeValue: value,
      lesionRangeText: selectedText
    });
  },

  // 急性期并发症选择
  onComplicationsChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.complicationsOptions[index];
    
    let value = 1;
    if (selectedText === '无并发症') value = 1;
    else if (selectedText === '轻度脑水肿') value = 1.1;
    else if (selectedText === '中线移位 / 脑疝风险') value = 1.3;
    else if (selectedText === '继发出血 / 癫痫') value = 1.5;
    else if (selectedText === '意识障碍合并脑疝风险') value = 1.6;
    
    this.setData({
      complicationsValue: value,
      complicationsText: selectedText
    });
  },

  // 复发与累积损伤选择
  onRecurrenceChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.recurrenceOptions[index];
    
    let value = 1;
    if (selectedText === '首次发病') value = 1;
    else if (selectedText === '复发 2 次，新发病灶非关键区') value = 1.15;
    else if (selectedText === '复发≥3 次，或多发腔隙状态') value = 1.3;
    else if (selectedText === '新旧病灶累及双侧半球') value = 1.5;
    
    this.setData({
      recurrenceValue: value,
      recurrenceText: selectedText
    });
  },



  // 表单提交
  submitForm: function(e) {
    console.log('神经损伤评估表单提交');
    
    // 验证是否所有项都已选择
    if (!this.data.strokeLocationText || this.data.strokeLocationText.includes('请选择')) {
      wx.showToast({
        title: '请选择卒中类型与部位',
        icon: 'none'
      });
      return;
    }
    
    if (!this.data.lesionRangeText || this.data.lesionRangeText.includes('请选择')) {
      wx.showToast({
        title: '请选择病灶范围与数量',
        icon: 'none'
      });
      return;
    }
    
    if (!this.data.complicationsText || this.data.complicationsText.includes('请选择')) {
      wx.showToast({
        title: '请选择急性期并发症',
        icon: 'none'
      });
      return;
    }
    
    if (!this.data.recurrenceText || this.data.recurrenceText.includes('请选择')) {
      wx.showToast({
        title: '请选择复发与累积损伤',
        icon: 'none'
      });
      return;
    }
    

    
    // 组织数据
    const neuralData = {
      // 原始值（用于显示）
      strokeLocation: { 
        label: this.data.strokeLocationText,
        value: this.data.strokeLocationValue 
      },
      lesionRange: { 
        label: this.data.lesionRangeText,
        value: this.data.lesionRangeValue 
      },
      complications: { 
        label: this.data.complicationsText,
        value: this.data.complicationsValue 
      },
      recurrence: { 
        label: this.data.recurrenceText,
        value: this.data.recurrenceValue 
      }
    };
    
    console.log('神经损伤评估数据:', neuralData);
    
    // 保存到全局数据
    const app = getApp();
    app.globalData.neuralAssessment = neuralData;
    
    // 更新currentSession
    if (app.globalData.currentSession) {
      app.globalData.currentSession.neuralAssessment = neuralData;
    }
    
    // 保存到本地存储
    wx.setStorageSync('neuralAssessment', neuralData);
    
    console.log('神经损伤评估数据已保存');
    
    // 跳转到身体基础评估页面
    wx.navigateTo({
      url: `/pages/physical-assessment/physical-assessment?consciousnessType=${encodeURIComponent(app.globalData.consciousness || '清醒')}`
    });
  }
});