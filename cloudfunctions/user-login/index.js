// pages/assessment/index/index.js

// 导入配置文件（从云函数复制映射表，简化版本）
const OPTIONS_CONFIG = {
  // 卒中类型选项（对应问卷第4题）
  strokeTypeOptions: [
    { label: "缺血型", value: "缺血型" },
    { label: "出血型（<30ml），非关键区", value: "出血型（<30ml），非关键区" },
    { label: "出血型（30-60ml）或关键区出血", value: "出血型（30-60ml）或关键区出血" },
    { label: "出血型（>60ml）或原发性脑干出血", value: "出血型（>60ml）或原发性脑干出血" },
    { label: "混合型", value: "混合型" }
  ],

  // 瘫痪侧别与程度选项（对应问卷第5题）
  // 替换 index.js 中的 paralysisTypeOptions 部分

// 瘫痪侧别与程度选项（对应问卷第5题） - 修正版
paralysisTypeOptions: [
  { label: "左侧偏瘫（左上下肢瘫痪）", value: "左侧偏瘫（左上下肢瘫痪）" },
  { label: "右侧偏瘫（右上下肢瘫痪）", value: "右侧偏瘫（右上下肢瘫痪）" },
  { label: "双侧偏瘫（双侧肢体瘫痪，程度可不对称）", value: "双侧偏瘫（双侧肢体瘫痪，程度可不对称）" },
  { label: "四肢瘫/全瘫（四肢完全性瘫痪）", value: "四肢瘫/全瘫（四肢完全性瘫痪）" },
  { label: "交叉瘫（一侧上肢+对侧下肢瘫痪）", value: "交叉瘫（一侧上肢+对侧下肢瘫痪）" },
  { label: "单瘫（单个肢体瘫痪）", value: "单瘫（单个肢体瘫痪）" },
  { label: "无明确肢体瘫痪（仅感觉/语言/认知障碍）", value: "无明确肢体瘫痪（仅感觉/语言/认知障碍）" }
],

  // 意识状态选项（对应问卷第8题）
  consciousnessOptions: [
    { label: "清醒", value: "清醒" },
    { label: "模糊", value: "模糊" },
    { label: "微意识", value: "微意识" },
    { label: "昏迷/植物状态", value: "昏迷/植物状态" }
  ],

  // 卒中类型与部位选项（对应问卷第9题）
  strokeTypeAndLocationOptions: [
    { label: "1.0-腔隙性梗死 (<1.5cm)，非关键功能区", value: "腔隙性梗死 (<1.5cm)，非关键功能区" },
    { label: "1.2-基底节 / 放射冠区梗死，导致轻度偏瘫", value: "基底节 / 放射冠区梗死，导致轻度偏瘫" },
    { label: "1.4-大脑中动脉流域皮层支梗死，导致中度偏瘫", value: "大脑中动脉流域皮层支梗死，导致中度偏瘫" },
    { label: "1.6-大脑中动脉流域主干梗死，导致重度偏瘫", value: "大脑中动脉流域主干梗死，导致重度偏瘫" },
    { label: "1.7-脑干/丘脑梗死", value: "脑干/丘脑梗死" }
  ],

  // 病灶范围与数量选项（对应问卷第10题）
  lesionRangeOptions: [
    { label: "1.0 - 单发病灶", value: "单发病灶" },
    { label: "1.1 - 2至3个病灶", value: "2-3个散在病灶" },
    { label: "1.2- 多发腔隙性梗死", value: "多发腔隙性梗死" },
    { label: "1.4- 双侧半球受累", value: "双侧半球受累" }
  ],

  // 急性期并发症选项（对应问卷第11题）
  acuteComplicationOptions: [
    { label: "1.0- 无并发症", value: "无并发症" },
    { label: "1.1- 轻度脑水肿", value: "轻度脑水肿" },
    { label: "1.3- 中线移位 / 脑疝风险", value: "中线移位 / 脑疝风险" },
    { label: "1.5- 继发出血 / 癫痫", value: "继发出血 / 癫痫" },
    { label: "1.6- 意识障碍合并脑疝风险", value: "意识障碍合并脑疝风险" }
  ],

  // 复发与累积损伤选项（对应问卷第12题）
  recurrenceOptions: [
    { label: "1.0- 首次发病", value: "首次发病" },
    { label: "1.15- 复发 2 次，新发病灶非关键区", value: "复发 2 次，新发病灶非关键区" },
    { label: "1.3- 复发≥3 次，或多发腔隙状态", value: "复发≥3 次，或多发腔隙状态" },
    { label: "1.5- 新旧病灶累及双侧半球", value: "新旧病灶累及双侧半球" }
  ],

  // 基础病控制选项（对应问卷第13题）
  diseaseControlOptions: [
    { label: "1.0- 无基础病，或控制极佳", value: "无基础病，或控制极佳" },
    { label: "1.1- 1-2种基础病，药物控制基本稳定", value: "1-2种基础病，药物控制基本稳定" },
    { label: "1.15- 1-2种基础病，药物控制中度波动", value: "1-2种基础病，药物控制中度波动" },
    { label: "1.2- ≥3种基础病，或至少1种控制差", value: "≥3种基础病，或至少1种控制差" },
    { label: "1.3- 多种疾病，心/肺/肾功能不好", value: "多种疾病，心/肺/肾功能不好" }
  ],

  // 营养与代谢选项（对应问卷第14题）
  nutritionOptions: [
    { label: "1.0- 营养良好，经口进食正常", value: "营养良好，经口进食正常" },
    { label: "1.1- 轻度营养不良，或进食效率低", value: "轻度营养不良，或进食效率低" },
    { label: "1.3- 中度营养不良，需口服营养补充(ONS)", value: "中度营养不良，需口服营养补充(ONS)" },
    { label: "1.6- 重度营养不良，需管饲营养支持（鼻管饲养）", value: "重度营养不良，需管饲营养支持（鼻管饲养）" },
    { label: "1.8- 重度营养不良伴器官功能不全", value: "重度营养不良伴器官功能不全" }
  ],

  // 情绪与动机选项（对应问卷第15题）
  emotionOptions: [
    { label: "1.0- 积极主动，康复意愿极强", value: "积极主动，康复意愿极强" },
    { label: "1.1- 情绪稳定，能被动配合，需他人督促", value: "情绪稳定，能被动配合，需他人督促" },
    { label: "1.3- 情绪低落/焦虑，配合度一般", value: "情绪低落/焦虑，配合度一般" },
    { label: "1.5- 情绪淡漠或中度抑郁/焦虑，配合度差", value: "情绪淡漠或中度抑郁/焦虑，配合度差" },
    { label: "1.8- 重度抑郁，或有攻击/拒绝行为，完全不配合", value: "重度抑郁，或有攻击/拒绝行为，完全不配合" }
  ],

  // 生命体征选项（对应问卷第16题）
  vitalSignsOptions: [
    { label: "1.0- 生命体征稳定（血压 / 心率 / 呼吸正常）", value: "生命体征稳定（血压 / 心率 / 呼吸正常）" },
    { label: "1.6- 生命体征波动（需药物维持）--稳定后接收", value: "生命体征波动（需药物维持）" },
    { label: "2.0- 生命体征不稳定（需生命支持）--拒收", value: "生命体征不稳定（需生命支持）" }
  ],

  // 说话能力选项（对应问卷第17题）
  speakingAbilityOptions: [
    { label: "1.0- 完全正常，或仅有轻微构音不清", value: "完全正常，或仅有轻微构音不清" },
    { label: "1.1- 表达有障碍，但能说完整短句", value: "表达有障碍，但能说完整短句" },
    { label: "1.4- 仅能说单词/短语", value: "仅能说单词/短语" },
    { label: "1.6- 仅能发个别单音", value: "仅能发个别单音" },
    { label: "1.8- 完全不能说（运动性失语）", value: "完全不能说（运动性失语）" }
  ],

  // 听懂能力选项（对应问卷第18题）
  understandingAbilityOptions: [
    { label: "1.0- 完全明白他人话语及复杂指令", value: "完全明白他人话语及复杂指令" },
    { label: "1.1- 能明白日常简单对话/指令", value: "能明白日常简单对话/指令" },
    { label: "1.3- 仅明白少量简单词汇/手势", value: "仅明白少量简单词汇/手势" },
    { label: "1.7- 对语言基本无反应（感觉性失语）", value: "对语言基本无反应（感觉性失语）" }
  ],

  // 认知功能选项（对应问卷第19题）
  cognitiveFunctionOptions: [
    { label: "1.0- 认知基本正常，无单侧忽略", value: "认知基本正常，无单侧忽略" },
    { label: "1.1- 轻度执行功能下降，偶有单侧忽略", value: "轻度执行功能下降，偶有单侧忽略" },
    { label: "1.5- 中度认知障碍，明显单侧忽略", value: "中度认知障碍，明显单侧忽略" },
    { label: "1.8- 重度认知障碍，严重单侧忽略或全面认知障碍", value: "重度认知障碍，严重单侧忽略或全面认知障碍" }
  ],

  // 上肢近端能力选项（对应问卷第20题）
  upperLimbFunctionOptions: [
    { label: "1.0- 胳膊能正常抬起梳头", value: "胳膊能正常抬起梳头" },
    { label: "1.1- 胳膊抬起能摸到桌子", value: "胳膊抬起能摸到桌子" },
    { label: "1.5- 胳膊只能平移", value: "胳膊只能平移" },
    { label: "1.8- 完全弛缓，完全无运动", value: "完全弛缓，完全无运动" }
  ],

  // 手部精细功能选项（对应问卷第21题）
  handFunctionOptions: [
    { label: "1.0- 能完成精细操作(写字、扣扣)", value: "能完成精细操作(写字、扣扣)" },
    { label: "1.2- 能抓握释放，灵活性下降", value: "能抓握释放，灵活性下降" },
    { label: "1.5- 仅能粗大抓握", value: "仅能粗大抓握" },
    { label: "1.7- 仅有集团屈曲", value: "仅有集团屈曲" },
    { label: "1.9- 完全弛缓", value: "完全弛缓" }
  ],

  // 躯干控制选项（对应问卷第22题）
  trunkControlOptions: [
    { label: "1.0- 能独立坐稳，动态平衡好", value: "能独立坐稳，动态平衡好" },
    { label: "1.1- 能独立坐稳，静态平衡好", value: "能独立坐稳，静态平衡好" },
    { label: "1.2- 需用手撑着才能坐稳", value: "需用手撑着才能坐稳" },
    { label: "1.5- 需靠背或他人扶着才能坐", value: "需靠背或他人扶着才能坐" },
    { label: "1.8- 完全无法保持坐姿（瘫倒）", value: "完全无法保持坐姿（瘫倒）" }
  ],

  // 站立平衡选项（对应问卷第23题）
  standingBalanceOptions: [
    { label: "1.0- 独立站立，单腿站>10秒", value: "独立站立，单腿站>10秒" },
    { label: "1.1- 独立站立，单腿站<5秒", value: "独立站立，单腿站<5秒" },
    { label: "1.4- 扶持下站立稳定", value: "扶持下站立稳定" },
    { label: "1.7- 最大辅助下勉强站立", value: "最大辅助下勉强站立" },
    { label: "2.0- 完全不能站立", value: "完全不能站立" }
  ],

  // 行走能力选项（对应问卷第24题）
  walkingAbilityOptions: [
    { label: "1.0- 独立走，步态基本平稳", value: "独立走，步态基本平稳" },
    { label: "1.1- 独立行走，但步态轻微异常", value: "独立行走，但步态轻微异常" },
    { label: "1.2- 需用拐杖/助行器，独立行走", value: "需用拐杖/助行器，独立行走" },
    { label: "1.4- 需别人轻度扶着才能走", value: "需别人轻度扶着才能走" },
    { label: "1.6- 需别人重度扶持才能挪步", value: "需别人重度扶持才能挪步" },
    { label: "1.9- 完全不能走(靠轮椅)", value: "完全不能走(靠轮椅)" },
    { label: "2.1- 完全卧床，无法坐轮椅", value: "完全卧床，无法坐轮椅" }
  ],

  // 肢体感觉选项（对应问卷第25题）
  limbSensationOptions: [
    { label: "1.0- 完全有感觉", value: "完全有感觉" },
    { label: "1.1- 有点麻木(能感觉到但不敏感)", value: "有点麻木(能感觉到但不敏感)" },
    { label: "1.4- 大部分没感觉(仅深压有知觉)", value: "大部分没感觉(仅深压有知觉)" },
    { label: "1.7- 完全没知觉", value: "完全没知觉" }
  ],

  // 吞咽安全选项（对应问卷第26题）
  swallowingSafetyOptions: [
    { label: "1.0- 正常进食/水，无呛咳", value: "正常进食/水，无呛咳" },
    { label: "1.1- 饮水呛咳，或进食后有异物感", value: "饮水呛咳，或进食后有异物感" },
    { label: "1.5- 进软食/糊状食物尚可，饮水呛咳", value: "进软食/糊状食物尚可，饮水呛咳" },
    { label: "1.8- 仅能缓慢进食少量糊状食物，需部分鼻饲补充", value: "仅能缓慢进食少量糊状食物，需部分鼻饲补充" },
    { label: "2.0- 完全依赖鼻饲，正处于拔管训练期", value: "完全依赖鼻饲，正处于拔管训练期" },
    { label: "2.2- 完全依赖鼻饲/胃造瘘，无法尝试拔管", value: "完全依赖鼻饲/胃造瘘，无法尝试拔管" }
  ],

  // 面部功能选项（对应问卷第27题）
  facialFunctionOptions: [
    { label: "1.0- 表情正常(对称)，无流涎，闭目完全", value: "表情正常(对称)，无流涎，闭目完全" },
    { label: "1.1- 表情少，微笑稍不对称，偶有轻微流涎", value: "表情少，微笑稍不对称，偶有轻微流涎" },
    { label: "1.4- 明显面瘫，常流涎，闭目力弱", value: "明显面瘫，常流涎，闭目力弱" },
    { label: "1.7- 严重面瘫，口角持续漏水，闭目不全", value: "严重面瘫，口角持续漏水，闭目不全" }
  ],

  // 转移能力选项（对应问卷第28题）
  transferAbilityOptions: [
    { label: "1.0- 完全独立安全完成", value: "完全独立安全完成" },
    { label: "1.3- 需监护或少量辅助", value: "需监护或少量辅助" },
    { label: "1.6- 需1人中度/大量扶持", value: "需1人中度/大量扶持" },
    { label: "1.9- 需2人或借助机器", value: "需2人或借助机器" },
    { label: "2.2- 完全依赖，无法转移", value: "完全依赖，无法转移" }
  ],

  // 二便控制选项（对应问卷第29题）
  continenceOptions: [
    { label: "1.0- 完全能控制（大小便均可自主控制）", value: "完全能控制（大小便均可自主控制）" },
    { label: "1.1- 偶尔漏尿/便，但多数时间能控制", value: "偶尔漏尿/便，但多数时间能控制" },
    { label: "1.4- 经常漏尿/便，需用尿不湿/护理垫，有便意/尿意", value: "经常漏尿/便，需用尿不湿/护理垫，有便意/尿意" },
    { label: "1.8- 完全不能控制（大小便失禁，需全程护理）", value: "完全不能控制（大小便失禁，需全程护理）" }
  ],

  // 自理能力选项（对应问卷第30题）
  selfCareOptions: [
    { label: "1.0- 完全能自理（能独立完成穿衣、洗漱、如厕、进食等）", value: "完全能自理（能独立完成穿衣、洗漱、如厕、进食等）" },
    { label: "1.2- 大部分自理，但需较长时间或部分辅助", value: "大部分自理，但需较长时间或部分辅助" },
    { label: "1.5- 部分自理，需较多辅助", value: "部分自理，需较多辅助" },
    { label: "1.9- 完全不能自理，全部需要他人帮助", value: "完全不能自理，全部需要他人帮助" }
  ],

  // 家庭支持选项（对应问卷第31题）
  familySupportOptions: [
    { label: "0.9- 支持意愿强", value: "支持意愿强" },
    { label: "1.0- 支持意愿较强", value: "支持意愿较强" },
    { label: "1.1- 支持意愿一般", value: "支持意愿一般" },
    { label: "1.15- 支持意愿较弱", value: "支持意愿较弱" }
  ]
};

