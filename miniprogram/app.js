App({
  globalData: {
    // 新增：全局默认值配置（统一维护，便于修改）
    defaultFormValues: {
      // 患者信息默认值
      patientInfo: {
        patientName: "测试患者", // 默认测试患者
        gender: "男", // 默认男
        birthDate: "1970-01-01", // 固定默认出生日期
        strokeType: "缺血型", // 默认缺血型
        paralysisSide: "左侧偏瘫（左上下肢瘫痪）", // 默认左侧偏瘫
        paralysisRange: "左侧偏瘫（左上下肢瘫痪）", // 默认左侧偏瘫
        consciousnessType: "清醒", // 默认清醒
        onsetDate: "", // 动态计算（评估日期前6个月）
        assessmentDate: new Date().toISOString().split('T')[0], // 当天
        age: 0,
        diseaseAge: 0
      },
      // 神经损伤评估默认值
      neuralAssessment: {
        strokeTypeAndLocation: "基底节 / 放射冠区梗死，导致轻度偏瘫", // 基底节第二项
        lesionRange: "多发腔隙性梗死", // 病灶类型
        acuteComplication: "无并发症", // 急性期无并发症
        recurrence: "复发 2 次，新发病灶非关键区" // 复发累计2次
      },
      // 身体基础评估默认值
      physicalAssessment: {
        diseaseControl: "无基础病，或控制极佳",
        nutrition: "营养良好，经口进食正常",
        emotion: "积极主动，康复意愿极强",
        vitalSigns: "生命体征稳定（血压 / 心率 / 呼吸正常）"
      },
      // 功能评估默认值
      functionalAssessment: {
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
        selfCare: "大部分自理，但需较长时间或部分辅助"
      },
      // 病龄与年龄支持默认值
      ageSupport: {
        familySupport: "支持意愿强"
      }
    },
    
    // 原有全局数据保持不变
    patientInfo: {},
    neuralAssessment: null,
    physicalAssessment: null,
    functionalAssessment: null,
    consciousness: "清醒",
    pricingResult: null,
    cloudAvailable: false
  },

  onLaunch: function() {
    console.log('App启动，检查启动页面...');
    
    // 获取启动信息
    const launchInfo = wx.getLaunchOptionsSync();
    console.log('启动路径:', launchInfo.path);
    
    // 如果是错误的启动页面，立即重定向
    if (launchInfo.path.includes('node test-v20251223-pricing')) {
      console.log('检测到错误启动页面，立即重定向到首页');
      setTimeout(() => {
        wx.redirectTo({
          url: '/pages/index/index'
        });
      }, 100);
      return; // 停止后续初始化
    }

    console.log('App初始化，设置全局数据');

    // 初始化默认值（发病日期动态计算）
    this.initDefaultValues();
    
    // 初始化全局错误处理
    this.initGlobalErrorHandling();
    
    // 初始化云开发环境
    this.initCloudEnvironment();
    
    // 验证配置文件路径（暂时关闭）
    // this.validateConfigPaths();
    
    // 初始化全局数据
    this.initGlobalData();
  },
  
  // 初始化全局错误处理
  initGlobalErrorHandling: function() {
    // 全局错误处理
    wx.onError((error) => {
      console.error('小程序运行时错误:', error);
      // 发送错误日志到服务器（可选）
      this.reportError(error);
    });

    // 页面找不到处理
    wx.onPageNotFound((res) => {
      console.error('页面不存在:', res);
      wx.redirectTo({
        url: '/pages/index/index'
      });
    });
    
    // 未处理的Promise拒绝
    wx.onUnhandledRejection((res) => {
      console.error('未处理的Promise拒绝:', res);
      this.reportError(new Error(`Promise拒绝: ${res.reason}`));
    });
  },
  
  // 初始化云开发环境
  initCloudEnvironment: function() {
    console.log('=== 初始化云开发环境 ===');
    
    // 检查是否支持云开发
    if (!wx.cloud) {
      console.error('请使用微信开发者工具基础库 2.2.3 或以上版本');
      wx.showToast({
        title: '请更新微信开发者工具',
        icon: 'none',
        duration: 3000
      });
      return;
    }
    
    // 使用正确的环境ID
    const envId = 'cloudbase-8gggqj1hf1652a05'; // 你的云开发环境ID
    
    console.log('使用环境ID:', envId);
    
    // 初始化云开发
    wx.cloud.init({
      env: envId,
      traceUser: true
    });
    
    console.log('云开发初始化完成');
    this.globalData.cloudAvailable = true;
    
    // 测试云环境
    this.testCloudEnvironment();
  },
  
  // 测试云环境
  testCloudEnvironment: function() {
    console.log('测试云环境...');
    
    // 直接测试可用的云函数，跳过不存在的login云函数
    this.testCalculatePricing();
  },

  // 测试定价云函数
  testCalculatePricing: function() {
    console.log('测试定价云函数...');
    
    // 固定测试calculatePricing云函数
    wx.cloud.callFunction({
      name: 'calculatePricing',
      data: { test: true },
      success: (res) => {
        console.log('✅ calculatePricing云函数测试成功:', res);
        this.globalData.cloudAvailable = true;
        this.globalData.pricingFunctionName = 'calculatePricing';
        
        wx.showToast({
          title: '云函数正常',
          icon: 'success',
          duration: 2000
        });
      },
      fail: (err) => {
        console.error('❌ calculatePricing云函数测试失败:', err);
        this.globalData.cloudAvailable = false;
        
        wx.showModal({
          title: '云函数未部署',
          content: '请在云开发控制台部署calculatePricing云函数',
          showCancel: false
        });
      }
    });
  },
  
  // 验证配置文件路径
  validateConfigPaths: function() {
    console.log('开始验证配置文件路径...');
    try {
      const validatePaths = require('./utils/path-validator.js');
      validatePaths();
    } catch (error) {
      console.error('路径验证脚本加载失败:', error);
    }
  },
  
  // 初始化默认值（动态计算发病日期）
  initDefaultValues: function() {
    console.log('初始化全局默认值...');
    const { defaultFormValues } = this.globalData;
    
    // 计算发病日期（评估日期前6个月）
    const assessmentDate = new Date(defaultFormValues.patientInfo.assessmentDate);
    assessmentDate.setMonth(assessmentDate.getMonth() - 6);
    defaultFormValues.patientInfo.onsetDate = assessmentDate.toISOString().split('T')[0];
    
    console.log('✅ 默认值初始化完成:', {
      assessmentDate: defaultFormValues.patientInfo.assessmentDate,
      onsetDate: defaultFormValues.patientInfo.onsetDate
    });
  },

  // 获取默认值方法（供所有页面调用）
  getDefaultValue: function(key) {
    return this.globalData.defaultFormValues[key] || {};
  },

  // 初始化全局数据
  initGlobalData: function() {
    // 确保全局对象存在
    if (!global.__global) {
      global.__global = {
        userInfo: null,
        systemInfo: null,
        config: {},
        cache: {}
      };
    }
    
    // 获取系统信息（使用新API）
    if (wx.getDeviceInfo) {
      wx.getDeviceInfo({
        success: (res) => {
          global.__global.systemInfo = res;
        },
        fail: (error) => {
          console.warn('获取设备信息失败:', error);
        }
      });
    } else if (wx.getWindowInfo) {
      wx.getWindowInfo({
        success: (res) => {
          global.__global.systemInfo = res;
        },
        fail: (error) => {
          console.warn('获取窗口信息失败:', error);
        }
      });
    } else {
      // 如果新API不可用，使用兼容方案
      try {
        const res = wx.getSystemInfoSync();
        global.__global.systemInfo = res;
      } catch (error) {
        console.warn('获取系统信息失败:', error);
      }
    }
    
    // 加载配置文件（暂时注释，先解决首页问题）
    // this.loadConfigFiles();
  },
  
  // 加载配置文件
  loadConfigFiles: function() {
    // 尝试加载意识状态配置
    const tryRequire = (path) => {
      try {
        return require(path);
      } catch (e) {
        console.warn(`无法加载配置 ${path}:`, e.message);
        return null;
      }
    };

    // 尝试加载配置（使用正确的路径）
    const consciousnessConfig = 
      tryRequire('/config/consciousnessConfig') ||
      tryRequire('./config/consciousnessConfig') ||
      tryRequire('../config/consciousnessConfig') ||
      // 如果都失败，使用默认配置
      {
        consciousnessLevels: [
          { value: 1, label: '清醒', description: '完全清醒，定向力正常' },
          { value: 2, label: '嗜睡', description: '能被唤醒，但很快又入睡' },
          { value: 3, label: '昏睡', description: '强烈刺激可唤醒，反应迟钝' },
          { value: 4, label: '浅昏迷', description: '对疼痛刺激有反应' },
          { value: 5, label: '深昏迷', description: '对任何刺激无反应' }
        ],
        gcsStandards: {
          eyeResponse: [
            { score: 4, description: '自动睁眼' },
            { score: 3, description: '呼唤睁眼' },
            { score: 2, description: '疼痛刺激睁眼' },
            { score: 1, description: '无睁眼' }
          ],
          verbalResponse: [
            { score: 5, description: '定向力正常' },
            { score: 4, description: '答非所问' },
            { score: 3, description: '言语错乱' },
            { score: 2, description: '只能发音' },
            { score: 1, description: '无语言反应' }
          ],
          motorResponse: [
            { score: 6, description: '遵嘱动作' },
            { score: 5, description: '疼痛定位' },
            { score: 4, description: '疼痛躲避' },
            { score: 3, description: '疼痛屈曲' },
            { score: 2, description: '疼痛伸展' },
            { score: 1, description: '无运动反应' }
          ]
        }
      };

    // 设置为全局变量
    global.consciousnessConfig = consciousnessConfig;
    this.globalData.consciousnessConfig = consciousnessConfig;
    console.log('意识状态配置加载完成');
  },
  
  // 错误报告
  reportError: function(error) {
    // 这里可以实现错误上报逻辑
    console.log('错误已记录:', {
      message: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString()
    });
  }
})