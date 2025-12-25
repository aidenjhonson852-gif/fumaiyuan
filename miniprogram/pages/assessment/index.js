Page({
  data: {
    currentStep: 1,    // 当前步骤
    totalSteps: 6,     // 总步骤
    progressPercent: 17, // 进度百分比
    loading: false,    // 加载状态
    showSubmitConfirm: false, // 提交确认弹窗

    // 1. 基本信息
    patientName: '',
    gender: '男',
    birthDate: '',
    strokeType: '',
    paralysisType: '',
    onsetDate: '',
    assessmentDate: '',

    // 2. 意识状态
    consciousness: '',

    // 3. 神经损伤维度
    strokeTypeAndLocation: '',
    lesionRange: '',
    acuteComplication: '',
    recurrence: '',

    // 4. 身体基础维度
    diseaseControl: '',
    nutrition: '',
    emotion: '',
    vitalSigns: '',

    // 5. 功能状态维度（14个子项）
    speakingAbility: '',
    understandingAbility: '',
    cognitiveFunction: '',
    upperLimbFunction: '',
    handFunction: '',
    trunkControl: '',
    standingBalance: '',
    walkingAbility: '',
    limbSensation: '',
    swallowingSafety: '',
    facialFunction: '',
    transferAbility: '',
    continence: '',
    selfCare: '',

    // 6. 病龄与支持
    familySupport: '',

    // 选项配置（直接用，无需修改）
    options: {
      // 卒中类型
      strokeTypeOptions: [
        { label: "缺血型", value: "缺血型" },
        { label: "出血型（<30ml），非关键区", value: "出血型（<30ml），非关键区" },
        { label: "出血型（30-60ml）或关键区出血", value: "出血型（30-60ml）或关键区出血" },
        { label: "出血型（>60ml）或原发性脑干出血", value: "出血型（>60ml）或原发性脑干出血" },
        { label: "混合型", value: "混合型" }
      ],
      // 瘫痪侧别
      paralysisTypeOptions: [
        { label: "左侧偏瘫（左上下肢瘫痪）", value: "左侧偏瘫（左上下肢瘫痪）" },
        { label: "右侧偏瘫（右上下肢瘫痪）", value: "右侧偏瘫（右上下肢瘫痪）" },
        { label: "双侧偏瘫（双侧肢体瘫痪，程度可不对称）", value: "双侧偏瘫（双侧肢体瘫痪，程度可不对称）" },
        { label: "四肢瘫/全瘫（四肢完全性瘫痪）", value: "四肢瘫/全瘫（四肢完全性瘫痪）" },
        { label: "交叉瘫（一侧上肢+对侧下肢瘫痪）", value: "交叉瘫（一侧上肢+对侧下肢瘫痪）" },
        { label: "单瘫（单个肢体瘫痪）", value: "单瘫（单个肢体瘫痪）" },
        { label: "无明确肢体瘫痪（仅感觉/语言/认知障碍）", value: "无明确肢体瘫痪（仅感觉/语言/认知障碍）" }
      ],
      // 意识状态
      consciousnessOptions: [
        { label: "清醒", value: "清醒" },
        { label: "模糊", value: "模糊" },
        { label: "微意识", value: "微意识" },
        { label: "昏迷/植物状态", value: "昏迷/植物状态" }
      ],
      // 其他选项（已简化，直接用）
      strokeTypeAndLocationOptions: [
        { label: "1.0-腔隙性梗死 (<1.5cm)，非关键功能区", value: "腔隙性梗死 (<1.5cm)，非关键功能区" },
        { label: "1.2-基底节 / 放射冠区梗死，导致轻度偏瘫", value: "基底节 / 放射冠区梗死，导致轻度偏瘫" },
        { label: "1.4-大脑中动脉流域皮层支梗死，导致中度偏瘫", value: "大脑中动脉流域皮层支梗死，导致中度偏瘫" },
        { label: "1.6-大脑中动脉流域主干梗死，导致重度偏瘫", value: "大脑中动脉流域主干梗死，导致重度偏瘫" },
        { label: "1.7-脑干/丘脑梗死", value: "脑干/丘脑梗死" }
      ],
      lesionRangeOptions: [
        { label: "1.0 - 单发病灶", value: "单发病灶" },
        { label: "1.1 - 2至3个病灶", value: "2-3个散在病灶" },
        { label: "1.2- 多发腔隙性梗死", value: "多发腔隙性梗死" },
        { label: "1.4- 双侧半球受累", value: "双侧半球受累" }
      ],
      acuteComplicationOptions: [
        { label: "1.0- 无并发症", value: "无并发症" },
        { label: "1.1- 轻度脑水肿", value: "轻度脑水肿" },
        { label: "1.3- 中线移位 / 脑疝风险", value: "中线移位 / 脑疝风险" },
        { label: "1.5- 继发出血 / 癫痫", value: "继发出血 / 癫痫" },
        { label: "1.6- 意识障碍合并脑疝风险", value: "意识障碍合并脑疝风险" }
      ],
      recurrenceOptions: [
        { label: "1.0- 首次发病", value: "首次发病" },
        { label: "1.15- 复发 2 次，新发病灶非关键区", value: "复发 2 次，新发病灶非关键区" },
        { label: "1.3- 复发≥3 次，或多发腔隙状态", value: "复发≥3 次，或多发腔隙状态" },
        { label: "1.5- 新旧病灶累及双侧半球", value: "新旧病灶累及双侧半球" }
      ],
      diseaseControlOptions: [
        { label: "1.0- 无基础病，或控制极佳", value: "无基础病，或控制极佳" },
        { label: "1.1- 1-2种基础病，药物控制基本稳定", value: "1-2种基础病，药物控制基本稳定" },
        { label: "1.15- 1-2种基础病，药物控制中度波动", value: "1-2种基础病，药物控制中度波动" },
        { label: "1.2- ≥3种基础病，或至少1种控制差", value: "≥3种基础病，或至少1种控制差" },
        { label: "1.3- 多种疾病，心/肺/肾功能不好", value: "多种疾病，心/肺/肾功能不好" }
      ],
      nutritionOptions: [
        { label: "1.0- 营养良好，经口进食正常", value: "营养良好，经口进食正常" },
        { label: "1.1- 轻度营养不良，或进食效率低", value: "轻度营养不良，或进食效率低" },
        { label: "1.3- 中度营养不良，需口服营养补充(ONS)", value: "中度营养不良，需口服营养补充(ONS)" },
        { label: "1.6- 重度营养不良，需管饲营养支持（鼻管饲养）", value: "重度营养不良，需管饲营养支持（鼻管饲养）" },
        { label: "1.8- 重度营养不良伴器官功能不全", value: "重度营养不良伴器官功能不全" }
      ],
      emotionOptions: [
        { label: "1.0- 积极主动，康复意愿极强", value: "积极主动，康复意愿极强" },
        { label: "1.1- 情绪稳定，能被动配合，需他人督促", value: "情绪稳定，能被动配合，需他人督促" },
        { label: "1.3- 情绪低落/焦虑，配合度一般", value: "情绪低落/焦虑，配合度一般" },
        { label: "1.5- 情绪淡漠或中度抑郁/焦虑，配合度差", value: "情绪淡漠或中度抑郁/焦虑，配合度差" },
        { label: "1.8- 重度抑郁，或有攻击/拒绝行为，完全不配合", value: "重度抑郁，或有攻击/拒绝行为，完全不配合" }
      ],
      vitalSignsOptions: [
        { label: "1.0- 生命体征稳定（血压 / 心率 / 呼吸正常）", value: "生命体征稳定（血压 / 心率 / 呼吸正常）" },
        { label: "1.6- 生命体征波动（需药物维持）--稳定后接收", value: "生命体征波动（需药物维持）" },
        { label: "2.0- 生命体征不稳定（需生命支持）--拒收", value: "生命体征不稳定（需生命支持）" }
      ],
      speakingAbilityOptions: [
        { label: "1.0- 完全正常，或仅有轻微构音不清", value: "完全正常，或仅有轻微构音不清" },
        { label: "1.1- 表达有障碍，但能说完整短句", value: "表达有障碍，但能说完整短句" },
        { label: "1.4- 仅能说单词/短语", value: "仅能说单词/短语" },
        { label: "1.6- 仅能发个别单音", value: "仅能发个别单音" },
        { label: "1.8- 完全不能说（运动性失语）", value: "完全不能说（运动性失语）" }
      ],
      understandingAbilityOptions: [
        { label: "1.0- 完全明白他人话语及复杂指令", value: "完全明白他人话语及复杂指令" },
        { label: "1.1- 能明白日常简单对话/指令", value: "能明白日常简单对话/指令" },
        { label: "1.3- 仅明白少量简单词汇/手势", value: "仅明白少量简单词汇/手势" },
        { label: "1.7- 对语言基本无反应（感觉性失语）", value: "对语言基本无反应（感觉性失语）" }
      ],
      cognitiveFunctionOptions: [
        { label: "1.0- 认知基本正常，无单侧忽略", value: "认知基本正常，无单侧忽略" },
        { label: "1.1- 轻度执行功能下降，偶有单侧忽略", value: "轻度执行功能下降，偶有单侧忽略" },
        { label: "1.5- 中度认知障碍，明显单侧忽略", value: "中度认知障碍，明显单侧忽略" },
        { label: "1.8- 重度认知障碍，严重单侧忽略或全面认知障碍", value: "重度认知障碍，严重单侧忽略或全面认知障碍" }
      ],
      upperLimbFunctionOptions: [
        { label: "1.0- 胳膊能正常抬起梳头", value: "胳膊能正常抬起梳头" },
        { label: "1.1- 胳膊抬起能摸到桌子", value: "胳膊抬起能摸到桌子" },
        { label: "1.5- 胳膊只能平移", value: "胳膊只能平移" },
        { label: "1.8- 完全弛缓，完全无运动", value: "完全弛缓，完全无运动" }
      ],
      handFunctionOptions: [
        { label: "1.0- 能完成精细操作(写字、扣扣)", value: "能完成精细操作(写字、扣扣)" },
        { label: "1.2- 能抓握释放，灵活性下降", value: "能抓握释放，灵活性下降" },
        { label: "1.5- 仅能粗大抓握", value: "仅能粗大抓握" },
        { label: "1.7- 仅有集团屈曲", value: "仅有集团屈曲" },
        { label: "1.9- 完全弛缓", value: "完全弛缓" }
      ],
      trunkControlOptions: [
        { label: "1.0- 能独立坐稳，动态平衡好", value: "能独立坐稳，动态平衡好" },
        { label: "1.1- 能独立坐稳，静态平衡好", value: "能独立坐稳，静态平衡好" },
        { label: "1.2- 需用手撑着才能坐稳", value: "需用手撑着才能坐稳" },
        { label: "1.5- 需靠背或他人扶着才能坐", value: "需靠背或他人扶着才能坐" },
        { label: "1.8- 完全无法保持坐姿（瘫倒）", value: "完全无法保持坐姿（瘫倒）" }
      ],
      standingBalanceOptions: [
        { label: "1.0- 独立站立，单腿站>10秒", value: "独立站立，单腿站>10秒" },
        { label: "1.1- 独立站立，单腿站<5秒", value: "独立站立，单腿站<5秒" },
        { label: "1.4- 扶持下站立稳定", value: "扶持下站立稳定" },
        { label: "1.7- 最大辅助下勉强站立", value: "最大辅助下勉强站立" },
        { label: "2.0- 完全不能站立", value: "完全不能站立" }
      ],
      walkingAbilityOptions: [
        { label: "1.0- 独立走，步态基本平稳", value: "独立走，步态基本平稳" },
        { label: "1.1- 独立行走，但步态轻微异常", value: "独立行走，但步态轻微异常" },
        { label: "1.2- 需用拐杖/助行器，独立行走", value: "需用拐杖/助行器，独立行走" },
        { label: "1.4- 需别人轻度扶着才能走", value: "需别人轻度扶着才能走" },
        { label: "1.6- 需别人重度扶持才能挪步", value: "需别人重度扶持才能挪步" },
        { label: "1.9- 完全不能走(靠轮椅)", value: "完全不能走(靠轮椅)" },
        { label: "2.1- 完全卧床，无法坐轮椅", value: "完全卧床，无法坐轮椅" }
      ],
      limbSensationOptions: [
        { label: "1.0- 完全有感觉", value: "完全有感觉" },
        { label: "1.1- 有点麻木(能感觉到但不敏感)", value: "有点麻木(能感觉到但不敏感)" },
        { label: "1.4- 大部分没感觉(仅深压有知觉)", value: "大部分没感觉(仅深压有知觉)" },
        { label: "1.7- 完全没知觉", value: "完全没知觉" }
      ],
      swallowingSafetyOptions: [
        { label: "1.0- 正常进食/水，无呛咳", value: "正常进食/水，无呛咳" },
        { label: "1.1- 饮水呛咳，或进食后有异物感", value: "饮水呛咳，或进食后有异物感" },
        { label: "1.5- 进软食/糊状食物尚可，饮水呛咳", value: "进软食/糊状食物尚可，饮水呛咳" },
        { label: "1.8- 仅能缓慢进食少量糊状食物，需部分鼻饲补充", value: "仅能缓慢进食少量糊状食物，需部分鼻饲补充" },
        { label: "2.0- 完全依赖鼻饲，正处于拔管训练期", value: "完全依赖鼻饲，正处于拔管训练期" },
        { label: "2.2- 完全依赖鼻饲/胃造瘘，无法尝试拔管", value: "完全依赖鼻饲/胃造瘘，无法尝试拔管" }
      ],
      facialFunctionOptions: [
        { label: "1.0- 表情正常(对称)，无流涎，闭目完全", value: "表情正常(对称)，无流涎，闭目完全" },
        { label: "1.1- 表情少，微笑稍不对称，偶有轻微流涎", value: "表情少，微笑稍不对称，偶有轻微流涎" },
        { label: "1.4- 明显面瘫，常流涎，闭目力弱", value: "明显面瘫，常流涎，闭目力弱" },
        { label: "1.7- 严重面瘫，口角持续漏水，闭目不全", value: "严重面瘫，口角持续漏水，闭目不全" }
      ],
      transferAbilityOptions: [
        { label: "1.0- 完全独立安全完成", value: "完全独立安全完成" },
        { label: "1.3- 需监护或少量辅助", value: "需监护或少量辅助" },
        { label: "1.6- 需1人中度/大量扶持", value: "需1人中度/大量扶持" },
        { label: "1.9- 需2人或借助机器", value: "需2人或借助机器" },
        { label: "2.2- 完全依赖，无法转移", value: "完全依赖，无法转移" }
      ],
      continenceOptions: [
        { label: "1.0- 完全能控制（大小便均可自主控制）", value: "完全能控制（大小便均可自主控制）" },
        { label: "1.1- 偶尔漏尿/便，但多数时间能控制", value: "偶尔漏尿/便，但多数时间能控制" },
        { label: "1.4- 经常漏尿/便，需用尿不湿/护理垫，有便意/尿意", value: "经常漏尿/便，需用尿不湿/护理垫，有便意/尿意" },
        { label: "1.8- 完全不能控制（大小便失禁，需全程护理）", value: "完全不能控制（大小便失禁，需全程护理）" }
      ],
      selfCareOptions: [
        { label: "1.0- 完全能自理（能独立完成穿衣、洗漱、如厕、进食等）", value: "完全能自理（能独立完成穿衣、洗漱、如厕、进食等）" },
        { label: "1.2- 大部分自理，但需较长时间或部分辅助", value: "大部分自理，但需较长时间或部分辅助" },
        { label: "1.5- 部分自理，需较多辅助", value: "部分自理，需较多辅助" },
        { label: "1.9- 完全不能自理，全部需要他人帮助", value: "完全不能自理，全部需要他人帮助" }
      ],
      familySupportOptions: [
        { label: "0.9- 支持意愿强", value: "支持意愿强" },
        { label: "1.0- 支持意愿较强", value: "支持意愿较强" },
        { label: "1.1- 支持意愿一般", value: "支持意愿一般" },
        { label: "1.15- 支持意愿较弱", value: "支持意愿较弱" }
      ]
    }
  },

  // 页面加载时执行
  onLoad(options) {
    // 获取传递的评估类型和患者信息
    const assessmentType = options.type || 'conscious'
    const patientInfo = getApp().globalData.patientInfo || {}
    
    // 自动设置评估日期为今天
    const today = this.formatDate(new Date());
    
    // 设置页面数据
    this.setData({ 
      assessmentDate: today,
      assessmentType,
      patientInfo
    })
    
    // 根据评估类型设置意识状态
    this.setConsciousnessByType(assessmentType)
    
    // 初始化云开发（无需修改）
    if (wx.cloud) {
      wx.cloud.init({ traceUser: true });
    }
  },

  // 日期格式化（无需修改）
  formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  },

  // 根据评估类型设置意识状态
  setConsciousnessByType(assessmentType) {
    let consciousness = ''
    
    switch(assessmentType) {
      case 'coma':
        consciousness = '昏迷/植物状态'
        break
      case 'confused':
        consciousness = '模糊'
        break
      case 'minimallyConscious':
        consciousness = '微意识'
        break
      case 'conscious':
      default:
        consciousness = '清醒'
        break
    }
    
    this.setData({
      consciousness
    })
  },

  // 步骤导航
  goToPrevStep() {
    if (this.data.currentStep > 1) {
      const newStep = this.data.currentStep - 1;
      const progressPercent = Math.round((newStep / this.data.totalSteps) * 100);
      this.setData({ 
        currentStep: newStep,
        progressPercent: progressPercent
      });
      wx.pageScrollTo({ scrollTop: 0 });
    }
  },
  goToNextStep() {
    if (this.data.currentStep < this.data.totalSteps) {
      // 验证当前步骤
      if (this.validateCurrentStep()) {
        const newStep = this.data.currentStep + 1;
        const progressPercent = Math.round((newStep / this.data.totalSteps) * 100);
        this.setData({ 
          currentStep: newStep,
          progressPercent: progressPercent
        });
        wx.pageScrollTo({ scrollTop: 0 });
      }
    }
  },

  // 表单验证（无需修改）
  validateCurrentStep() {
    const step = this.data.currentStep;
    let errorMsg = '';

    if (step === 1) {
      if (!this.data.patientName) errorMsg = '请填写患者姓名';
      else if (!this.data.birthDate) errorMsg = '请选择出生日期';
      else if (!this.data.strokeType) errorMsg = '请选择卒中类型';
      else if (!this.data.paralysisType) errorMsg = '请选择瘫痪侧别';
      else if (!this.data.onsetDate) errorMsg = '请选择发病日期';
    } else if (step === 2) {
      if (!this.data.consciousness) errorMsg = '请选择意识状态';
    } else if (step === 3) {
      if (!this.data.strokeTypeAndLocation) errorMsg = '请选择卒中类型与部位';
      else if (!this.data.lesionRange) errorMsg = '请选择病灶范围';
      else if (!this.data.acuteComplication) errorMsg = '请选择急性期并发症';
      else if (!this.data.recurrence) errorMsg = '请选择复发情况';
    } else if (step === 4) {
      if (!this.data.diseaseControl) errorMsg = '请选择基础病控制情况';
      else if (!this.data.nutrition) errorMsg = '请选择营养情况';
      else if (!this.data.emotion) errorMsg = '请选择情绪与动机';
      else if (!this.data.vitalSigns) errorMsg = '请选择生命体征';
    } else if (step === 5) {
      const funcFields = ['speakingAbility', 'understandingAbility', 'cognitiveFunction', 'upperLimbFunction', 'handFunction', 'trunkControl', 'standingBalance', 'walkingAbility', 'limbSensation', 'swallowingSafety', 'facialFunction', 'transferAbility', 'continence', 'selfCare'];
      for (const field of funcFields) {
        if (!this.data[field]) {
          errorMsg = `请选择${this.getFieldName(field)}`;
          break;
        }
      }
    } else if (step === 6) {
      if (!this.data.familySupport) errorMsg = '请选择家庭支持情况';
    }

    if (errorMsg) {
      wx.showToast({ title: errorMsg, icon: 'none' });
      return false;
    }
    return true;
  },

  // 字段名称映射（无需修改）
  getFieldName(field) {
    const nameMap = {
      speakingAbility: "说话能力",
      understandingAbility: "听懂能力",
      cognitiveFunction: "认知功能",
      upperLimbFunction: "上肢近端能力",
      handFunction: "手部精细功能",
      trunkControl: "躯干控制",
      standingBalance: "站立平衡",
      walkingAbility: "行走能力",
      limbSensation: "肢体感觉",
      swallowingSafety: "吞咽安全",
      facialFunction: "面部功能",
      transferAbility: "转移能力",
      continence: "二便控制",
      selfCare: "自理能力"
    };
    return nameMap[field] || field;
  },

  // 数据绑定
  onInputChange(e) {
    const { field } = e.currentTarget.dataset;
    this.setData({ [field]: e.detail.value });
  },
  onRadioChange(e) {
    const { field, value } = e.currentTarget.dataset;
    this.setData({ [field]: value });
  },
  onDateChange(e) {
    const { field } = e.currentTarget.dataset;
    this.setData({ [field]: e.detail.value });
  },

  // 提交表单并计算价格
  async onSubmit() {
    if (this.validateCurrentStep()) {
      this.setData({ loading: true });

      // 收集表单数据
      const formData = {
        patientInfo: this.data.patientInfo,
        consciousness: this.data.consciousness,
        strokeTypeAndLocation: this.data.strokeTypeAndLocation,
        lesionRange: this.data.lesionRange,
        acuteComplication: this.data.acuteComplication,
        recurrence: this.data.recurrence,
        diseaseControl: this.data.diseaseControl,
        nutrition: this.data.nutrition,
        emotion: this.data.emotion,
        vitalSigns: this.data.vitalSigns,
        speakingAbility: this.data.speakingAbility,
        understandingAbility: this.data.understandingAbility,
        cognitiveFunction: this.data.cognitiveFunction,
        upperLimbFunction: this.data.upperLimbFunction,
        handFunction: this.data.handFunction,
        trunkControl: this.data.trunkControl,
        standingBalance: this.data.standingBalance,
        walkingAbility: this.data.walkingAbility,
        limbSensation: this.data.limbSensation,
        swallowingSafety: this.data.swallowingSafety,
        facialFunction: this.data.facialFunction,
        transferAbility: this.data.transferAbility,
        continence: this.data.continence,
        selfCare: this.data.selfCare,
        familySupport: this.data.familySupport
      };

      try {
        // 先尝试调用云函数计算价格
        console.log('开始调用云函数...', formData);
        
        // 确保云开发环境已初始化
        if (!wx.cloud) {
          throw new Error('云开发环境未初始化，请确保使用基础库版本2.2.3或以上');
        }
        
        // 详细的环境检查
        const envInfo = {
          hasCloud: !!wx.cloud,
          cloudInit: false,
          envId: null
        };
        
        if (wx.cloud) {
          try {
            envInfo.cloudInit = true;
            envInfo.envId = wx.cloud.DYNAMIC_CURRENT_ENV;
          } catch (e) {
            envInfo.cloudInit = false;
            envInfo.error = e.message;
          }
        }
        
        console.log('云开发环境信息:', envInfo);
        
        // 尝试调用云函数
        const res = await wx.cloud.callFunction({
          name: 'pricing-engine-v2',
          data: {
            assessmentData: formData,
            userId: 'test-user-001' // 实际项目替换为用户真实ID
          }
        });

        console.log('云函数返回结果:', res);

        if (res.result && res.result.success) {
          wx.showToast({ title: '评估成功，正在生成报告...', icon: 'success' });
          // 跳转到结果页
          setTimeout(() => {
            wx.navigateTo({ url: `/pages/assessment/result?id=${res.result.data.assessmentId}` });
          }, 1500);
        } else {
          // 云函数返回错误，显示具体错误信息
          const errorMsg = res.result ? res.result.message : '云函数返回异常';
          console.warn('云函数返回错误:', errorMsg);
          
          // 使用本地计算
          wx.showModal({
            title: '云函数暂时不可用',
            content: `云函数返回错误：${errorMsg}

已切换到本地计算模式。`,
            showCancel: false,
            confirmText: '确定',
            success: () => {
              this.calculatePriceLocally(formData);
            }
          });
        }
      } catch (err) {
        console.error('云函数调用错误:', err);
        
        // 更详细的错误分析
        let errorMsg = '网络连接异常，请检查网络后重试';
        if (err.errMsg && err.errMsg.includes('function not found')) {
          errorMsg = '云函数未部署或名称不正确';
        } else if (err.errMsg && err.errMsg.includes('network')) {
          errorMsg = '网络连接失败，请检查网络设置';
        } else if (err.errMsg && err.errMsg.includes('timeout')) {
          errorMsg = '请求超时，请稍后重试';
        }
        
        // 云函数调用失败，使用本地计算
        wx.showModal({
          title: '云函数调用失败',
          content: `${errorMsg}

已切换到本地计算模式。`,
          showCancel: false,
          confirmText: '确定',
          success: () => {
            this.calculatePriceLocally(formData);
          }
        });
      }
    }
  },

  // 本地计算价格（备用方案）- 严格按照Excel逻辑
  calculatePriceLocally(formData) {
    try {
      // 计算各维度系数
      const {
        neurologicalCoefficients,
        bodyBasicCoefficients,
        bodyFunctionCoefficients,
        diseaseAgeCoefficients,
        ageSupportCoefficients
      } = this.calculateDimensionCoefficients(formData);

      // 计算功能系数（用于MRS分级）
      const funcValues = Object.values(bodyFunctionCoefficients);
      const functionalCoefficient = funcValues.length > 0 ? funcValues.reduce((sum, val) => sum + val, 0) / funcValues.length : 1.0;

      // 计算MRS分级
      const mrsLevel = this.calculateMRSLevel(formData.consciousness, functionalCoefficient);
      
      // MRS分级价格表 - VLOOKUP对应
      const mrsPriceTable = {
        "1级": 49800,
        "2级": 69800,
        "3级（轻）": 99800,
        "3级（重）": 129800,
        "4级（轻）": 159800,
        "4级（重）": 189800,
        "5级": 219800,
        "5级+（最小意识）": 229800,
        "6级（植物状态）": 249800
      };

      const basePrice = mrsPriceTable[mrsLevel] || 69800;

      // 计算FDC系数 - 功能领域综合系数
      const fdcCoefficient = this.calculateFDCCoefficient(bodyFunctionCoefficients);

      // 计算TDC系数 - 多维度加权系数
      const tdcCoefficient = this.calculateTDCCoefficient(
        neurologicalCoefficients,
        bodyBasicCoefficients,
        bodyFunctionCoefficients,
        diseaseAgeCoefficients,
        ageSupportCoefficients
      );

      // 计算最终服务总价 = FDC系数 * TDC系数 * 基础价
      const finalPrice = Math.round(fdcCoefficient * tdcCoefficient * basePrice);

      // 准备评估结果数据
      const resultData = {
        consciousness: formData.consciousness,
        patientInfo: this.data.patientInfo,
        scores: {
          '说话能力': formData.speakingAbility || 1.0,
          '听懂能力': formData.understandingAbility || 1.0,
          '认知功能': formData.cognitiveFunction || 1.0,
          '上肢功能': formData.upperLimbFunction || 1.0,
          '躯干控制': formData.trunkControl || 1.0,
          '行走能力': formData.walkingAbility || 1.0
        },
        assessmentDate: formData.assessmentDate || this.data.assessmentDate
      };

      // 保存评估数据到全局变量
      getApp().globalData.assessmentData = resultData;
      
      // 直接跳转到结果页面
      wx.redirectTo({
        url: `/pages/assessment/result/index?data=${encodeURIComponent(JSON.stringify(resultData))}`
      });

      // 保存到本地存储
      const assessmentId = 'local_' + Date.now();
      const assessmentData = {
        id: assessmentId,
        formData: formData,
        finalPrice: finalPrice,
        mrsLevel: mrsLevel,
        basePrice: basePrice,
        calculationTime: new Date().toISOString(),
        isLocalCalculation: true
      };

      // 保存到本地缓存
      wx.setStorageSync('last_assessment', assessmentData);

    } catch (error) {
      console.error('本地计算错误:', error);
      wx.showModal({
        title: '计算失败',
        content: '本地计算出现错误，请检查数据后重试。',
        showCancel: false
      });
    } finally {
      this.setData({ loading: false });
    }
  },

  // 计算神经损伤维度系数
  calculateNeurologicalFactor(data) {
    const factors = [];
    
    const strokeTypeMap = {
      "缺血型": 1.0,
      "出血型（<30ml），非关键区": 1.3,
      "出血型（30-60ml）或关键区出血": 1.6,
      "出血型（>60ml）或原发性脑干出血": 1.9,
      "混合型": 1.5
    };
    
    const paralysisTypeMap = {
      "左侧偏瘫（左上下肢瘫痪）": 1.0,
      "右侧偏瘫（右上下肢瘫痪）": 1.0,
      "双侧偏瘫": 1.3,
      "四肢瘫/全瘫": 1.6,
      "交叉瘫": 1.3,
      "单瘫": 1.0
    };

    if (data.strokeType && strokeTypeMap[data.strokeType]) {
      factors.push(strokeTypeMap[data.strokeType]);
    }
    
    if (data.paralysisType && paralysisTypeMap[data.paralysisType]) {
      factors.push(paralysisTypeMap[data.paralysisType]);
    }

    return factors.length > 0 ? Math.max(...factors) : 1.0;
  },

  // 计算身体基础维度系数
  calculateBodyBasicFactor(data) {
    const factors = [];
    
    const diseaseControlMap = {
      "无基础病，或控制极佳": 1.0,
      "1-2种基础病，药物控制基本稳定": 1.1,
      "1-2种基础病，药物控制中度波动": 1.15,
      "≥3种基础病，或至少1种控制差": 1.2,
      "多种疾病，心/肺/肾功能不好": 1.3
    };

    const emotionMap = {
      "积极主动，康复意愿极强": 1.0,
      "情绪稳定，能被动配合，需他人督促": 1.1,
      "情绪低落/焦虑，配合度一般": 1.3,
      "情绪淡漠或中度抑郁/焦虑，配合度差": 1.5,
      "重度抑郁，或有攻击/拒绝行为，完全不配合": 1.8
    };

    if (data.diseaseControl && diseaseControlMap[data.diseaseControl]) {
      factors.push(diseaseControlMap[data.diseaseControl]);
    }
    
    if (data.emotion && emotionMap[data.emotion]) {
      factors.push(emotionMap[data.emotion]);
    }

    return factors.length > 0 ? Math.max(...factors) : 1.0;
  },

  // 计算功能状态维度系数
  calculateBodyFunctionFactor(data) {
    const factors = [];
    
    const walkingAbilityMap = {
      "独立走，步态基本平稳": 1.0,
      "独立行走，但步态轻微异常": 1.1,
      "需用拐杖/助行器，独立行走": 1.2,
      "需别人轻度扶着才能走": 1.4,
      "需别人重度扶持才能挪步": 1.6,
      "完全不能走(靠轮椅)": 1.9,
      "完全卧床，无法坐轮椅": 2.1
    };

    const selfCareMap = {
      "完全能自理": 1.0,
      "大部分自理，但需较长时间或部分辅助": 1.2,
      "部分自理，需较多辅助": 1.5,
      "完全不能自理，全部需要他人帮助": 1.9
    };

    if (data.walkingAbility && walkingAbilityMap[data.walkingAbility]) {
      factors.push(walkingAbilityMap[data.walkingAbility]);
    }
    
    if (data.selfCare && selfCareMap[data.selfCare]) {
      factors.push(selfCareMap[data.selfCare]);
    }

    return factors.length > 0 ? Math.max(...factors) : 1.0;
  },

  // 计算病龄维度系数
  calculateDiseaseAgeFactor(data) {
    if (data.onsetDate && data.assessmentDate) {
      const onset = new Date(data.onsetDate);
      const assessment = new Date(data.assessmentDate);
      const months = (assessment.getFullYear() - onset.getFullYear()) * 12 + (assessment.getMonth() - onset.getMonth());
      
      if (months < 3) return 0.8;
      else if (months <= 6) return 0.9;
      else if (months <= 24) return 1.0;
      else return 1.1;
    }
    return 1.0;
  },

  // 计算年龄与家庭支持维度系数
  calculateAgeSupportFactor(data) {
    const factors = [];
    
    if (data.birthDate) {
      const birthYear = new Date(data.birthDate).getFullYear();
      const currentYear = new Date().getFullYear();
      const age = currentYear - birthYear;
      
      let ageFactor = 1.0;
      if (age < 55) ageFactor = 0.9;
      else if (age <= 60) ageFactor = 1.0;
      else if (age <= 65) ageFactor = 1.05;
      else if (age <= 70) ageFactor = 1.1;
      else if (age <= 75) ageFactor = 1.15;
      else if (age <= 80) ageFactor = 1.2;
      else ageFactor = 1.25;
      
      factors.push(ageFactor);
    }
    
    if (data.familySupport) {
      const supportMap = {
        "支持意愿强": 0.9,
        "支持意愿较强": 1.0,
        "支持意愿一般": 1.1,
        "支持意愿较弱": 1.15
      };
      
      if (supportMap[data.familySupport]) {
        factors.push(supportMap[data.familySupport]);
      }
    }

    return factors.length > 0 ? Math.max(...factors) : 1.0;
  },

  // 计算MRS分级
  calculateMRSLevel(data) {
    const consciousness = data.consciousness || '清醒';
    const walkingAbility = data.walkingAbility || '独立走，步态基本平稳';
    
    console.log('本地计算MRS分级 - 意识状态:', consciousness, '行走能力:', walkingAbility);
    
    // 优先级：意识状态 > 行走能力
    if (consciousness === '昏迷/植物状态') return '6级（植物状态）';
    if (consciousness === '微意识') return '5级+（最小意识）';
    
    // 根据行走能力判断MRS分级
    if (walkingAbility === '完全卧床，无法坐轮椅') return '5级';
    if (walkingAbility === '完全不能走(靠轮椅)') return '4级（重）';
    if (walkingAbility === '需别人重度扶持才能挪步') return '4级（轻）';
    if (walkingAbility === '需别人轻度扶着才能走') return '3级（重）';
    if (walkingAbility === '需用拐杖/助行器，独立行走') return '3级（轻）';
    if (walkingAbility === '独立行走，但步态轻微异常') return '2级';
    
    return '0-1级';
  },

  // 计算各维度系数
  calculateDimensionCoefficients(data) {
    // 神经损伤维度系数
    const neurologicalCoefficients = {};
    const strokeTypeMap = {
      "缺血型": 1.0,
      "出血型（<30ml），非关键区": 1.3,
      "出血型（30-60ml）或关键区出血": 1.6,
      "出血型（>60ml）或原发性脑干出血": 1.9,
      "混合型": 1.5,
      "腔隙性梗死 (<1.5cm)，非关键功能区": 1.0,
      "基底节 / 放射冠区梗死，导致轻度偏瘫": 1.2,
      "大脑中动脉流域皮层支梗死，导致中度偏瘫": 1.4,
      "大脑中动脉流域主干梗死，导致重度偏瘫": 1.6,
      "脑干/丘脑梗死": 1.7,
      "脑出血 (<30ml)，非关键区": 1.3,
      "脑出血 (30-60ml) 或关键区出血": 1.6,
      "脑出血 (>60ml) 或原发性脑干出血": 1.9
    };
    
    const lesionRangeMap = {
      "单发病灶": 1.0,
      "2-3个散在病灶": 1.1,
      "多发腔隙性梗死": 1.2,
      "双侧半球受累": 1.4
    };
    
    const acuteComplicationMap = {
      "无并发症": 1.0,
      "轻度脑水肿": 1.1,
      "中线移位 / 脑疝风险": 1.3,
      "继发出血 / 癫痫": 1.5,
      "意识障碍合并脑疝风险": 1.6
    };
    
    const recurrenceMap = {
      "首次发病": 1.0,
      "复发 2 次，新发病灶非关键区": 1.15,
      "复发≥3 次，或多发腔隙状态": 1.3,
      "新旧病灶累及双侧半球": 1.5
    };
    
    const paralysisTypeMap = {
      "左侧偏瘫（左上下肢瘫痪）": 1.0,
      "右侧偏瘫（右上下肢瘫痪）": 1.0,
      "双侧偏瘫": 1.3,
      "四肢瘫/全瘫": 1.6,
      "交叉瘫": 1.3,
      "单瘫": 1.0,
      "无明确肢体瘫痪": 1.0
    };

    if (data.strokeType) neurologicalCoefficients.strokeType = strokeTypeMap[data.strokeType] || 1.0;
    if (data.lesionRange) neurologicalCoefficients.lesionRange = lesionRangeMap[data.lesionRange] || 1.0;
    if (data.acuteComplication) neurologicalCoefficients.acuteComplication = acuteComplicationMap[data.acuteComplication] || 1.0;
    if (data.recurrence) neurologicalCoefficients.recurrence = recurrenceMap[data.recurrence] || 1.0;
    if (data.paralysisType) neurologicalCoefficients.paralysisType = paralysisTypeMap[data.paralysisType] || 1.0;

    // 身体基础维度系数
    const bodyBasicCoefficients = {};
    const diseaseControlMap = {
      "无基础病，或控制极佳": 1.0,
      "1-2种基础病，药物控制基本稳定": 1.1,
      "1-2种基础病，药物控制中度波动": 1.15,
      "≥3种基础病，或至少1种控制差": 1.2,
      "多种疾病，心/肺/肾功能不好": 1.3
    };
    
    const nutritionMap = {
      "营养良好，经口进食正常": 1.0,
      "轻度营养不良，或进食效率低": 1.1,
      "中度营养不良，需口服营养补充(ONS)": 1.3,
      "重度营养不良，需管饲营养支持（鼻管饲养）": 1.6,
      "重度营养不良伴器官功能不全": 1.8
    };
    
    const emotionMap = {
      "积极主动，康复意愿极强": 1.0,
      "情绪稳定，能被动配合，需他人督促": 1.1,
      "情绪低落/焦虑，配合度一般": 1.3,
      "情绪淡漠或中度抑郁/焦虑，配合度差": 1.5,
      "重度抑郁，或有攻击/拒绝行为，完全不配合": 1.8
    };
    
    const vitalSignsMap = {
      "生命体征稳定（血压 / 心率 / 呼吸正常）": 1.0,
      "生命体征波动（需药物维持）": 1.6,
      "生命体征不稳定（需生命支持）": 2.0
    };

    if (data.diseaseControl) bodyBasicCoefficients.diseaseControl = diseaseControlMap[data.diseaseControl] || 1.0;
    if (data.nutrition) bodyBasicCoefficients.nutrition = nutritionMap[data.nutrition] || 1.0;
    if (data.emotion) bodyBasicCoefficients.emotion = emotionMap[data.emotion] || 1.0;
    if (data.vitalSigns) bodyBasicCoefficients.vitalSigns = vitalSignsMap[data.vitalSigns] || 1.0;

    // 功能状态维度系数
    const bodyFunctionCoefficients = {};
    const speakingAbilityMap = {
      "完全正常，或仅有轻微构音不清": 1.0,
      "表达有障碍，但能说完整短句": 1.1,
      "仅能说单词/短语": 1.4,
      "仅能发个别单音": 1.6,
      "完全不能说（运动性失语）": 1.8
    };
    
    const understandingAbilityMap = {
      "完全明白他人话语及复杂指令": 1.0,
      "能明白日常简单对话/指令": 1.1,
      "仅明白少量简单词汇/手势": 1.3,
      "对语言基本无反应（感觉性失语）": 1.7
    };
    
    const cognitiveFunctionMap = {
      "认知基本正常": 1.0,
      "轻度执行功能下降": 1.1,
      "中度认知障碍": 1.5,
      "重度认知障碍": 1.8
    };
    
    const upperLimbFunctionMap = {
      "胳膊能正常抬起梳头": 1.0,
      "胳膊抬起能摸到桌子": 1.1,
      "胳膊只能平移": 1.5,
      "完全弛缓，完全无运动": 1.8
    };
    
    const trunkControlMap = {
      "能独立坐稳，动态平衡好": 1.0,
      "能独立坐稳，静态平衡好": 1.05,
      "需用手撑着才能坐稳": 1.2,
      "需靠背或他人扶着才能坐": 1.5,
      "完全无法保持坐姿（瘫倒）": 1.8
    };
    
    const walkingAbilityMap = {
      "独立走，步态基本平稳": 1.0,
      "独立行走，但步态轻微异常": 1.1,
      "需用拐杖/助行器，独立行走": 1.2,
      "需别人轻度扶着才能走": 1.4,
      "需别人重度扶持才能挪步": 1.6,
      "完全不能走(靠轮椅)": 1.9,
      "完全卧床，无法坐轮椅": 2.1
    };

    if (data.speakingAbility) bodyFunctionCoefficients.speakingAbility = speakingAbilityMap[data.speakingAbility] || 1.0;
    if (data.understandingAbility) bodyFunctionCoefficients.understandingAbility = understandingAbilityMap[data.understandingAbility] || 1.0;
    if (data.cognitiveFunction) bodyFunctionCoefficients.cognitiveFunction = cognitiveFunctionMap[data.cognitiveFunction] || 1.0;
    if (data.upperLimbFunction) bodyFunctionCoefficients.upperLimbFunction = upperLimbFunctionMap[data.upperLimbFunction] || 1.0;
    if (data.trunkControl) bodyFunctionCoefficients.trunkControl = trunkControlMap[data.trunkControl] || 1.0;
    if (data.walkingAbility) bodyFunctionCoefficients.walkingAbility = walkingAbilityMap[data.walkingAbility] || 1.0;

    // 病龄维度系数
    const diseaseAgeCoefficients = {};
    const diseaseAgeMap = {
      "<3个月": 0.8,
      "3-6个月（黄金期）": 0.9,
      "6个月-2年（平台期）": 1.0,
      ">2年（缓慢期）": 1.1
    };
    if (data.diseaseAge) diseaseAgeCoefficients.diseaseAge = diseaseAgeMap[data.diseaseAge] || 1.0;

    // 年龄与家庭支持维度系数
    const ageSupportCoefficients = {};
    const ageRangeMap = {
      "<55岁": 0.9,
      "56-60岁": 1.0,
      "61-65岁": 1.05,
      "66-70岁": 1.1,
      "71-75岁": 1.15,
      "76-80岁": 1.2,
      ">80岁": 1.25
    };
    
    const familySupportMap = {
      "支持意愿强": 0.9,
      "支持意愿较强": 1.0,
      "支持意愿一般": 1.1,
      "支持意愿较弱": 1.15
    };
    
    if (data.ageRange) ageSupportCoefficients.ageRange = ageRangeMap[data.ageRange] || 1.0;
    if (data.familySupport) ageSupportCoefficients.familySupport = familySupportMap[data.familySupport] || 1.0;

    return {
      neurologicalCoefficients,
      bodyBasicCoefficients,
      bodyFunctionCoefficients,
      diseaseAgeCoefficients,
      ageSupportCoefficients
    };
  },

  // 计算FDC系数 - 功能领域综合系数
  calculateFDCCoefficient(bodyFunctionCoefficients) {
    const speaking = bodyFunctionCoefficients.speakingAbility || 1.0;      // C17 - 言语能力 * 0.3
    const understanding = bodyFunctionCoefficients.understandingAbility || 1.0; // C18 - 理解能力 * 0.25
    const trunk = bodyFunctionCoefficients.trunkControl || 1.0;           // C25 - 躯干控制 * 0.2
    const upperLimb = bodyFunctionCoefficients.upperLimbFunction || 1.0;    // C21 - 上肢功能 * 0.2
    const walking = bodyFunctionCoefficients.walkingAbility || 1.0;        // C24 - 行走能力 * 0.1
    
    return speaking * 0.3 + understanding * 0.25 + trunk * 0.2 + upperLimb * 0.2 + walking * 0.1;
  },

  // 计算TDC系数 - 多维度加权系数
  calculateTDCCoefficient(neurologicalCoefficients, bodyBasicCoefficients, bodyFunctionCoefficients, diseaseAgeCoefficients, ageSupportCoefficients) {
    // 计算各维度平均值
    const neuroValues = Object.values(neurologicalCoefficients);
    const neuroAvg = neuroValues.length > 0 ? neuroValues.reduce((sum, val) => sum + val, 0) / neuroValues.length : 1.0;  // C7
    
    const basicValues = Object.values(bodyBasicCoefficients);
    const basicAvg = basicValues.length > 0 ? basicValues.reduce((sum, val) => sum + val, 0) / basicValues.length : 1.0;   // C14
    
    const funcValues = Object.values(bodyFunctionCoefficients);
    const funcAvg = funcValues.length > 0 ? funcValues.reduce((sum, val) => sum + val, 0) / funcValues.length : 1.0;      // C31
    
    const diseaseAge = diseaseAgeCoefficients.diseaseAge || 1.0;  // C34
    const ageSupport = ageSupportCoefficients.ageRange || 1.0;     // C40
    
    return neuroAvg * 0.15 + basicAvg * 0.25 + funcAvg * 0.4 + diseaseAge * 0.1 + ageSupport * 0.1;
  },

  // 计算MRS分级 - 严格按照Excel逻辑
  calculateMRSLevel(consciousness, functionalCoefficient) {
    // 意识状态判断
    if (consciousness === "昏迷" || consciousness === "植物状态") {
      return "6级（植物状态）";
    }
    
    if (consciousness === "微意识") {
      if (functionalCoefficient >= 2.1) return "5级+（最小意识）";
      if (functionalCoefficient >= 2.0) return "5级";
      if (functionalCoefficient >= 1.7) return "4级（重）";
      if (functionalCoefficient >= 1.5) return "4级（轻）";
      if (functionalCoefficient >= 1.3) return "3级（重）";
      if (functionalCoefficient >= 1.1) return "3级（轻）";
      return "2级";
    }
    
    if (consciousness === "清醒" || consciousness === "模糊") {
      if (functionalCoefficient >= 2.0) return "5级";
      if (functionalCoefficient >= 1.7) return "4级（重）";
      if (functionalCoefficient >= 1.5) return "4级（轻）";
      if (functionalCoefficient >= 1.3) return "3级（重）";
      if (functionalCoefficient >= 1.1) return "3级（轻）";
      if (functionalCoefficient >= 1.0) return "2级";
      return "1级";
    }
    
    return "未知意识状态";
  },

  // 导航到报告生成器
  navigateToReportGenerator() {
    wx.navigateTo({
      url: '/pages/report-generator/index'
    });
  }
});