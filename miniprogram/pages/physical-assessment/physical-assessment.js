// pages/physical-assessment/physical-assessment.js
Page({
  data: {
    // 选项数组 - 确保是简单的字符串数组
    basicDiseaseOptions: [
      '无基础病，或控制极佳',
      '1-2种基础病，药物控制基本稳定',
      '1-2种基础病，药物控制中度波动',
      '≥3种基础病，或至少1种控制差',
      '多种疾病，心/肺/肾功能不好'
    ],
    nutritionOptions: [
      '营养良好，经口进食正常',
      '轻度营养不良，或进食效率低',
      '中度营养不良，需口服营养补充(ONS)',
      '重度营养不良，需管饲营养支持（鼻管饲养）',
      '重度营养不良伴器官功能不全'
    ],
    emotionOptions: [
      '积极主动，康复意愿极强',
      '情绪稳定，能被动配合，需他人督促',
      '情绪低落/焦虑，配合度一般',
      '情绪淡漠或中度抑郁/焦虑，配合度差',
      '重度抑郁，或有攻击/拒绝行为，完全不配合'
    ],
    vitalSignsOptions: [
      '生命体征稳定（血压 / 心率 / 呼吸正常）',
      '生命体征波动（需药物维持）',
      '生命体征不稳定（需生命支持）'
    ],
    // 存储picker选中的索引
    basicDiseaseIndex: 0,
    nutritionIndex: 0,
    emotionIndex: 0,
    vitalSignsIndex: 0,
    
    // 存储显示文本 - 修正为完整短语
    basicDiseaseText: '请选择基础病控制情况',
    nutritionText: '请选择营养状况',
    emotionText: '请选择情绪状态',
    vitalSignsText: '请选择生命体征',
    
    // 存储评估值
    basicDiseaseValue: 0,
    nutritionValue: 0,
    emotionValue: 0,
    vitalSignsValue: 0
  },

  onLoad: function(options) {
    console.log('🔥 身体评估页面强制默认值修复开始');
    
    // 1. 彻底清空缓存（避免干扰）
    wx.removeStorageSync('physicalAssessment');
    console.log('✅ 身体评估缓存已清空');
    
    // 2. 接收意识状态参数
    const consciousnessType = options?.consciousnessType ? decodeURIComponent(options.consciousnessType) : '清醒';
    const app = getApp();
    app.globalData.consciousness = consciousnessType;
    console.log('接收到的意识状态:', consciousnessType);
    
    // 3. 🔥 强制设置默认值（无视缓存，优先级最高）
    const defaultFormData = {
      basicDiseaseIndex: 0,
      nutritionIndex: 0,
      emotionIndex: 0,
      vitalSignsIndex: 0,
      basicDiseaseText: '无基础病，或控制极佳',
      nutritionText: '营养良好，经口进食正常',
      emotionText: '积极主动，康复意愿极强',
      vitalSignsText: '生命体征稳定（血压 / 心率 / 呼吸正常）',
      basicDiseaseValue: 1.0,
      nutritionValue: 1.0,
      emotionValue: 1.0,
      vitalSignsValue: 1.0
    };
    
    // 4. 🔥 强制赋值到页面
    this.setData(defaultFormData, () => {
      console.log('🔥 身体评估强制默认值已赋值:', {
        基础病控制: this.data.basicDiseaseText,
        营养状况: this.data.nutritionText,
        情绪状态: this.data.emotionText,
        生命体征: this.data.vitalSignsText
      });
    });
    
    console.log('🔥 身体评估强制默认值修复完成');
  },

  // 基础病控制选择
  onBasicDiseaseChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.basicDiseaseOptions[index];
    
    // 计算评估值
    let value = 1;
    if (selectedText === '无基础病，或控制极佳') value = 1;
    else if (selectedText === '1-2种基础病，药物控制基本稳定') value = 1.1;
    else if (selectedText === '1-2种基础病，药物控制中度波动') value = 1.15;
    else if (selectedText === '≥3种基础病，或至少1种控制差') value = 1.2;
    else if (selectedText === '多种疾病，心/肺/肾功能不好') value = 1.3;
    
    console.log('基础病控制选择:', selectedText, '评估值:', value);
    
    this.setData({
      basicDiseaseIndex: index,
      basicDiseaseText: selectedText,
      basicDiseaseValue: value
    });
  },

  // 营养与代谢选择
  onNutritionChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.nutritionOptions[index];
    
    let value = 1;
    if (selectedText === '营养良好，经口进食正常') value = 1;
    else if (selectedText === '轻度营养不良，或进食效率低') value = 1.1;
    else if (selectedText === '中度营养不良，需口服营养补充(ONS)') value = 1.3;
    else if (selectedText === '重度营养不良，需管饲营养支持（鼻管饲养）') value = 1.6;
    else if (selectedText === '重度营养不良伴器官功能不全') value = 1.8;
    
    console.log('营养与代谢选择:', selectedText, '评估值:', value);
    
    this.setData({
      nutritionIndex: index,
      nutritionText: selectedText,
      nutritionValue: value
    });
  },

  // 情绪与动机选择
  onEmotionChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.emotionOptions[index];
    
    let value = 1;
    if (selectedText === '积极主动，康复意愿极强') value = 1;
    else if (selectedText === '情绪稳定，能被动配合，需他人督促') value = 1.1;
    else if (selectedText === '情绪低落/焦虑，配合度一般') value = 1.3;
    else if (selectedText === '情绪淡漠或中度抑郁/焦虑，配合度差') value = 1.5;
    else if (selectedText === '重度抑郁，或有攻击/拒绝行为，完全不配合') value = 1.8;
    
    console.log('情绪与动机选择:', selectedText, '评估值:', value);
    
    this.setData({
      emotionIndex: index,
      emotionText: selectedText,
      emotionValue: value
    });
  },

  // 生命体征稳定性选择
  onVitalSignsChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.vitalSignsOptions[index];
    
    let value = 1;
    if (selectedText === '生命体征稳定（血压 / 心率 / 呼吸正常）') value = 1;
    else if (selectedText === '生命体征波动（需药物维持）') value = 1.6;
    else if (selectedText === '生命体征不稳定（需生命支持）') value = 2;
    
    console.log('生命体征稳定性选择:', selectedText, '评估值:', value);
    
    this.setData({
      vitalSignsIndex: index,
      vitalSignsText: selectedText,
      vitalSignsValue: value
    });
  },



  // 表单提交
  submitForm: function(e) {
    console.log('身体基础评估表单提交');
    
    // 验证是否所有项都已选择
    const requiredFields = [
      { text: this.data.basicDiseaseText, label: '基础病控制' },
      { text: this.data.nutritionText, label: '营养与代谢' },
      { text: this.data.emotionText, label: '情绪与动机' },
      { text: this.data.vitalSignsText, label: '生命体征稳定性' }
    ];
    
    for (let field of requiredFields) {
      if (!field.text || field.text.includes('请选择')) {
        wx.showToast({
          title: `请选择${field.label}`,
          icon: 'none'
        });
        return;
      }
    }
    
    // 获取患者信息计算年龄
    const app = getApp();
    const patientInfo = app.globalData.patientInfo;
    let ageValue = 1;
    
    if (patientInfo && patientInfo.birthDate) {
      const birthDate = new Date(patientInfo.birthDate);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      
      if (age < 55) ageValue = 0.9;
      else if (age >= 55 && age <= 60) ageValue = 1;
      else if (age >= 61 && age <= 65) ageValue = 1.05;
      else if (age >= 66 && age <= 70) ageValue = 1.1;
      else if (age >= 71 && age <= 75) ageValue = 1.15;
      else if (age >= 76 && age <= 80) ageValue = 1.2;
      else ageValue = 1.25;
      
      console.log('年龄计算:', age, '岁，评估值:', ageValue);
    }
    
    // 组织数据
    const physicalData = {
      // 评估索引（用于恢复选择）
      basicDiseaseIndex: this.data.basicDiseaseIndex,
      nutritionIndex: this.data.nutritionIndex,
      emotionIndex: this.data.emotionIndex,
      vitalSignsIndex: this.data.vitalSignsIndex,
      
      // 显示文本
      basicDiseaseText: this.data.basicDiseaseText,
      nutritionText: this.data.nutritionText,
      emotionText: this.data.emotionText,
      vitalSignsText: this.data.vitalSignsText,
      
      // 评估值
      basicDiseaseValue: this.data.basicDiseaseValue,
      nutritionValue: this.data.nutritionValue,
      emotionValue: this.data.emotionValue,
      vitalSignsValue: this.data.vitalSignsValue,
      
      // 结构化数据（用于定价计算）
      assessmentData: {
        basicDisease: {
          label: this.data.basicDiseaseText,
          value: this.data.basicDiseaseValue
        },
        nutrition: {
          label: this.data.nutritionText,
          value: this.data.nutritionValue
        },
        emotion: {
          label: this.data.emotionText,
          value: this.data.emotionValue
        },
        vitalSigns: {
          label: this.data.vitalSignsText,
          value: this.data.vitalSignsValue
        }
      },
      ageSupportData: {
        age: { value: ageValue }
        // 家庭支持现在从患者信息获取
      }
    };
    
    console.log('身体基础评估数据:', physicalData);
    
    // 保存到全局数据
    app.globalData.physicalAssessment = physicalData;
    
    // 更新currentSession
    if (app.globalData.currentSession) {
      app.globalData.currentSession.physicalAssessment = physicalData;
    }
    
    // 保存到本地存储
    wx.setStorageSync('physicalAssessment', physicalData);
    
    console.log('身体基础评估数据已保存');
    
    wx.showToast({
      title: '评估已保存',
      icon: 'success'
    });
    
    // 跳转到功能评估页面
    setTimeout(() => {
      const app = getApp();
      wx.navigateTo({
        url: `/pages/functional-assessment/functional-assessment?consciousnessType=${encodeURIComponent(app.globalData.consciousness || '清醒')}`
      });
    }, 1500);
  }
});