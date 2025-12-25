// pages/assessment/index/index.js

// 导入意识状态配置
const CONSCIOUSNESS_CONFIG = require('../../../config/consciousnessConfig');

// 导入价格计算工具
const priceCalculator = require('../../utils/priceCalculator.js');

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

// 计算病龄（月）的独立函数
function calculateDiseaseAgeMonths(onsetDate, assessmentDate) {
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
}

// 计算年龄的独立函数
function calculateAge(birthDate, assessmentDate) {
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
}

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
    patientName: '测试患者',
    gender: '男',
    birthDate: '1970-01-01', // 出生时间都放在1970年1月1日
    strokeType: '缺血型',
    paralysisType: '左侧偏瘫（左上下肢瘫痪）',
    onsetDate: '', // 发病日期在onLoad中动态计算
    assessmentDate: '',
    
    // ============ 第二部分：意识状态判定 ============
    consciousness: '清醒',
    
    // ============ 第三部分：神经损伤维度 ============
    strokeTypeAndLocation: '基底节 / 放射冠区梗死，导致轻度偏瘫', // 选基底节第项
    lesionRange: '多发腔隙性梗死', // 病灶选多发性腔隙性梗死
    acuteComplication: '无并发症', // 急性期无病发症
    recurrence: '复发 2 次，新发病灶非关键区', // 复发累计选复发2次
    
    // ============ 第四部分：身体基础维度 ============
    diseaseControl: '无基础病，或控制极佳',
    nutrition: '营养良好，经口进食正常',
    emotion: '积极主动，康复意愿极强',
    vitalSigns: '生命体征稳定（血压 / 心率 / 呼吸正常）',
    
    // ============ 第五部分：功能状态维度（14个子项） ============
    speakingAbility: '表达有障碍，但能说完整短句',
    understandingAbility: '能明白日常简单对话/指令',
    cognitiveFunction: '轻度执行功能下降，偶有单侧忽略',
    upperLimbFunction: '胳膊抬起能摸到桌子',
    handFunction: '能抓握释放，灵活性下降',
    trunkControl: '能独立坐稳，静态平衡好',
    standingBalance: '独立站立，单腿站<5秒',
    walkingAbility: '独立行走，但步态轻微异常',
    limbSensation: '有点麻木(能感觉到但不敏感)',
    swallowingSafety: '饮水呛咳，或进食后有异物感',
    facialFunction: '表情少，微笑稍不对称，偶有轻微流涎',
    transferAbility: '需监护或少量辅助',
    continence: '偶尔漏尿/便，但多数时间能控制',
    selfCare: '大部分自理，但需较长时间或部分辅助',
    
    // ============ 第六部分：病龄与年龄支持 ============
    familySupport: '支持意愿强',
    
    // ============ 选项配置 ============
    options: OPTIONS_CONFIG,
    
    // 是否锁定四肢瘫相关功能（不可编辑）
    isQuadriplegiaLocked: false
  },

  onLoad: function(options) {
    console.log('🔥 强制默认值修复开始');
    
    // 1. 彻底清空缓存（避免干扰）
    wx.removeStorageSync('assessment_form_data');
    console.log('✅ 缓存已清空');
    
    // 2. 获取应用实例
    const app = getApp();
    
    // 3. 🔥 强制设置默认值（无视缓存，优先级最高）
    const today = this.formatDate(new Date());
    const onsetDate = this.calculateOnsetDate(today);
    
    const defaultFormData = {
      // 第一部分：基本信息
      patientName: "", // 患者姓名不用填写，留空
      gender: "男", 
      birthDate: "1970-01-01", // 固定默认出生日期
      strokeType: "缺血型",
      paralysisType: "左侧偏瘫（左上下肢瘫痪）",
      consciousness: "清醒",
      assessmentDate: today,
      onsetDate: onsetDate,
      
      // 第三部分：神经损伤维度
      strokeTypeAndLocation: "基底节 / 放射冠区梗死，导致轻度偏瘫", // 基底节第二项
      lesionRange: "多发腔隙性梗死", // 病灶类型
      acuteComplication: "无并发症", // 急性期无并发症
      recurrence: "复发 2 次，新发病灶非关键区", // 复发累计2次
      
      // 第四部分：身体基础维度
      diseaseControl: "无基础病，或控制极佳",
      nutrition: "营养良好，经口进食正常", 
      emotion: "积极主动，康复意愿极强",
      vitalSigns: "生命体征稳定（血压 / 心率 / 呼吸正常）",
      
      // 第五部分：功能状态维度
      speakingAbility: "表达有障碍，但能说完整短句",
      understandingAbility: "能明白日常简单对话/指令",
      cognitiveFunction: "轻度执行功能下降，偶有单侧忽略",
      upperLimbFunction: "胳膊抬起能摸到桌子",
      handFunction: "能抓握释放，灵活性下降",
      trunkControl: "能独立坐稳，静态平衡好",
      standingBalance: "独立站立，单腿站<5秒",
      walkingAbility: "独立行走，但步态轻微异常",
      limbSensation: "有点麻木(能感觉到但不敏感)",
      swallowingSafety: "饮水呛咳，或进食后有异物感",
      facialFunction: "表情少，微笑稍不对称，偶有轻微流涎",
      transferAbility: "需监护或少量辅助",
      continence: "偶尔漏尿/便，但多数时间能控制",
      selfCare: "大部分自理，但需较长时间或部分辅助",
      
      // 第六部分：病龄与年龄支持
      familySupport: "支持意愿强",
      
      // 其他状态
      currentStep: 1,
      isQuadriplegiaLocked: false,
      loading: false
    };
    
    // 4. 🔥 强制赋值到页面
    this.setData(defaultFormData, () => {
      console.log('🔥 强制默认值已赋值:', {
        出生日期: this.data.birthDate,
        发病日期: this.data.onsetDate,
        卒中类型: this.data.strokeType,
        瘫痪范围: this.data.paralysisType,
        神经评估: this.data.strokeTypeAndLocation
      });
    });
    
    // 5. 初始化云开发
    this.initCloud();
    
    console.log('🔥 强制默认值修复完成');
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

  // 计算发病日期（评估日期前6个月）
  calculateOnsetDate: function(assessmentDate) {
    try {
      const assessment = new Date(assessmentDate);
      const onsetDate = new Date(assessment);
      onsetDate.setMonth(onsetDate.getMonth() - 6);
      return this.formatDate(onsetDate);
    } catch (error) {
      console.error('计算发病日期失败:', error);
      // 如果计算失败，返回默认值（今天的前6个月）
      const today = new Date();
      today.setMonth(today.getMonth() - 6);
      return this.formatDate(today);
    }
  },

  // 保存表单数据到本地缓存（只保存用户修改过的字段）
  saveFormData: function() {
    const app = getApp();
    const defaultData = this.getDefaultFormData(app);
    const currentData = this.getFormData();
    
    // 筛选用户真正修改过的字段（排除和默认值一致的）
    const userModifiedData = {};
    Object.keys(currentData).forEach(key => {
      if (currentData[key] !== defaultData[key]) {
        userModifiedData[key] = currentData[key];
      }
    });
    
    // 只保存用户修改过的字段，默认值不存入缓存
    if (Object.keys(userModifiedData).length > 0) {
      wx.setStorageSync('assessment_form_data', userModifiedData);
      console.log('用户修改的数据已保存到缓存');
    } else {
      // 如果没有用户修改的数据，清除缓存
      wx.removeStorageSync('assessment_form_data');
      console.log('没有用户修改的数据，清除缓存');
    }
  },

  // 获取全局默认值
  getDefaultFormData: function(app) {
    const patientInfo = app.getDefaultValue('patientInfo') || {};
    const neuralAssessment = app.getDefaultValue('neuralAssessment') || {};
    const physicalAssessment = app.getDefaultValue('physicalAssessment') || {};
    const functionalAssessment = app.getDefaultValue('functionalAssessment') || {};
    const ageSupport = app.getDefaultValue('ageSupport') || {};
    
    return {
      // 第一部分：基本信息
      patientName: patientInfo.patientName || '测试患者',
      gender: patientInfo.gender || '男',
      birthDate: patientInfo.birthDate || '1970-01-01',
      strokeType: patientInfo.strokeType || '缺血型',
      paralysisType: patientInfo.paralysisRange || '左侧偏瘫（左上下肢瘫痪）',
      consciousness: patientInfo.consciousnessType || '清醒',
      
      // 第三部分：神经损伤维度
      strokeTypeAndLocation: neuralAssessment.strokeTypeAndLocation || '基底节 / 放射冠区梗死，导致轻度偏瘫',
      lesionRange: neuralAssessment.lesionRange || '多发腔隙性梗死',
      acuteComplication: neuralAssessment.acuteComplication || '无并发症',
      recurrence: neuralAssessment.recurrence || '复发 2 次，新发病灶非关键区',
      
      // 第四部分：身体基础维度
      diseaseControl: physicalAssessment.diseaseControl || '无基础病，或控制极佳',
      nutrition: physicalAssessment.nutrition || '营养良好，经口进食正常',
      emotion: physicalAssessment.emotion || '积极主动，康复意愿极强',
      vitalSigns: physicalAssessment.vitalSigns || '生命体征稳定（血压 / 心率 / 呼吸正常）',
      
      // 第五部分：功能状态维度
      speakingAbility: functionalAssessment.speakingAbility || '表达有障碍，但能说完整短句',
      understandingAbility: functionalAssessment.understandingAbility || '能明白日常简单对话/指令',
      cognitiveFunction: functionalAssessment.cognitiveFunction || '轻度执行功能下降，偶有单侧忽略',
      upperLimbFunction: functionalAssessment.upperLimbFunction || '胳膊抬起能摸到桌子',
      handFunction: functionalAssessment.handFunction || '能抓握释放，灵活性下降',
      trunkControl: functionalAssessment.trunkControl || '能独立坐稳，静态平衡好',
      standingBalance: functionalAssessment.standingBalance || '独立站立，单腿站<5秒',
      walkingAbility: functionalAssessment.walkingAbility || '独立行走，但步态轻微异常',
      limbSensation: functionalAssessment.limbSensation || '有点麻木(能感觉到但不敏感)',
      swallowingSafety: functionalAssessment.swallowingSafety || '饮水呛咳，或进食后有异物感',
      facialFunction: functionalAssessment.facialFunction || '表情少，微笑稍不对称，偶有轻微流涎',
      transferAbility: functionalAssessment.transferAbility || '需监护或少量辅助',
      continence: functionalAssessment.continence || '偶尔漏尿/便，但多数时间能控制',
      selfCare: functionalAssessment.selfCare || '大部分自理，但需较长时间或部分辅助',
      
      // 第六部分：病龄与年龄支持
      familySupport: ageSupport.familySupport || '支持意愿强'
    };
  },

  // 从本地缓存恢复表单数据（优化版）
  restoreFormData: function(app, defaultData) {
    try {
      const savedData = wx.getStorageSync('assessment_form_data');
      if (savedData) {
        console.log('检测到缓存数据，检查是否需要恢复');
        
        // 筛选用户真正修改过的字段（排除和默认值一致的）
        const userModifiedData = {};
        let hasUserData = false;
        
        Object.keys(savedData).forEach(key => {
          if (savedData[key] !== '' && savedData[key] !== null && savedData[key] !== undefined) {
            // 只恢复与默认值不同的字段（用户修改过的）
            if (savedData[key] !== defaultData[key]) {
              userModifiedData[key] = savedData[key];
              hasUserData = true;
            }
          }
        });
        
        if (hasUserData) {
          console.log('发现用户填写的数据，恢复用户数据');
          this.setData(userModifiedData);
        } else {
          console.log('没有用户填写的数据，保持默认值');
          // 如果缓存中只有默认值，说明用户没有修改，清除缓存
          wx.removeStorageSync('assessment_form_data');
        }
        
        // 恢复后检查四肢瘫锁定状态
        if (savedData.paralysisType === '四肢瘫/全瘫（四肢完全性瘫痪）') {
          this.setData({
            isQuadriplegiaLocked: true
          });
        }
      } else {
        console.log('无缓存数据，保持默认值');
      }
    } catch (error) {
      console.error('恢复缓存数据失败:', error);
      console.log('恢复失败，保持默认值');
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

  // 确认提交 - 优先使用本地价格计算
  onConfirmSubmit: function() {
    this.setData({
      showSubmitConfirm: false,
      loading: true
    });
    
    // 准备提交数据
    const formData = this.getFormData();
    console.log('提交的评估数据:', formData);
    
    try {
      // 使用价格计算工具
      const priceResult = priceCalculator.calculateFinalPrice({
        ...formData,
        functionScores: this.data.functionScores || {},
        coreDisabilityType: formData.coreDisabilityType || '运动障碍'
      });
      
      // 生成评估ID
      const assessmentId = this.generateAssessmentId();
      const completionTime = this.getCurrentTime();
      
      // 保存评估结果到缓存
      const assessmentResult = {
        assessmentId: assessmentId,
        completionTime: completionTime,
        formData: formData,
        priceResult: priceResult,
        success: true
      };
      
      wx.setStorageSync('last_assessment_result', assessmentResult);
      
      // 清除表单缓存
      this.clearFormData();
      
      // 跳转到结果页面，传递价格计算结果
      wx.navigateTo({
        url: `/pages/assessment/result?assessmentData=${encodeURIComponent(JSON.stringify({
          assessmentId: assessmentId,
          completionTime: completionTime,
          mrsLevel: priceResult.mrsLevel,
          basePrice: priceResult.basePrice,
          fdcCoefficient: priceResult.fdcCoefficient,
          tdcCoefficient: priceResult.tdcCoefficient,
          cdcCoefficient: priceResult.cdcCoefficient,
          finalPrice: priceResult.finalPrice
        }))}`
      });
      
    } catch (error) {
      console.error('本地价格计算失败，尝试云函数:', error);
      
      // 如果本地计算失败，调用云函数作为备选
      const userId = wx.getStorageSync('userId') || 'temp-user-' + Date.now();
      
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

  // 计算病龄（月）- 用于WXML显示
  calculateDiseaseAgeMonths: function(onsetDate, assessmentDate) {
    return calculateDiseaseAgeMonths(onsetDate, assessmentDate);
  },

  // 计算年龄 - 用于WXML显示
  calculateAge: function(birthDate, assessmentDate) {
    return calculateAge(birthDate, assessmentDate);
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

  // ============ 辅助函数 ============
  // 生成评估ID
  generateAssessmentId: function() {
    return 'AS' + Date.now().toString().slice(-8);
  },

  // 获取当前时间
  getCurrentTime: function() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  },

  // ============ 价格计算函数 ============
  // 根据Excel "定价规则" 和 "系数汇总" 表格计算最终价格
  calculateFinalPrice: function(assessmentData) {
    try {
      // 1. 计算MRS分级（根据意识状态和行走功能）
      const mrsLevel = this.calculateMRSLevel(
        assessmentData.consciousness,
        assessmentData.walkingScore || 2
      );
      
      // 2. 获取基础价格
      const basePrice = this.getBasePrice(mrsLevel);
      
      // 3. 计算功能状态维度系数（FDC系数）
      // 根据Excel：FDC系数 = SUM(各功能项评分 × 对应权重)
      const fdcCoefficient = this.calculateFDCCoefficient(
        assessmentData.functionScores || this.getDefaultFunctionScores(),
        assessmentData.consciousness
      );
      
      // 4. 计算总难度系数（TDC系数）
      // 根据Excel：TDC = 神经损伤×0.15 + 身体基础×0.25 + 功能状态×0.4 + 病龄×0.1 + 年龄支持×0.1
      const neuralDamageCoefficient = this.getNeuralDamageCoefficient(assessmentData);
      const physicalBaseCoefficient = this.getPhysicalBaseCoefficient(assessmentData);
      const illnessDurationCoefficient = this.getIllnessDurationCoefficient(assessmentData);
      const ageSupportCoefficient = this.getAgeSupportCoefficient(assessmentData);
      
      const tdcCoefficient = (
        neuralDamageCoefficient * 0.15 +
        physicalBaseCoefficient * 0.25 +
        fdcCoefficient * 0.4 +
        illnessDurationCoefficient * 0.1 +
        ageSupportCoefficient * 0.1
      );
      
      // 5. 计算核心障碍系数（CDC系数）
      // 根据Excel "核心障碍" 表格和条件
      const cdcCoefficient = this.calculateCDCCoefficient(
        assessmentData.functionScores || this.getDefaultFunctionScores(),
        assessmentData.coreDisabilityType || '运动障碍'
      );
      
      // 6. 最终价格 = 基础价格 × TDC × CDC
      const finalPrice = Math.round(basePrice * tdcCoefficient * cdcCoefficient);
      
      console.log('价格计算详情:', {
        mrsLevel,
        basePrice,
        fdcCoefficient,
        tdcCoefficient,
        cdcCoefficient,
        neuralDamageCoefficient,
        physicalBaseCoefficient,
        illnessDurationCoefficient,
        ageSupportCoefficient,
        finalPrice
      });
      
      return {
        mrsLevel,
        basePrice,
        fdcCoefficient,
        tdcCoefficient,
        cdcCoefficient,
        finalPrice
      };
      
    } catch (error) {
      console.error('价格计算失败:', error);
      // 返回默认值
      return {
        mrsLevel: '2级',
        basePrice: 59800,
        fdcCoefficient: 1.0,
        tdcCoefficient: 1.0,
        cdcCoefficient: 1.0,
        finalPrice: 59800
      };
    }
  },

  // 计算MRS分级
  calculateMRSLevel: function(consciousness, walkingScore) {
    // 根据意识状态和行走功能评分计算MRS分级
    if (consciousness === '昏迷/植物状态') {
      return '5级';
    } else if (consciousness === '微意识') {
      return '4级';
    } else if (walkingScore === 0) {
      return '4级';
    } else if (walkingScore === 1) {
      return '3级';
    } else if (walkingScore === 2) {
      return '2级';
    } else if (walkingScore === 3) {
      return '1级';
    } else {
      return '0级';
    }
  },

  // 获取基础价格
  getBasePrice: function(mrsLevel) {
    const basePriceMap = {
      '0级': 29800,  // 无症状
      '1级': 39800,  // 轻度残疾
      '2级': 59800,  // 中度残疾
      '3级': 89800,  // 中重度残疾
      '4级': 129800, // 重度残疾
      '5级': 169800  // 极重度残疾
    };
    return basePriceMap[mrsLevel] || 59800;
  },

  // 计算功能状态维度系数（FDC系数）
  calculateFDCCoefficient: function(functionScores, consciousness) {
    // 获取对应意识状态的配置
    const config = CONSCIOUSNESS_CONFIG[consciousness];
    if (!config) {
      console.warn('未找到意识状态配置:', consciousness);
      return 1.0;
    }

    // 功能评分映射表（将评估项映射到配置中的权重键）
    const scoreMapping = {
      '行走功能': 'walking',
      '转移能力': 'transfer',
      '上肢近端功能': 'upperLimb',
      '手部精细功能': 'handFine',
      '吞咽安全': 'swallowing',
      '听懂能力': 'understanding',
      '说话能力': 'speaking',
      '认知功能': 'cognition',
      '自理能力': 'selfCare',
      '二便控制': 'bowelBladder',
      '躯干控制': 'trunkControl',
      '站立平衡': 'standingBalance',
      '肢体感觉': 'limbSensation',
      '面部功能': 'facialFunction'
    };

    let fdcSum = 0;
    let totalWeight = 0;

    // 根据配置计算加权总分
    for (const [itemName, weightKey] of Object.entries(scoreMapping)) {
      const score = functionScores[itemName];
      const weight = config.weights[weightKey];
      
      if (score !== undefined && weight > 0) {
        fdcSum += score * weight;
        totalWeight += weight;
      }
    }

    // 如果没有有效权重，返回默认值
    if (totalWeight === 0) {
      console.warn('没有找到有效权重项');
      return 1.0;
    }

    // 计算FDC系数（加权平均分）
    const fdcCoefficient = fdcSum / totalWeight;
    
    console.log('FDC系数计算详情:', {
      consciousness,
      totalWeight,
      fdcSum,
      fdcCoefficient
    });

    // 限制系数范围
    return Math.max(0.5, Math.min(2.0, fdcCoefficient));
  },

  // 获取神经损伤系数
  getNeuralDamageCoefficient: function(assessmentData) {
    let coefficient = 1.0;
    
    // 根据卒中类型调整
    if (assessmentData.strokeType) {
      if (assessmentData.strokeType.includes('出血型（>60ml）')) {
        coefficient *= 1.8;
      } else if (assessmentData.strokeType.includes('出血型（30-60ml）')) {
        coefficient *= 1.5;
      } else if (assessmentData.strokeType.includes('出血型（<30ml）')) {
        coefficient *= 1.2;
      }
    }

    // 根据病灶范围调整
    if (assessmentData.lesionRange) {
      if (assessmentData.lesionRange.includes('双侧半球受累')) {
        coefficient *= 1.6;
      } else if (assessmentData.lesionRange.includes('多发腔隙性梗死')) {
        coefficient *= 1.3;
      } else if (assessmentData.lesionRange.includes('2-3个散在病灶')) {
        coefficient *= 1.1;
      }
    }

    return Math.min(2.5, coefficient);
  },

  // 获取身体基础系数
  getPhysicalBaseCoefficient: function(assessmentData) {
    let coefficient = 1.0;
    
    // 根据瘫痪类型调整
    if (assessmentData.paralysisType) {
      if (assessmentData.paralysisType.includes('四肢瘫/全瘫')) {
        coefficient *= 2.0;
      } else if (assessmentData.paralysisType.includes('双侧偏瘫')) {
        coefficient *= 1.6;
      } else if (assessmentData.paralysisType.includes('偏瘫')) {
        coefficient *= 1.3;
      } else if (assessmentData.paralysisType.includes('单瘫')) {
        coefficient *= 1.1;
      }
    }

    // 根据并发症调整
    if (assessmentData.acuteComplication) {
      if (assessmentData.acuteComplication.includes('严重')) {
        coefficient *= 1.4;
      } else if (assessmentData.acuteComplication.includes('中度')) {
        coefficient *= 1.2;
      } else if (assessmentData.acuteComplication.includes('轻度')) {
        coefficient *= 1.1;
      }
    }

    return Math.min(2.0, coefficient);
  },

  // 获取病龄系数
  getIllnessDurationCoefficient: function(assessmentData) {
    const diseaseAgeMonths = calculateDiseaseAgeMonths(
      assessmentData.onsetDate, 
      assessmentData.assessmentDate
    );

    if (diseaseAgeMonths <= 1) {
      return 1.3;  // 超急性期
    } else if (diseaseAgeMonths <= 3) {
      return 1.2;  // 急性期
    } else if (diseaseAgeMonths <= 6) {
      return 1.1;  // 亚急性期
    } else if (diseaseAgeMonths <= 12) {
      return 1.0;  // 恢复期早期
    } else {
      return 0.9;  // 恢复期后期/慢性期
    }
  },

  // 获取年龄支持系数
  getAgeSupportCoefficient: function(assessmentData) {
    const age = calculateAge(assessmentData.birthDate, assessmentData.assessmentDate);
    
    if (age < 18) {
      return 1.3;  // 儿童患者
    } else if (age >= 65) {
      return 1.1;  // 老年患者
    } else {
      return 1.0;  // 成人患者
    }
  },

  // 计算核心障碍系数（CDC系数）
  calculateCDCCoefficient: function(functionScores, coreDisabilityType) {
    // 根据核心障碍类型和功能评分计算CDC系数
    let cdcBase = 1.0;

    // 根据核心障碍类型调整
    switch (coreDisabilityType) {
      case '运动障碍':
        cdcBase = 1.2;
        break;
      case '语言障碍':
        cdcBase = 1.1;
        break;
      case '认知障碍':
        cdcBase = 1.15;
        break;
      case '吞咽障碍':
        cdcBase = 1.25;
        break;
      case '复合障碍':
        cdcBase = 1.4;
        break;
      default:
        cdcBase = 1.0;
    }

    // 根据关键功能评分调整
    const keyFunctions = ['上肢运动', '下肢运动', '平衡功能', '步行能力'];
    let keyFunctionScore = 0;
    let keyFunctionCount = 0;

    for (const funcName of keyFunctions) {
      if (functionScores[funcName] !== undefined) {
        keyFunctionScore += functionScores[funcName];
        keyFunctionCount++;
      }
    }

    const avgKeyFunctionScore = keyFunctionCount > 0 ? keyFunctionScore / keyFunctionCount : 2;

    // 关键功能评分越低，CDC系数越高
    const scoreAdjustment = Math.max(0.8, Math.min(1.5, (3 - avgKeyFunctionScore) / 2 + 1));
    
    const cdcCoefficient = cdcBase * scoreAdjustment;
    return Math.max(0.8, Math.min(2.0, cdcCoefficient));
  },

  // 获取默认功能评分
  getDefaultFunctionScores: function() {
    return {
      '行走功能': 2,
      '转移能力': 2,
      '上肢近端功能': 2,
      '手部精细功能': 2,
      '吞咽安全': 2,
      '听懂能力': 2,
      '说话能力': 2,
      '认知功能': 2,
      '自理能力': 2,
      '二便控制': 2,
      '躯干控制': 2,
      '站立平衡': 2,
      '肢体感觉': 2,
      '面部功能': 2
    };
  },

  // 根据意识状态获取需要评估的项目
  getAssessmentItemsByConsciousness: function(consciousness) {
    const config = CONSCIOUSNESS_CONFIG[consciousness];
    return config ? config.assessmentItems : [];
  },

  // 根据意识状态获取权重配置
  getWeightsByConsciousness: function(consciousness) {
    const config = CONSCIOUSNESS_CONFIG[consciousness];
    return config ? config.weights : {};
  },
  
  // 跳转到意识状态选择页面
  goToConsciousnessSelection: function() {
    wx.navigateTo({
      url: '/pages/assessment/consciousness/index'
    });
  },

  // 跳转到功能评估页面
  goToFunctionAssessment: function() {
    const consciousness = this.data.consciousness || '清醒';
    
    wx.navigateTo({
      url: `/pages/assessment/function/index?consciousness=${consciousness}`
    });
  },

  // 重置表单
  resetForm: function() {
    wx.showModal({
      title: '确认重置',
      content: '确定要重置所有表单数据吗？将恢复到默认值。',
      success: (res) => {
        if (res.confirm) {
          // 重新设置默认值
          const app = getApp();
          const defaultData = this.getDefaultFormData(app);
          const today = this.formatDate(new Date());
          const onsetDate = this.calculateOnsetDate(today);
          
          this.setData({
            ...defaultData,
            assessmentDate: today,
            onsetDate: onsetDate,
            isQuadriplegiaLocked: false,
            currentStep: 1
          });
          
          // 清除缓存
          this.clearFormData();
          
          wx.showToast({
            title: '表单已重置为默认值',
            icon: 'success',
            duration: 1500
          });
        }
      }
    });
  },
  
  // 页面卸载时保存数据
  onUnload: function() {
    this.saveFormData();
    console.log('页面卸载，表单数据已保存');
  },

  // 页面隐藏时保存数据
  onHide: function() {
    this.saveFormData();
    console.log('页面隐藏，表单数据已保存');
  }
});