Page({
  data: {
    // 当前表单步骤
    currentStep: 1,
    totalSteps: 6,
    
    // 加载状态
    loading: false,
    
    // 是否显示确认提交弹窗
    showSubmitConfirm: false,
    
    // 防重复提交：上次提交时间戳
    lastSubmitTime: 0,
    
    // ============ 第一部分：基本信息 ============
    patientName: '',
    gender: '男',
    birthDate: '',
    strokeType: '',
    paralysisType: '',
    onsetDate: '',
    assessmentDate: '',
    
    // ============ 第二部分：意识状态判定 ============
    consciousness: '',
    
    // ============ 第三部分：神经损伤维度 ============
    strokeTypeAndLocation: '',
    lesionRange: '',
    acuteComplication: '',
    recurrence: '',
    
    // ============ 第四部分：身体基础维度 ============
    diseaseControl: '',
    nutrition: '',
    emotion: '',
    vitalSigns: '',
    
    // ============ 第五部分：功能状态维度（14个子项） ============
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
    
    // ============ 第六部分：病龄与年龄支持 ============
    // 注意：病龄和年龄区间由系统自动计算，只需原始数据
    familySupport: '',
    
    // ============ 选项配置 ============
    options: OPTIONS_CONFIG,
    
    // 是否锁定四肢瘫相关功能（不可编辑）
    isQuadriplegiaLocked: false
  },

  onLoad: function(options) {
    // 设置评估日期为今天
    const today = this.formatDate(new Date());
    
    console.log('页面加载，设置评估日期:', today);
    
    // 初始化数据，确保所有字段都有初始值
    this.setData({
      assessmentDate: today,
      // 确保关键字段有初始值，避免undefined
      patientName: this.data.patientName || '',
      gender: this.data.gender || '男',
      birthDate: this.data.birthDate || '',
      strokeType: this.data.strokeType || '',
      paralysisType: this.data.paralysisType || '',
      onsetDate: this.data.onsetDate || '',
      consciousness: this.data.consciousness || '',
      strokeTypeAndLocation: this.data.strokeTypeAndLocation || '',
      lesionRange: this.data.lesionRange || '',
      acuteComplication: this.data.acuteComplication || '',
      recurrence: this.data.recurrence || '',
      diseaseControl: this.data.diseaseControl || '',
      nutrition: this.data.nutrition || '',
      emotion: this.data.emotion || '',
      vitalSigns: this.data.vitalSigns || '',
      speakingAbility: this.data.speakingAbility || '',
      understandingAbility: this.data.understandingAbility || '',
      cognitiveFunction: this.data.cognitiveFunction || '',
      upperLimbFunction: this.data.upperLimbFunction || '',
      handFunction: this.data.handFunction || '',
      trunkControl: this.data.trunkControl || '',
      standingBalance: this.data.standingBalance || '',
      walkingAbility: this.data.walkingAbility || '',
      limbSensation: this.data.limbSensation || '',
      swallowingSafety: this.data.swallowingSafety || '',
      facialFunction: this.data.facialFunction || '',
      transferAbility: this.data.transferAbility || '',
      continence: this.data.continence || '',
      selfCare: this.data.selfCare || '',
      familySupport: this.data.familySupport || ''
    });
    
    console.log('页面加载完成，初始数据设置完成');
    
    // 如果有缓存数据，恢复上次填写的内容
    this.restoreFormData();
    
    // 初始化云开发
    this.initCloud();
  },

  // 初始化云开发
  initCloud: function() {
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力');
      return;
    }
    
    wx.cloud.init({
      env: '你的环境ID', // 替换为你的环境ID
      traceUser: true
    });
  },

  // 格式化日期为 YYYY-MM-DD
  formatDate: function(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  },

  // 保存表单数据到本地缓存
  saveFormData: function() {
    const formData = this.getFormData();
    wx.setStorageSync('assessment_form_data', formData);
    console.log('表单数据已保存到缓存');
  },

  // 从本地缓存恢复表单数据
  restoreFormData: function() {
    try {
      const savedData = wx.getStorageSync('assessment_form_data');
      if (savedData) {
        this.setData(savedData);
        console.log('表单数据已从缓存恢复');
        
        // 恢复后检查四肢瘫锁定状态
        if (savedData.paralysisType === '四肢瘫/全瘫（四肢完全性瘫痪）') {
          this.setData({
            isQuadriplegiaLocked: true
          });
        }
      }
    } catch (error) {
      console.error('恢复缓存数据失败:', error);
    }
  },

  // 清除缓存数据
  clearFormData: function() {
    wx.removeStorageSync('assessment_form_data');
    console.log('表单缓存已清除');
  },

  // 获取完整的表单数据
  getFormData: function() {
    const data = {};
    const fields = [
      'patientName', 'gender', 'birthDate', 'strokeType', 'paralysisType',
      'onsetDate', 'assessmentDate', 'consciousness', 'strokeTypeAndLocation',
      'lesionRange', 'acuteComplication', 'recurrence', 'diseaseControl',
      'nutrition', 'emotion', 'vitalSigns', 'speakingAbility',
      'understandingAbility', 'cognitiveFunction', 'upperLimbFunction',
      'handFunction', 'trunkControl', 'standingBalance', 'walkingAbility',
      'limbSensation', 'swallowingSafety', 'facialFunction', 'transferAbility',
      'continence', 'selfCare', 'familySupport'
    ];

    fields.forEach(field => {
      data[field] = this.data[field];
    });

    return data;
  },

  // ============ 表单导航控制 ============
  goToStep: function(step) {
    // 验证当前步骤是否完成
    if (!this.validateCurrentStep()) {
      return;
    }

    // 保存当前步骤数据
    this.saveFormData();

    // 滚动到顶部
    wx.pageScrollTo({
      scrollTop: 0,
      duration: 300
    });

    // 更新步骤
    this.setData({
      currentStep: step
    });
  },

  goToPrevStep: function() {
    if (this.data.currentStep > 1) {
      this.goToStep(this.data.currentStep - 1);
    }
  },

  goToNextStep: function() {
    if (this.data.currentStep < this.data.totalSteps) {
      this.goToStep(this.data.currentStep + 1);
    }
  },

  // ============ 表单验证 ============
  validateCurrentStep: function() {
    const step = this.data.currentStep;
    let isValid = true;
    let errorMessage = '';

    switch(step) {
      case 1: // 基本信息
        if (!this.data.patientName.trim()) {
          errorMessage = '请填写患者姓名';
          isValid = false;
        } else if (!this.data.birthDate) {
          errorMessage = '请选择出生日期';
          isValid = false;
        } else if (!this.data.strokeType) {
          errorMessage = '请选择卒中类型';
          isValid = false;
        } else if (!this.data.paralysisType) {
          errorMessage = '请选择瘫痪侧别与程度';
          isValid = false;
        } else if (!this.data.onsetDate) {
          errorMessage = '请选择发病日期';
          isValid = false;
        }
        break;

      case 2: // 意识状态判定
        if (!this.data.consciousness) {
          errorMessage = '请选择意识状态';
          isValid = false;
        }
        break;

      case 3: // 神经损伤维度
        if (!this.data.strokeTypeAndLocation) {
          errorMessage = '请选择卒中类型与部位';
          isValid = false;
        } else if (!this.data.lesionRange) {
          errorMessage = '请选择病灶范围与数量';
          isValid = false;
        } else if (!this.data.acuteComplication) {
          errorMessage = '请选择急性期并发症';
          isValid = false;
        } else if (!this.data.recurrence) {
          errorMessage = '请选择复发与累积损伤';
          isValid = false;
        }
        break;

      case 4: // 身体基础维度
        if (!this.data.diseaseControl) {
          errorMessage = '请选择基础病控制情况';
          isValid = false;
        } else if (!this.data.nutrition) {
          errorMessage = '请选择营养与代谢情况';
          isValid = false;
        } else if (!this.data.emotion) {
          errorMessage = '请选择情绪与动机';
          isValid = false;
        } else if (!this.data.vitalSigns) {
          errorMessage = '请选择生命体征';
          isValid = false;
        }
        
        // 生命体征不稳定时拒收
        if (this.data.vitalSigns === '生命体征不稳定（需生命支持）') {
          wx.showModal({
            title: '拒收提示',
            content: '生命体征不稳定患者建议先进行医疗处理，稳定后再评估接收',
            showCancel: false,
            confirmText: '确定',
            success: (res) => {
              if (res.confirm) {
                // 重置生命体征选择
                this.setData({
                  vitalSigns: ''
                });
              }
            }
          });
          isValid = false;
        }
        break;

      case 5: // 功能状态维度
        // 检查所有14个子项
        const functionFields = [
          { field: 'speakingAbility', name: '说话能力' },
          { field: 'understandingAbility', name: '听懂能力' },
          { field: 'cognitiveFunction', name: '认知功能' },
          { field: 'upperLimbFunction', name: '上肢近端能力' },
          { field: 'handFunction', name: '手部精细功能' },
          { field: 'trunkControl', name: '躯干控制' },
          { field: 'standingBalance', name: '站立平衡' },
          { field: 'walkingAbility', name: '行走能力' },
          { field: 'limbSensation', name: '肢体感觉' },
          { field: 'swallowingSafety', name: '吞咽安全' },
          { field: 'facialFunction', name: '面部功能' },
          { field: 'transferAbility', name: '转移能力' },
          { field: 'continence', name: '二便控制' },
          { field: 'selfCare', name: '自理能力' }
        ];

        for (const item of functionFields) {
          if (!this.data[item.field]) {
            errorMessage = `请选择${item.name}`;
            isValid = false;
            break;
          }
        }
        break;

      case 6: // 病龄与年龄支持
        if (!this.data.familySupport) {
          errorMessage = '请选择家庭支持情况';
          isValid = false;
        }
        break;
    }

    if (!isValid) {
      wx.showToast({
        title: errorMessage,
        icon: 'none',
        duration: 2000
      });
    }

    return isValid;
  },

  validateAllSteps: function() {
    for (let step = 1; step <= this.data.totalSteps; step++) {
      this.setData({ currentStep: step });
      if (!this.validateCurrentStep()) {
        wx.showToast({
          title: `第${step}部分填写不完整`,
          icon: 'none',
          duration: 2000
        });
        return false;
      }
    }
    
    // 验证通过后恢复当前步骤
    this.setData({ currentStep: 6 });
    return true;
  },

  // ============ 表单数据绑定 ============
  // 处理文本输入
  onInputChange: function(e) {
    const { field } = e.currentTarget.dataset;
    const value = e.detail.value;
    
    this.setData({
      [field]: value
    });
    
    // 实时保存到缓存
    this.saveFormData();
  },

  // 处理单选按钮选择 - 修复版
  onRadioChange: function(e) {
    const { field, value } = e.currentTarget.dataset;
    
    console.log('单选按钮点击:', field, value);
    
    // 处理四肢瘫特殊逻辑
    if (field === 'paralysisType' && value === '四肢瘫/全瘫（四肢完全性瘫痪）') {
      // 自动锁定4项功能为最严重等级
      this.setData({
        upperLimbFunction: '完全弛缓，完全无运动',
        handFunction: '完全弛缓',
        standingBalance: '完全不能站立',
        walkingAbility: '完全不能走(靠轮椅)',
        isQuadriplegiaLocked: true
      });
      
      wx.showToast({
        title: '四肢瘫：4项功能已自动锁定',
        icon: 'none',
        duration: 2000
      });
    } else if (field === 'paralysisType') {
      // 如果之前是四肢瘫，现在选择其他类型，解除锁定
      if (this.data.isQuadriplegiaLocked) {
        this.setData({
          isQuadriplegiaLocked: false
        });
      }
    }
    
    // 处理生命体征特殊逻辑
    if (field === 'vitalSigns' && value === '生命体征不稳定（需生命支持）') {
      wx.showModal({
        title: '拒收提示',
        content: '生命体征不稳定患者建议先进行医疗处理，稳定后再评估接收',
        showCancel: false,
        confirmText: '确定',
        success: (res) => {
          if (res.confirm) {
            // 用户确认后，可以选择其他选项
            // 这里不清除选择，让用户自己重新选择
          }
        }
      });
    }
    
    // 更新数据
    this.setData({
      [field]: value
    });
    
    // 实时保存到缓存
    this.saveFormData();
  },

  // 处理日期选择
  onDateChange: function(e) {
    const { field } = e.currentTarget.dataset;
    const value = e.detail.value;
    
    this.setData({
      [field]: value
    });
    
    // 实时保存到缓存
    this.saveFormData();
  },

  // 处理picker选择
  onPickerChange: function(e) {
    const { field } = e.currentTarget.dataset;
    const value = e.detail.value;
    
    this.setData({
      [field]: value
    });
    
    // 实时保存到缓存
    this.saveFormData();
  },

  // ============ 提交表单 ============
  onSubmit: function() {
    // 防重复提交检查（3秒内不能重复提交）
    const now = Date.now();
    if (this.data.lastSubmitTime && (now - this.data.lastSubmitTime < 3000)) {
      wx.showToast({
        title: '请勿重复提交，请稍后再试',
        icon: 'none',
        duration: 2000
      });
      return;
    }
    
    this.setData({
      lastSubmitTime: now
    });
    
    // 验证所有步骤
    if (!this.validateAllSteps()) {
      return;
    }
    
    // 验证生命体征是否稳定
    if (this.data.vitalSigns === '生命体征不稳定（需生命支持）') {
      wx.showModal({
        title: '拒收提示',
        content: '生命体征不稳定患者无法进行评估，请选择稳定后再提交',
        showCancel: false,
        confirmText: '确定'
      });
      return;
    }
    
    // 显示确认弹窗
    this.setData({
      showSubmitConfirm: true
    });
  },

  // 取消提交
  onCancelSubmit: function() {
    this.setData({
      showSubmitConfirm: false
    });
  },

  // 确认提交
  onConfirmSubmit: function() {
    this.setData({
      showSubmitConfirm: false,
      loading: true
    });
    
    // 获取用户ID（假设已登录）
    const userId = wx.getStorageSync('userId') || 'temp-user-' + Date.now();
    
    // 准备提交数据
    const formData = this.getFormData();
    console.log('提交的评估数据:', formData);
    
    // 调用定价引擎云函数
    wx.cloud.callFunction({
      name: 'pricing-engine-v2',
      data: {
        assessmentData: formData,
        userId: userId
      },
      success: res => {
        console.log('云函数调用成功:', res);
        if (res.result && res.result.success) {
          // 保存评估结果到缓存
          wx.setStorageSync('last_assessment_result', res.result.data);
          
          // 清除表单缓存
          this.clearFormData();
          
          // 跳转到结果页面
          wx.navigateTo({
            url: `/pages/assessment/result?id=${res.result.data.assessmentId}`
          });
        } else {
          wx.showToast({
            title: res.result?.message || '计算失败',
            icon: 'error',
            duration: 3000
          });
        }
      },
      fail: err => {
        console.error('云函数调用失败:', err);
        wx.showToast({
          title: '网络错误，请重试',
          icon: 'error',
          duration: 3000
        });
      },
      complete: () => {
        this.setData({ loading: false });
      }
    });
  },

  // ============ 辅助函数 ============
  // 获取步骤完成百分比
  getProgressPercentage: function() {
    const totalFields = 31; // 总字段数
    let filledFields = 0;
    const formData = this.getFormData();
    
    Object.values(formData).forEach(value => {
      if (value !== null && value !== undefined && value !== '') {
        filledFields++;
      }
    });
    
    return Math.round((filledFields / totalFields) * 100);
  },

  // 计算病龄（月）
  calculateDiseaseAgeMonths: function(onsetDate, assessmentDate) {
    if (!onsetDate || !assessmentDate) return 0;
    
    try {
      const onset = new Date(onsetDate);
      const assessment = new Date(assessmentDate);
      const months = (assessment.getFullYear() - onset.getFullYear()) * 12 +
                     (assessment.getMonth() - onset.getMonth());
      return Math.max(0, months);
    } catch (error) {
      console.error('计算病龄失败:', error);
      return 0;
    }
  },

  // 计算年龄
  calculateAge: function(birthDate, assessmentDate) {
    if (!birthDate || !assessmentDate) return 0;
    
    try {
      const birth = new Date(birthDate);
      const assessment = new Date(assessmentDate);
      let age = assessment.getFullYear() - birth.getFullYear();
      const monthDiff = assessment.getMonth() - birth.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && assessment.getDate() < birth.getDate())) {
        age--;
      }
      
      return age;
    } catch (error) {
      console.error('计算年龄失败:', error);
      return 0;
    }
  },

  // 显示帮助信息
  showHelp: function(e) {
    const { title, content } = e.currentTarget.dataset;
    wx.showModal({
      title: title || '填写说明',
      content: content || '请根据实际情况选择最符合的选项',
      showCancel: false,
      confirmText: '知道了'
    });
  },
  
  // 重置表单
  resetForm: function() {
    wx.showModal({
      title: '确认重置',
      content: '确定要重置所有表单数据吗？',
      success: (res) => {
        if (res.confirm) {
          // 清除所有数据
          this.setData({
            patientName: '',
            gender: '男',
            birthDate: '',
            strokeType: '',
            paralysisType: '',
            onsetDate: '',
            assessmentDate: this.formatDate(new Date()),
            consciousness: '',
            strokeTypeAndLocation: '',
            lesionRange: '',
            acuteComplication: '',
            recurrence: '',
            diseaseControl: '',
            nutrition: '',
            emotion: '',
            vitalSigns: '',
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
            familySupport: '',
            isQuadriplegiaLocked: false,
            currentStep: 1
          });
          
          // 清除缓存
          this.clearFormData();
          
          wx.showToast({
            title: '表单已重置',
            icon: 'success',
            duration: 1500
          });
        }
      }
    });
  }
});