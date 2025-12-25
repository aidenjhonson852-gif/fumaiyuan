// pages/functional-assessment/functional-assessment.js
const { getGlobalData, safeSetData, safeAsync, SubmitLock } = require('../../utils/safe-global.js');

Page({
  data: {
    assessmentItems: [],          // 评估项数据
    hasUnsavedChanges: false,     // 未保存更改标志
    autoSaveTimer: null,          // 自动保存计时器
    patientId: '',                // 当前患者ID
    
    // 页面生命周期控制
    isUnloaded: false,            // 页面是否已卸载
    cancelToken: null,            // 异步任务取消令牌
    
    // 14项评估选项
    walkingFunctionOptions: [
      '独立走，步态基本平稳',
      '独立行走，但步态轻微异常',
      '需用拐杖/助行器，独立行走',
      '需别人轻度扶着才能走',
      '需别人重度扶持才能挪步',
      '完全不能走(靠轮椅)',
      '完全卧床，无法坐轮椅'
    ],
    transferAbilityOptions: [
      '完全独立安全完成',
      '需监护或少量辅助',
      '需1人中度/大量扶持',
      '需2人或借助机器',
      '完全依赖，无法转移'
    ],
    upperLimbProximalOptions: [
      '胳膊能正常抬起梳头',
      '胳膊抬起能摸到桌子',
      '胳膊只能平移',
      '完全弛缓，完全无运动'
    ],
    handFineMotorOptions: [
      '能完成精细操作(写字、扣扣)',
      '能抓握释放，灵活性下降',
      '仅能粗大抓握',
      '仅有集团屈曲',
      '完全弛缓'
    ],
    swallowingSafetyOptions: [
      '正常进食/水，无呛咳',
      '饮水呛咳，或进食后有异物感',
      '进软食/糊状食物尚可，饮水呛咳',
      '仅能缓慢进食少量糊状食物，需部分鼻饲补充',
      '完全依赖鼻饲，正处于拔管训练期',
      '完全依赖鼻饲/胃造瘘，无法尝试拔管'
    ],
    listeningAbilityOptions: [
      '完全明白他人话语及复杂指令',
      '能明白日常简单对话/指令',
      '仅明白少量简单词汇/手势',
      '对语言基本无反应（感觉性失语）'
    ],
    speakingAbilityOptions: [
      '完全正常，或仅有轻微构音不清',
      '表达有障碍，但能说完整短句',
      '仅能说单词/短语',
      '仅能发个别单音',
      '完全不能说（运动性失语）'
    ],
    cognitiveFunctionOptions: [
      '认知基本正常',
      '轻度执行功能下降',
      '中度认知障碍',
      '重度认知障碍'
    ],
    selfCareAbilityOptions: [
      '完全能自理（能独立完成穿衣、洗漱、如厕、进食等）',
      '大部分自理，但需较长时间或部分辅助',
      '部分自理，需较多辅助（如只能完成一半的穿衣过程，洗漱需帮助）',
      '完全需要别人帮'
    ],
    bowelBladderControlOptions: [
      '完全能控制',
      '偶尔漏尿/便，但多数时间能控制',
      '经常漏尿/便，需用尿不湿/护理垫，有便意/尿意',
      '完全不能控制（大小便失禁，需全程护理）'
    ],
    trunkControlOptions: [
      '能独立坐稳，动态平衡好',
      '能独立坐稳，静态平衡好',
      '需用手撑着才能坐稳',
      '需靠背或他人扶着才能坐',
      '完全无法保持坐姿（瘫倒）'
    ],
    standingBalanceOptions: [
      '独立站立，单腿站>10秒',
      '独立站立，单腿站<5秒',
      '扶持下站立稳定',
      '最大辅助下勉强站立',
      '完全不能站立'
    ],
    limbSensationOptions: [
      '完全有感觉',
      '有点麻木(能感觉到但不敏感)',
      '大部分没感觉(仅深压有知觉)',
      '完全没知觉'
    ],
    facialFunctionOptions: [
      '表情正常(对称)，无流涎，闭目完全',
      '表情少，微笑稍不对称，偶有轻微流涎',
      '明显面瘫，常流涎，闭目力弱',
      '严重面瘫，口角持续漏水，闭目不全'
    ],
    
    // 存储选中的索引
    walkingFunctionIndex: 0,
    transferAbilityIndex: 0,
    upperLimbProximalIndex: 0,
    handFineMotorIndex: 0,
    swallowingSafetyIndex: 0,
    listeningAbilityIndex: 0,
    speakingAbilityIndex: 0,
    cognitiveFunctionIndex: 0,
    selfCareAbilityIndex: 0,
    bowelBladderControlIndex: 0,
    trunkControlIndex: 0,
    standingBalanceIndex: 0,
    limbSensationIndex: 0,
    facialFunctionIndex: 0,
    
    // 存储显示文本
    walkingFunctionText: '请选择行走功能',
    transferAbilityText: '请选择转移能力',
    upperLimbProximalText: '请选择上肢近端功能',
    handFineMotorText: '请选择手部精细功能',
    swallowingSafetyText: '请选择吞咽安全',
    listeningAbilityText: '请选择听懂能力',
    speakingAbilityText: '请选择说话能力',
    cognitiveFunctionText: '请选择认知功能',
    selfCareAbilityText: '请选择自理能力',
    bowelBladderControlText: '请选择二便控制',
    trunkControlText: '请选择躯干控制',
    standingBalanceText: '请选择站立平衡',
    limbSensationText: '请选择肢体感觉',
    facialFunctionText: '请选择面部功能',
    
    // 存储评估值
    walkingFunctionValue: 0,
    transferAbilityValue: 0,
    upperLimbProximalValue: 0,
    handFineMotorValue: 0,
    swallowingSafetyValue: 0,
    listeningAbilityValue: 0,
    speakingAbilityValue: 0,
    cognitiveFunctionValue: 0,
    selfCareAbilityValue: 0,
    bowelBladderControlValue: 0,
    trunkControlValue: 0,
    standingBalanceValue: 0,
    limbSensationValue: 0,
    facialFunctionValue: 0
  },

  onLoad: function(options) {
    console.log('🔥 功能评估页面强制默认值修复开始');
    
    // 1. 彻底清空缓存（避免干扰）
    wx.removeStorageSync('functionalAssessment');
    console.log('✅ 功能评估缓存已清空');
    
    // 2. 获取患者ID（从上一页传入）
    const patientId = options.patientId || 'temp_patient';
    this.setData({ patientId });
    
    // 3. 获取意识状态（优先从参数获取，否则默认清醒）
    const consciousnessType = options?.consciousnessType ? decodeURIComponent(options.consciousnessType) : '清醒';
    
    console.log('功能评估页面加载，意识状态:', consciousnessType);
    
    // 4. 根据意识状态确定显示项目数量
    let itemCount = 14;
    let subtitle = '请完成14项功能状态评估';
    
    switch (consciousnessType) {
      case '清醒':
        itemCount = 14;
        subtitle = '请完成14项功能状态评估';
        break;
      case '模糊':
        itemCount = 11;
        subtitle = '请完成11项功能状态评估';
        break;
      case '微意识':
        itemCount = 7;
        subtitle = '请完成7项功能状态评估';
        break;
      case '昏迷/植物状态':
        itemCount = 4;
        subtitle = '请完成4项功能状态评估（昏迷/植物状态）';
        break;
    }
    
    this.setData({
      consciousnessType: consciousnessType,
      itemCount: itemCount,
      subtitle: subtitle
    });
    
    // 5. 🔥 强制设置默认值（无视缓存，优先级最高）
    const defaultFormData = {
      walkingFunctionIndex: 1,
      transferAbilityIndex: 1,
      upperLimbProximalIndex: 1,
      handFineMotorIndex: 1,
      swallowingSafetyIndex: 1,
      listeningAbilityIndex: 1,
      speakingAbilityIndex: 1,
      cognitiveFunctionIndex: 1,
      selfCareAbilityIndex: 1,
      bowelBladderControlIndex: 1,
      trunkControlIndex: 1,
      standingBalanceIndex: 1,
      limbSensationIndex: 1,
      facialFunctionIndex: 1,
      
      walkingFunctionText: '独立行走，但步态轻微异常',
      transferAbilityText: '需监护或少量辅助',
      upperLimbProximalText: '胳膊抬起能摸到桌子',
      handFineMotorText: '能抓握释放，灵活性下降',
      swallowingSafetyText: '饮水呛咳，或进食后有异物感',
      listeningAbilityText: '能明白日常简单对话/指令',
      speakingAbilityText: '表达有障碍，但能说完整短句',
      cognitiveFunctionText: '轻度执行功能下降，偶有单侧忽略',
      selfCareAbilityText: '大部分自理，但需较长时间或部分辅助',
      bowelBladderControlText: '偶尔漏尿/便，但多数时间能控制',
      trunkControlText: '能独立坐稳，静态平衡好',
      standingBalanceText: '独立站立，单腿站<5秒',
      limbSensationText: '有点麻木(能感觉到但不敏感)',
      facialFunctionText: '表情少，微笑稍不对称，偶有轻微流涎',
      
      walkingFunctionValue: 1.1,
      transferAbilityValue: 1.3,
      upperLimbProximalValue: 1.1,
      handFineMotorValue: 1.2,
      swallowingSafetyValue: 1.1,
      listeningAbilityValue: 1.1,
      speakingAbilityValue: 1.1,
      cognitiveFunctionValue: 1.1,
      selfCareAbilityValue: 1.2,
      bowelBladderControlValue: 1.1,
      trunkControlValue: 1.1,
      standingBalanceValue: 1.1,
      limbSensationValue: 1.1,
      facialFunctionValue: 1.1
    };
    
    // 6. 🔥 强制赋值到页面
    this.setData(defaultFormData, () => {
      console.log('🔥 功能评估强制默认值已赋值:', {
        行走功能: this.data.walkingFunctionText,
        转移能力: this.data.transferAbilityText,
        上肢功能: this.data.upperLimbProximalText,
        意识状态: consciousnessType
      });
    });
    
    // 7. 根据意识状态动态隐藏/显示项目
    this.updateFunctionalItemsByConsciousness(consciousnessType);
    
    console.log('🔥 功能评估强制默认值修复完成');
  },

  // 各picker的change事件
  onWalkingFunctionChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.walkingFunctionOptions[index];
    
    let value = 1;
    if (selectedText === '独立走，步态基本平稳') value = 1;
    else if (selectedText === '独立行走，但步态轻微异常') value = 1.1;
    else if (selectedText === '需用拐杖/助行器，独立行走') value = 1.2;
    else if (selectedText === '需别人轻度扶着才能走') value = 1.4;
    else if (selectedText === '需别人重度扶持才能挪步') value = 1.6;
    else if (selectedText === '完全不能走(靠轮椅)') value = 1.9;
    else if (selectedText === '完全卧床，无法坐轮椅') value = 2.1;
    
    this.setData({
      walkingFunctionIndex: index,
      walkingFunctionText: selectedText,
      walkingFunctionValue: value
    });
  },

  onTransferAbilityChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.transferAbilityOptions[index];
    
    let value = 1;
    if (selectedText === '完全独立安全完成') value = 1;
    else if (selectedText === '需监护或少量辅助') value = 1.3;
    else if (selectedText === '需1人中度/大量扶持') value = 1.6;
    else if (selectedText === '需2人或借助机器') value = 1.9;
    else if (selectedText === '完全依赖，无法转移') value = 2.2;
    
    this.setData({
      transferAbilityIndex: index,
      transferAbilityText: selectedText,
      transferAbilityValue: value
    });
  },

  onUpperLimbProximalChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.upperLimbProximalOptions[index];
    
    let value = 1;
    if (selectedText === '胳膊能正常抬起梳头') value = 1;
    else if (selectedText === '胳膊抬起能摸到桌子') value = 1.1;
    else if (selectedText === '胳膊只能平移') value = 1.5;
    else if (selectedText === '完全弛缓，完全无运动') value = 1.8;
    
    this.setData({
      upperLimbProximalIndex: index,
      upperLimbProximalText: selectedText,
      upperLimbProximalValue: value
    });
  },

  onHandFineMotorChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.handFineMotorOptions[index];
    
    let value = 1;
    if (selectedText === '能完成精细操作(写字、扣扣)') value = 1;
    else if (selectedText === '能抓握释放，灵活性下降') value = 1.2;
    else if (selectedText === '仅能粗大抓握') value = 1.5;
    else if (selectedText === '仅有集团屈曲') value = 1.7;
    else if (selectedText === '完全弛缓') value = 1.9;
    
    this.setData({
      handFineMotorIndex: index,
      handFineMotorText: selectedText,
      handFineMotorValue: value
    });
  },

  onSwallowingSafetyChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.swallowingSafetyOptions[index];
    
    let value = 1;
    if (selectedText === '正常进食/水，无呛咳') value = 1;
    else if (selectedText === '饮水呛咳，或进食后有异物感') value = 1.1;
    else if (selectedText === '进软食/糊状食物尚可，饮水呛咳') value = 1.5;
    else if (selectedText === '仅能缓慢进食少量糊状食物，需部分鼻饲补充') value = 1.8;
    else if (selectedText === '完全依赖鼻饲，正处于拔管训练期') value = 2;
    else if (selectedText === '完全依赖鼻饲/胃造瘘，无法尝试拔管') value = 2.2;
    
    this.setData({
      swallowingSafetyIndex: index,
      swallowingSafetyText: selectedText,
      swallowingSafetyValue: value
    });
  },

  onListeningAbilityChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.listeningAbilityOptions[index];
    
    let value = 1;
    if (selectedText === '完全明白他人话语及复杂指令') value = 1;
    else if (selectedText === '能明白日常简单对话/指令') value = 1.1;
    else if (selectedText === '仅明白少量简单词汇/手势') value = 1.3;
    else if (selectedText === '对语言基本无反应（感觉性失语）') value = 1.7;
    
    this.setData({
      listeningAbilityIndex: index,
      listeningAbilityText: selectedText,
      listeningAbilityValue: value
    });
  },

  onSpeakingAbilityChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.speakingAbilityOptions[index];
    
    let value = 1;
    if (selectedText === '完全正常，或仅有轻微构音不清') value = 1;
    else if (selectedText === '表达有障碍，但能说完整短句') value = 1.1;
    else if (selectedText === '仅能说单词/短语') value = 1.4;
    else if (selectedText === '仅能发个别单音') value = 1.6;
    else if (selectedText === '完全不能说（运动性失语）') value = 1.8;
    
    this.setData({
      speakingAbilityIndex: index,
      speakingAbilityText: selectedText,
      speakingAbilityValue: value
    });
  },

  onCognitiveFunctionChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.cognitiveFunctionOptions[index];
    
    let value = 1;
    if (selectedText === '认知基本正常') value = 1;
    else if (selectedText === '轻度执行功能下降') value = 1.1;
    else if (selectedText === '中度认知障碍') value = 1.5;
    else if (selectedText === '重度认知障碍') value = 1.8;
    
    this.setData({
      cognitiveFunctionIndex: index,
      cognitiveFunctionText: selectedText,
      cognitiveFunctionValue: value
    });
  },

  onSelfCareAbilityChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.selfCareAbilityOptions[index];
    
    let value = 1;
    if (selectedText === '完全能自理（能独立完成穿衣、洗漱、如厕、进食等）') value = 1;
    else if (selectedText === '大部分自理，但需较长时间或部分辅助') value = 1.2;
    else if (selectedText === '部分自理，需较多辅助（如只能完成一半的穿衣过程，洗漱需帮助）') value = 1.5;
    else if (selectedText === '完全需要别人帮') value = 1.9;
    
    this.setData({
      selfCareAbilityIndex: index,
      selfCareAbilityText: selectedText,
      selfCareAbilityValue: value
    });
  },

  onBowelBladderControlChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.bowelBladderControlOptions[index];
    
    let value = 1;
    if (selectedText === '完全能控制') value = 1;
    else if (selectedText === '偶尔漏尿/便，但多数时间能控制') value = 1.1;
    else if (selectedText === '经常漏尿/便，需用尿不湿/护理垫，有便意/尿意') value = 1.4;
    else if (selectedText === '完全不能控制（大小便失禁，需全程护理）') value = 1.8;
    
    this.setData({
      bowelBladderControlIndex: index,
      bowelBladderControlText: selectedText,
      bowelBladderControlValue: value
    });
  },

  onTrunkControlChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.trunkControlOptions[index];
    
    let value = 1;
    if (selectedText === '能独立坐稳，动态平衡好') value = 1;
    else if (selectedText === '能独立坐稳，静态平衡好') value = 1.05;
    else if (selectedText === '需用手撑着才能坐稳') value = 1.2;
    else if (selectedText === '需靠背或他人扶着才能坐') value = 1.5;
    else if (selectedText === '完全无法保持坐姿（瘫倒）') value = 1.8;
    
    this.setData({
      trunkControlIndex: index,
      trunkControlText: selectedText,
      trunkControlValue: value
    });
  },

  onStandingBalanceChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.standingBalanceOptions[index];
    
    let value = 1;
    if (selectedText === '独立站立，单腿站>10秒') value = 1;
    else if (selectedText === '独立站立，单腿站<5秒') value = 1.1;
    else if (selectedText === '扶持下站立稳定') value = 1.4;
    else if (selectedText === '最大辅助下勉强站立') value = 1.7;
    else if (selectedText === '完全不能站立') value = 2;
    
    this.setData({
      standingBalanceIndex: index,
      standingBalanceText: selectedText,
      standingBalanceValue: value
    });
  },

  onLimbSensationChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.limbSensationOptions[index];
    
    let value = 1;
    if (selectedText === '完全有感觉') value = 1;
    else if (selectedText === '有点麻木(能感觉到但不敏感)') value = 1.1;
    else if (selectedText === '大部分没感觉(仅深压有知觉)') value = 1.4;
    else if (selectedText === '完全没知觉') value = 1.7;
    
    this.setData({
      limbSensationIndex: index,
      limbSensationText: selectedText,
      limbSensationValue: value
    });
  },

  onFacialFunctionChange: function(e) {
    const index = e.detail.value;
    const selectedText = this.data.facialFunctionOptions[index];
    
    let value = 1;
    if (selectedText === '表情正常(对称)，无流涎，闭目完全') value = 1;
    else if (selectedText === '表情少，微笑稍不对称，偶有轻微流涎') value = 1.1;
    else if (selectedText === '明显面瘫，常流涎，闭目力弱') value = 1.4;
    else if (selectedText === '严重面瘫，口角持续漏水，闭目不全') value = 1.7;
    
    this.setData({
      facialFunctionIndex: index,
      facialFunctionText: selectedText,
      facialFunctionValue: value
    });
  },

  // 初始化评估项 - 按照Excel表格的正确顺序
  initAssessmentItems: function() {
    const items = [
      { id: 1, name: '行走功能', value: null, options: this.data.walkingFunctionOptions, required: true },
      { id: 2, name: '转移能力', value: null, options: this.data.transferAbilityOptions, required: true },
      { id: 3, name: '上肢近端功能', value: null, options: this.data.upperLimbProximalOptions, required: true },
      { id: 4, name: '手部精细功能', value: null, options: this.data.handFineMotorOptions, required: true },
      { id: 5, name: '吞咽安全', value: null, options: this.data.swallowingSafetyOptions, required: true },
      { id: 6, name: '听懂能力', value: null, options: this.data.listeningAbilityOptions, required: true },
      { id: 7, name: '说话能力', value: null, options: this.data.speakingAbilityOptions, required: true },
      { id: 8, name: '认知功能', value: null, options: this.data.cognitiveFunctionOptions, required: true },
      { id: 9, name: '自理能力', value: null, options: this.data.selfCareAbilityOptions, required: true },
      { id: 10, name: '二便控制', value: null, options: this.data.bowelBladderControlOptions, required: true },
      { id: 11, name: '躯干控制', value: null, options: this.data.trunkControlOptions, required: true },
      { id: 12, name: '站立平衡', value: null, options: this.data.standingBalanceOptions, required: true },
      { id: 13, name: '肢体感觉', value: null, options: this.data.limbSensationOptions, required: false },
      { id: 14, name: '面部功能', value: null, options: this.data.facialFunctionOptions, required: false }
    ];
    this.setData({ assessmentItems: items });
  },

  // 选项改变事件
  onOptionChange: function(e) {
    const { id, value } = e.detail;
    const index = this.data.assessmentItems.findIndex(item => item.id === id);
    
    if (index !== -1) {
      this.setData({
        [`assessmentItems[${index}].value`]: value,
        hasUnsavedChanges: true
      });
      
      // 触发自动保存（防抖）
      this.triggerAutoSave();
    }
  },

  // 触发自动保存（防抖1秒）
  triggerAutoSave: function() {
    clearTimeout(this.data.autoSaveTimer);
    
    const timer = setTimeout(() => {
      this.saveAssessmentData();
    }, 1000);
    
    this.setData({ autoSaveTimer: timer });
  },

  // 保存评估数据
  saveAssessmentData: async function() {
    try {
      // 保存到云数据库
      const db = wx.cloud.database();
      await db.collection('assessment_drafts').add({
        data: {
          patientId: this.data.patientId,
          assessmentType: 'function',
          data: this.data.assessmentItems,
          lastSaved: new Date(),
          completed: false
        }
      });
      
      this.setData({ hasUnsavedChanges: false });
      
      // 显示保存成功提示（可选）
      wx.showToast({
        title: '已自动保存',
        icon: 'success',
        duration: 1000
      });
    } catch (error) {
      console.error('保存失败:', error);
      // 如果集合不存在，不显示错误，只是静默忽略
      if (error.errCode === -502005) {
        console.log('数据库集合尚未初始化，跳过自动保存');
      }
    }
  },

  // 安全加载已保存的数据
  loadSavedData: async function(patientId, cancelToken = null) {
    // 检查云开发是否可用
    if (!wx.cloud) {
      console.log('云开发未初始化，跳过加载保存数据');
      return;
    }

    // 检查取消令牌
    if (cancelToken && cancelToken.isCanceled) {
      console.log('加载操作已取消');
      return;
    }

    // 确保云开发已初始化
    try {
      const cloudAvailable = getGlobalData('cloudAvailable', false);
      if (!cloudAvailable) {
        console.log('云开发不可用，跳过加载保存数据');
        return;
      }
    } catch (error) {
      console.warn('检查云开发状态失败:', error);
      return;
    }
    
    try {
      const db = wx.cloud.database();
      const result = await safeAsync(async () => {
        return await db.collection('assessment_drafts')
          .where({ patientId, assessmentType: 'function' })
          .orderBy('lastSaved', 'desc')
          .limit(1)
          .get();
      }, cancelToken);
      
      // 再次检查取消状态
      if (cancelToken && cancelToken.isCanceled) {
        console.log('加载操作已取消');
        return;
      }
      
      if (result.data && result.data.length > 0) {
        const savedData = result.data[0];
        safeSetData.call(this, {
          assessmentItems: savedData.data || []
        });
        
        if (!this.data.isUnloaded) {
          wx.showToast({
            title: '已恢复上次记录',
            icon: 'info',
            duration: 1500
          });
        }
      }
    } catch (error) {
      // 如果集合不存在，不显示错误，只是静默忽略
      if (error.errCode === -502005) {
        console.log('数据库集合尚未初始化，跳过加载保存数据');
      } else if (error.message !== '操作已取消') {
        console.error('加载保存数据失败:', error);
      }
    }
  },

  // 页面卸载前保存
  onUnload: function() {
    if (this.data.hasUnsavedChanges) {
      this.saveAssessmentData();
    }
  },

  // 提交评估
  submitAssessment: async function() {
    // 1. 验证所有项都已填写
    const isComplete = this.data.assessmentItems.every(item => item.value !== null);
    if (!isComplete) {
      wx.showModal({
        title: '提示',
        content: '请完成所有评估项目后再提交',
        showCancel: false
      });
      return;
    }

    // 2. 保存最终版本
    await this.saveAssessmentData();
    
    // 3. 标记为已完成
    const db = wx.cloud.database();
    await db.collection('assessment_drafts')
      .where({ patientId: this.data.patientId, assessmentType: 'function' })
      .update({
        data: { completed: true }
      });

    // 4. 跳转到定价页面
    wx.navigateTo({
      url: `/pages/pricing-result/pricing-result?patientId=${this.data.patientId}`
    });
  },

  // 新增函数：根据意识状态更新功能项显示
  updateFunctionalItemsByConsciousness: function(consciousness) {
    const items = {
      walkingFunction: false,      // 行走功能
      transferAbility: false,      // 转移能力
      upperLimbProximal: false,    // 上肢近端功能
      handFineMotor: false,        // 手部精细功能
      swallowingSafety: false,     // 吞咽安全
      listeningAbility: false,     // 听懂能力
      speakingAbility: false,      // 说话能力
      cognitiveFunction: false,    // 认知功能
      selfCareAbility: false,      // 自理能力
      bowelBladderControl: false,  // 二便控制
      trunkControl: false,         // 躯干控制
      standingBalance: false,      // 站立平衡
      limbSensation: false,        // 肢体感觉
      facialFunction: false        // 面部功能
    };
    
    // 序号映射对象
    const itemIndexes = {};
    let currentIndex = 1;
    
      // 根据Word文档第4章"跳转逻辑设计"设置不同意识状态的功能项
      // 按照Excel表格的正确顺序：1-行走功能, 2-转移能力, 3-上肢近端功能, 4-手部精细功能, 5-吞咽安全, 6-听懂能力, 7-说话能力, 8-认知功能, 9-自理能力, 10-二便控制, 11-躯干控制, 12-站立平衡, 13-肢体感觉, 14-面部功能
      switch (consciousness) {
        case '清醒':
          // 清醒状态：显示14项，序号1-14
          const consciousItems = [
            'walkingFunction',      // 1. 行走功能
            'transferAbility',      // 2. 转移能力
            'upperLimbProximal',    // 3. 上肢近端功能
            'handFineMotor',        // 4. 手部精细功能
            'swallowingSafety',     // 5. 吞咽安全
            'listeningAbility',     // 6. 听懂能力
            'speakingAbility',      // 7. 说话能力
            'cognitiveFunction',    // 8. 认知功能
            'selfCareAbility',      // 9. 自理能力
            'bowelBladderControl',  // 10. 二便控制
            'trunkControl',         // 11. 躯干控制
            'standingBalance',      // 12. 站立平衡
            'limbSensation',        // 13. 肢体感觉
            'facialFunction'        // 14. 面部功能
          ];
          consciousItems.forEach(key => {
            items[key] = true;
            itemIndexes[key] = currentIndex++;
          });
          break;
          
        case '模糊':
          // 模糊状态：显示11项（移除说话能力、上肢近端能力、手部精细功能），序号1-11
          const fuzzyItems = [
            'walkingFunction',      // 1. 行走功能
            'transferAbility',      // 2. 转移能力
            'swallowingSafety',     // 3. 吞咽安全
            'listeningAbility',     // 4. 听懂能力
            'cognitiveFunction',    // 5. 认知功能
            'selfCareAbility',      // 6. 自理能力
            'bowelBladderControl',  // 7. 二便控制
            'trunkControl',         // 8. 躯干控制
            'standingBalance',      // 9. 站立平衡
            'limbSensation',        // 10. 肢体感觉
            'facialFunction'        // 11. 面部功能
          ];
          fuzzyItems.forEach(key => {
            items[key] = true;
            itemIndexes[key] = currentIndex++;
          });
          break;
          
        case '微意识':
          // 微意识状态：显示7项，序号1-7
          const microItems = [
            'transferAbility',      // 1. 转移能力
            'swallowingSafety',     // 2. 吞咽安全
            'selfCareAbility',      // 3. 自理能力
            'bowelBladderControl',  // 4. 二便控制
            'trunkControl',         // 5. 躯干控制
            'limbSensation',        // 6. 肢体感觉
            'facialFunction'        // 7. 面部功能
          ];
          microItems.forEach(key => {
            items[key] = true;
            itemIndexes[key] = currentIndex++;
          });
          break;
          
        case '昏迷/植物状态':
          // 昏迷状态：显示4项，序号1-4
          const comaItems = [
            'transferAbility',      // 1. 转移能力
            'swallowingSafety',     // 2. 吞咽安全
            'bowelBladderControl',  // 3. 二便控制
            'selfCareAbility'       // 4. 自理能力
          ];
          comaItems.forEach(key => {
            items[key] = true;
            itemIndexes[key] = currentIndex++;
          });
          break;
      }
    
    this.setData({ 
      functionalItems: items,
      itemIndexes: itemIndexes
    });
    console.log('根据意识状态更新功能项显示:', consciousness, items, itemIndexes);
  },

  // 表单提交
  submitForm: function(e) {
    console.log('功能评估表单提交');
    
    // 根据意识状态确定需要验证的字段
    let requiredFields = [];
    
    switch (this.data.consciousnessType) {
      case '清醒':
        // 清醒状态：验证14项
        requiredFields = [
          { field: 'speakingAbility', text: this.data.speakingAbilityText, label: '说话能力', index: 'speakingAbilityIndex' },
          { field: 'listeningAbility', text: this.data.listeningAbilityText, label: '听懂能力', index: 'listeningAbilityIndex' },
          { field: 'cognitiveFunction', text: this.data.cognitiveFunctionText, label: '认知功能', index: 'cognitiveFunctionIndex' },
          { field: 'upperLimbProximal', text: this.data.upperLimbProximalText, label: '上肢近端功能', index: 'upperLimbProximalIndex' },
          { field: 'handFineMotor', text: this.data.handFineMotorText, label: '手部精细功能', index: 'handFineMotorIndex' },
          { field: 'trunkControl', text: this.data.trunkControlText, label: '躯干控制', index: 'trunkControlIndex' },
          { field: 'standingBalance', text: this.data.standingBalanceText, label: '站立平衡', index: 'standingBalanceIndex' },
          { field: 'walkingFunction', text: this.data.walkingFunctionText, label: '行走功能', index: 'walkingFunctionIndex' },
          { field: 'limbSensation', text: this.data.limbSensationText, label: '肢体感觉', index: 'limbSensationIndex' },
          { field: 'swallowingSafety', text: this.data.swallowingSafetyText, label: '吞咽安全', index: 'swallowingSafetyIndex' },
          { field: 'facialFunction', text: this.data.facialFunctionText, label: '面部功能', index: 'facialFunctionIndex' },
          { field: 'transferAbility', text: this.data.transferAbilityText, label: '转移能力', index: 'transferAbilityIndex' },
          { field: 'bowelBladderControl', text: this.data.bowelBladderControlText, label: '二便控制', index: 'bowelBladderControlIndex' },
          { field: 'selfCareAbility', text: this.data.selfCareAbilityText, label: '自理能力', index: 'selfCareAbilityIndex' }
        ];
        break;
        
      case '模糊':
        // 模糊状态：验证11项（移除说话能力、上肢近端能力、手部精细功能）
        requiredFields = [
          { field: 'listeningAbility', text: this.data.listeningAbilityText, label: '听懂能力', index: 'listeningAbilityIndex' },
          { field: 'cognitiveFunction', text: this.data.cognitiveFunctionText, label: '认知功能', index: 'cognitiveFunctionIndex' },
          { field: 'trunkControl', text: this.data.trunkControlText, label: '躯干控制', index: 'trunkControlIndex' },
          { field: 'standingBalance', text: this.data.standingBalanceText, label: '站立平衡', index: 'standingBalanceIndex' },
          { field: 'walkingFunction', text: this.data.walkingFunctionText, label: '行走功能', index: 'walkingFunctionIndex' },
          { field: 'limbSensation', text: this.data.limbSensationText, label: '肢体感觉', index: 'limbSensationIndex' },
          { field: 'swallowingSafety', text: this.data.swallowingSafetyText, label: '吞咽安全', index: 'swallowingSafetyIndex' },
          { field: 'facialFunction', text: this.data.facialFunctionText, label: '面部功能', index: 'facialFunctionIndex' },
          { field: 'transferAbility', text: this.data.transferAbilityText, label: '转移能力', index: 'transferAbilityIndex' },
          { field: 'bowelBladderControl', text: this.data.bowelBladderControlText, label: '二便控制', index: 'bowelBladderControlIndex' },
          { field: 'selfCareAbility', text: this.data.selfCareAbilityText, label: '自理能力', index: 'selfCareAbilityIndex' }
        ];
        break;
        
      case '微意识':
        // 微意识状态：验证7项
        requiredFields = [
          { field: 'trunkControl', text: this.data.trunkControlText, label: '躯干控制', index: 'trunkControlIndex' },
          { field: 'limbSensation', text: this.data.limbSensationText, label: '肢体感觉', index: 'limbSensationIndex' },
          { field: 'swallowingSafety', text: this.data.swallowingSafetyText, label: '吞咽安全', index: 'swallowingSafetyIndex' },
          { field: 'facialFunction', text: this.data.facialFunctionText, label: '面部功能', index: 'facialFunctionIndex' },
          { field: 'transferAbility', text: this.data.transferAbilityText, label: '转移能力', index: 'transferAbilityIndex' },
          { field: 'bowelBladderControl', text: this.data.bowelBladderControlText, label: '二便控制', index: 'bowelBladderControlIndex' },
          { field: 'selfCareAbility', text: this.data.selfCareAbilityText, label: '自理能力', index: 'selfCareAbilityIndex' }
        ];
        break;
        
      case '昏迷/植物状态':
        // 昏迷状态：验证4项
        requiredFields = [
          { field: 'swallowingSafety', text: this.data.swallowingSafetyText, label: '吞咽安全', index: 'swallowingSafetyIndex' },
          { field: 'transferAbility', text: this.data.transferAbilityText, label: '转移能力', index: 'transferAbilityIndex' },
          { field: 'bowelBladderControl', text: this.data.bowelBladderControlText, label: '二便控制', index: 'bowelBladderControlIndex' },
          { field: 'selfCareAbility', text: this.data.selfCareAbilityText, label: '自理能力', index: 'selfCareAbilityIndex' }
        ];
        break;
    }
    
    // 找到第一个未填写的项
    for (let field of requiredFields) {
      if (!field.text || field.text.includes('请选择')) {
        wx.showModal({
          title: '评估未完成',
          content: `请选择${field.label}后再提交`,
          showCancel: false,
          confirmText: '去填写'
        });
        
        // 滚动到对应的picker
        this.scrollToField(field.field);
        return;
      }
    }
    
    // 新增直接定级关键指标判断（匹配制度附录一）
    const functionalData = {
      // 索引数据
      walkingFunctionIndex: this.data.walkingFunctionIndex,
      transferAbilityIndex: this.data.transferAbilityIndex,
      upperLimbProximalIndex: this.data.upperLimbProximalIndex,
      handFineMotorIndex: this.data.handFineMotorIndex,
      swallowingSafetyIndex: this.data.swallowingSafetyIndex,
      listeningAbilityIndex: this.data.listeningAbilityIndex,
      speakingAbilityIndex: this.data.speakingAbilityIndex,
      cognitiveFunctionIndex: this.data.cognitiveFunctionIndex,
      selfCareAbilityIndex: this.data.selfCareAbilityIndex,
      bowelBladderControlIndex: this.data.bowelBladderControlIndex,
      trunkControlIndex: this.data.trunkControlIndex,
      standingBalanceIndex: this.data.standingBalanceIndex,
      limbSensationIndex: this.data.limbSensationIndex,
      facialFunctionIndex: this.data.facialFunctionIndex,
      
      // 显示文本
      walkingFunctionText: this.data.walkingFunctionText,
      transferAbilityText: this.data.transferAbilityText,
      upperLimbProximalText: this.data.upperLimbProximalText,
      handFineMotorText: this.data.handFineMotorText,
      swallowingSafetyText: this.data.swallowingSafetyText,
      listeningAbilityText: this.data.listeningAbilityText,
      speakingAbilityText: this.data.speakingAbilityText,
      cognitiveFunctionText: this.data.cognitiveFunctionText,
      selfCareAbilityText: this.data.selfCareAbilityText,
      bowelBladderControlText: this.data.bowelBladderControlText,
      trunkControlText: this.data.trunkControlText,
      standingBalanceText: this.data.standingBalanceText,
      limbSensationText: this.data.limbSensationText,
      facialFunctionText: this.data.facialFunctionText,
      
      // 评估值
      walkingFunctionValue: this.data.walkingFunctionValue,
      transferAbilityValue: this.data.transferAbilityValue,
      upperLimbProximalValue: this.data.upperLimbProximalValue,
      handFineMotorValue: this.data.handFineMotorValue,
      swallowingSafetyValue: this.data.swallowingSafetyValue,
      listeningAbilityValue: this.data.listeningAbilityValue,
      speakingAbilityValue: this.data.speakingAbilityValue,
      cognitiveFunctionValue: this.data.cognitiveFunctionValue,
      selfCareAbilityValue: this.data.selfCareAbilityValue,
      bowelBladderControlValue: this.data.bowelBladderControlValue,
      trunkControlValue: this.data.trunkControlValue,
      standingBalanceValue: this.data.standingBalanceValue,
      limbSensationValue: this.data.limbSensationValue,
      facialFunctionValue: this.data.facialFunctionValue,
      
      // 新增直接定级关键指标判断（匹配制度附录一）
      isCompletelyBedridden: this.data.walkingFunctionIndex >= 5 && this.data.transferAbilityIndex >= 3, // 完全卧床：行走功能≥5（完全不能走/完全卧床）+转移能力≥3（需2人或完全依赖）
      isTotalNasalFeeding: this.data.swallowingSafetyIndex >= 4, // 完全鼻饲依赖：吞咽安全≥4（完全依赖鼻饲）
      isSevereDisability: this.data.selfCareAbilityIndex >= 2 && this.data.transferAbilityIndex >= 3, // 重度障碍：自理能力≥2（部分/完全需要别人帮）+转移能力≥3（需2人或完全依赖）
      isSevereAphasia: this.data.speakingAbilityIndex >= 3, // 重度失语：说话能力≥3（仅能发单音/完全不能说）
      isSevereSwallowingDisorder: this.data.swallowingSafetyIndex >= 3, // 严重吞咽障碍：吞咽安全≥3（仅能进食少量糊状/完全鼻饲依赖）
      cannotStand: this.data.walkingFunctionIndex >= 4 && this.data.transferAbilityIndex <= 2, // 不能站立：行走功能≥4（需重度扶持/完全不能走/完全卧床）+转移能力≤2（需1人扶持）
      cannotTakeCareOfSelf: this.data.selfCareAbilityIndex >= 2, // 不能自理：自理能力≥2（部分/完全需要别人帮）
      totalIncontinence: this.data.bowelBladderControlIndex >= 3, // 完全二便失禁：二便控制≥3（经常漏尿/完全不能控制）
      cannotSit: this.data.trunkControlIndex >= 3, // 完全不能坐：躯干控制≥3（需靠背/完全瘫倒）
      
      // 结构化数据（用于定价计算）
      assessmentData: {
        walkingFunction: {
          label: this.data.walkingFunctionText,
          value: this.data.walkingFunctionValue
        },
        transferAbility: {
          label: this.data.transferAbilityText,
          value: this.data.transferAbilityValue
        },
        upperLimbProximal: {
          label: this.data.upperLimbProximalText,
          value: this.data.upperLimbProximalValue
        },
        handFineMotor: {
          label: this.data.handFineMotorText,
          value: this.data.handFineMotorValue
        },
        swallowingSafety: {
          label: this.data.swallowingSafetyText,
          value: this.data.swallowingSafetyValue
        },
        listeningAbility: {
          label: this.data.listeningAbilityText,
          value: this.data.listeningAbilityValue
        },
        speakingAbility: {
          label: this.data.speakingAbilityText,
          value: this.data.speakingAbilityValue
        },
        cognitiveFunction: {
          label: this.data.cognitiveFunctionText,
          value: this.data.cognitiveFunctionValue
        },
        selfCareAbility: {
          label: this.data.selfCareAbilityText,
          value: this.data.selfCareAbilityValue
        },
        bowelBladderControl: {
          label: this.data.bowelBladderControlText,
          value: this.data.bowelBladderControlValue
        },
        trunkControl: {
          label: this.data.trunkControlText,
          value: this.data.trunkControlValue
        },
        standingBalance: {
          label: this.data.standingBalanceText,
          value: this.data.standingBalanceValue
        },
        limbSensation: {
          label: this.data.limbSensationText,
          value: this.data.limbSensationValue
        },
        facialFunction: {
          label: this.data.facialFunctionText,
          value: this.data.facialFunctionValue
        }
      }
    };
    
    console.log('功能评估数据:', functionalData);
    
    // 打印直接定级关键指标
    console.log('✅ 直接定级关键指标已收集（用于制度第六条）:');
    console.log('- 是否完全卧床:', functionalData.isCompletelyBedridden);
    console.log('- 是否完全鼻饲依赖:', functionalData.isTotalNasalFeeding);
    console.log('- 是否重度障碍:', functionalData.isSevereDisability);
    console.log('- 是否重度失语:', functionalData.isSevereAphasia);
    console.log('- 是否严重吞咽障碍:', functionalData.isSevereSwallowingDisorder);
    console.log('- 是否不能站立:', functionalData.cannotStand);
    console.log('- 是否不能自理:', functionalData.cannotTakeCareOfSelf);
    console.log('- 是否完全二便失禁:', functionalData.totalIncontinence);
    console.log('- 是否完全不能坐:', functionalData.cannotSit);
    
    // 保存到全局数据
    const app = getApp();
    app.globalData.functionalAssessment = functionalData;
    // 也保存到assessmentData结构中
    app.globalData.assessmentData = app.globalData.assessmentData || {};
    app.globalData.assessmentData.functionalAssessment = functionalData.assessmentData;
    
    // 保存到本地存储
    wx.setStorageSync('functionalAssessment', functionalData);
    
    console.log('功能评估数据已保存');
    
    wx.showToast({
      title: '功能评估已保存',
      icon: 'success'
    });
    
    // 跳转到定价结果页面（不闪烁，直接跳转）
    wx.navigateTo({
      url: '/pages/pricing-result/pricing-result'
    });
  },

  // 滚动到指定字段
  scrollToField: function(fieldName) {
    // 使用 wx.pageScrollTo 滚动到对应的picker位置
    wx.pageScrollTo({
      selector: `#${fieldName}Picker`,
      duration: 300
    });
  }
});