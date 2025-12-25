// pages/assessment/status-description/index.js
Page({
  data: {
    statusType: '',
    statusInfo: {}
  },

  onLoad(options) {
    console.log('意识状态说明页面加载', options);
    
    const statusType = options.statusType || '';
    const statusInfo = this.getStatusInfo(statusType);
    
    this.setData({
      statusType: statusType,
      statusInfo: statusInfo
    });
  },

  // 获取状态信息
  getStatusInfo(statusType) {
    const statusMap = {
      '昏迷/植物状态': {
        title: '昏迷/植物状态',
        description: '患者处于无意识状态，无法进行自主活动，需要完全依赖他人照料',
        assessmentCount: '6项评估',
        features: [
          '生命体征监测',
          '基础反射检查',
          '疼痛反应评估',
          '基本生理功能维持',
          '环境刺激反应',
          '意识水平判断'
        ],
        treatment: '主要关注生命支持、预防并发症和促醒治疗'
      },
      '模糊': {
        title: '模糊状态',
        description: '患者意识模糊，能对简单指令做出反应，但认知功能严重受损',
        assessmentCount: '10项评估',
        features: [
          '简单指令执行',
          '定向力检查',
          '记忆功能评估',
          '注意力测试',
          '执行功能评估',
          '语言功能检查',
          '情绪状态评估',
          '行为观察',
          '日常生活能力',
          '社交互动能力'
        ],
        treatment: '重点进行认知康复训练和日常生活能力重建'
      },
      '微意识': {
        title: '微意识状态',
        description: '患者存在微弱的意识活动，能对特定刺激做出有意义的反应',
        assessmentCount: '8项评估',
        features: [
          '视觉追踪能力',
          '声音定位反应',
          '疼痛定位反应',
          '情感反应评估',
          '自主运动观察',
          '沟通尝试评估',
          '环境适应能力',
          '康复训练配合度'
        ],
        treatment: '加强感觉刺激训练，促进意识恢复和功能重建'
      },
      '清醒': {
        title: '清醒状态',
        description: '患者意识清醒，能进行有效的沟通和自主活动',
        assessmentCount: '14项评估',
        features: [
          '高级认知功能',
          '语言表达能力',
          '阅读理解能力',
          '计算能力',
          '问题解决能力',
          '情绪调节能力',
          '社交技能',
          '职业能力评估',
          '运动功能',
          '平衡协调能力',
          '日常生活独立能力',
          '社区参与能力',
          '生活质量评估',
          '康复目标设定'
        ],
        treatment: '全面康复训练，重点提升生活质量和回归社会能力'
      }
    };

    return statusMap[statusType] || {
      title: '意识状态说明',
      description: '请选择具体的意识状态类型查看详细信息',
      assessmentCount: '',
      features: [],
      treatment: ''
    };
  },

  // 返回首页
  goBack() {
    wx.navigateBack();
  },

  // 快速导航到具体状态
  navigateToStatus(e) {
    const statusType = e.currentTarget.dataset.type;
    const statusInfo = this.getStatusInfo(statusType);
    
    this.setData({
      statusType: statusType,
      statusInfo: statusInfo
    });
  },

  // 分享功能
  onShareAppMessage() {
    return {
      title: '卒中康复意识状态说明',
      path: '/pages/assessment/status-description/index'
    };
  }
});