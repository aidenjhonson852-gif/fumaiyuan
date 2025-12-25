Page({
  data: {
    // 评估核心数据
    assessmentId: '',
    mrsLevel: '',
    basePrice: 0,
    totalPrice: 0,
    fdcCoefficient: 0,
    tdcCoefficient: 0,
    cdcCoefficient: 0,
    breakdown: {}, // 系数分解
    assessmentData: {}, // 原始评估数据

    // 动态生成内容
    rehabilitationAdvice: '', // 康复建议
    technicianNotes: '' // 技师注意事项
  },

  onLoad(options) {
    const { id } = options;
    if (!id) {
      wx.showToast({ title: '评估ID缺失', icon: 'error' });
      wx.navigateBack();
      return;
    }
    this.setData({ assessmentId: id });
    this.initCloud();
    this.getAssessmentResult(id);
  },

  // 初始化云开发（替换为你的环境ID）
  initCloud() {
    if (wx.cloud) {
      wx.cloud.init({
        env: '你的云环境ID', // 必须替换！在云开发控制台获取
        traceUser: true
      });
    } else {
      wx.showToast({ title: '微信基础库版本过低', icon: 'error' });
    }
  },

  // 从数据库获取评估结果
  async getAssessmentResult(assessmentId) {
    wx.showLoading({ title: '加载结果中...' });
    try {
      const db = wx.cloud.database();
      const res = await db.collection('assessments').doc(assessmentId).get();
      const { calculation, assessmentData } = res.data;

      // 生成康复建议和技师注意事项
      const rehabAdvice = this.generateRehabilitationAdvice(assessmentData);
      const techNotes = this.generateTechnicianNotes(assessmentData, calculation);
      
      // 生成功能评估结果详情
      const functionResults = this.generateFunctionAssessmentResults(assessmentData);

      // 更新页面数据
      this.setData({
        mrsLevel: calculation.mrsLevel,
        basePrice: calculation.basePrice,
        totalPrice: calculation.totalPrice,
        fdcCoefficient: calculation.fdcCoefficient,
        tdcCoefficient: calculation.tdcCoefficient,
        cdcCoefficient: calculation.cdcCoefficient,
        breakdown: {
          neurologicalCoefficient: calculation.neurologicalCoefficient,
          bodyBaseCoefficient: calculation.bodyBaseCoefficient,
          functionStateCoefficient: calculation.functionStateCoefficient,
          diseaseAgeCoefficient: calculation.diseaseAgeCoefficient,
          ageSupportCoefficient: calculation.ageSupportCoefficient
        },
        assessmentData,
        functionAssessmentResults: functionResults,
        rehabilitationAdvice: '•' + rehabAdvice,
        technicianNotes: '•' + techNotes
      });
    } catch (err) {
      wx.showToast({ title: '获取结果失败', icon: 'error' });
      console.error('获取评估结果失败:', err);
    } finally {
      wx.hideLoading();
    }
  }

  // 生成功能评估结果详情
  generateFunctionAssessmentResults(assessmentData) {
    const { functionScores = {} } = assessmentData;
    const results = [];
    
    // 定义功能项与中文描述的映射
    const functionMapping = {
      '行走功能': { levels: ['完全不能行走', '严重行走困难', '中度行走困难', '轻度行走困难', '基本正常行走'] },
      '转移能力': { levels: ['完全依赖他人', '需要大量帮助', '需要部分帮助', '需要少量帮助', '独立完成'] },
      '上肢近端功能': { levels: ['完全不能活动', '严重活动受限', '中度活动受限', '轻度活动受限', '活动正常'] },
      '手部精细功能': { levels: ['完全不能操作', '严重操作困难', '中度操作困难', '轻度操作困难', '操作灵活'] },
      '吞咽安全': { levels: ['完全不能吞咽', '严重吞咽困难', '中度吞咽困难', '轻度吞咽困难', '吞咽正常'] },
      '听懂能力': { levels: ['完全不能理解', '严重理解困难', '中度理解困难', '轻度理解困难', '理解正常'] },
      '说话能力': { levels: ['完全不能说话', '严重表达困难', '中度表达困难', '轻度表达困难', '表达正常'] },
      '认知功能': { levels: ['完全认知障碍', '严重认知障碍', '中度认知障碍', '轻度认知障碍', '认知正常'] },
      '自理能力': { levels: ['完全依赖他人', '需要大量帮助', '需要部分帮助', '需要少量帮助', '独立自理'] },
      '二便控制': { levels: ['完全不能控制', '严重控制困难', '中度控制困难', '轻度控制困难', '控制正常'] },
      '躯干控制': { levels: ['完全不能控制', '严重控制困难', '中度控制困难', '轻度控制困难', '控制良好'] },
      '站立平衡': { levels: ['完全不能站立', '严重平衡困难', '中度平衡困难', '轻度平衡困难', '平衡良好'] },
      '肢体感觉': { levels: ['完全感觉丧失', '严重感觉障碍', '中度感觉障碍', '轻度感觉障碍', '感觉正常'] },
      '面部功能': { levels: ['完全面瘫', '严重面肌障碍', '中度面肌障碍', '轻度面肌障碍', '面部功能正常'] }
    };

    // 遍历所有功能评分项
    Object.keys(functionScores).forEach(funcName => {
      const score = functionScores[funcName];
      const mapping = functionMapping[funcName];
      
      if (mapping && score !== undefined) {
        const levelIndex = Math.min(Math.max(Math.floor(score), 0), mapping.levels.length - 1);
        const level = mapping.levels[levelIndex];
        
        results.push({
          name: funcName,
          score: score,
          level: level
        });
      }
    });

    return results;
  },

  // 生成康复重点建议（根据评估数据动态生成）
  generateRehabilitationAdvice(assessmentData) {
    const { paralysisType, cognitiveFunction, swallowingSafety, walkingAbility, continence } = assessmentData;
    let advice = '';

    // 按瘫痪侧别生成核心建议
    if (paralysisType.includes('左侧偏瘫')) {
      advice += '重点训练右侧空间注意力，改善单侧忽略症状；•强化左侧肢体运动功能，从被动活动逐步过渡到主动抗阻训练；•';
    } else if (paralysisType.includes('右侧偏瘫')) {
      advice += '优先开展言语功能训练（发音、理解），改善可能存在的失语症；•加强面肌训练（鼓腮、微笑），缓解面瘫症状；•强化右侧肢体运动控制；•';
    } else if (paralysisType.includes('双侧偏瘫')) {
      advice += '侧重双侧肢体协调训练，提升坐姿/站姿平衡能力；•针对性改善双侧肢体力量，避免肌肉萎缩；•';
    } else if (paralysisType.includes('四肢瘫')) {
      advice += '全辅助体位管理，预防压疮和肺部感染；•开展被动关节活动，维持关节活动度；•逐步训练躯干控制能力；•';
    } else if (paralysisType.includes('无明确肢体瘫痪')) {
      advice += '聚焦感觉/语言/认知障碍针对性训练；•提升日常生活自理能力和社交沟通能力；•';
    }

    // 按功能障碍补充建议
    if (cognitiveFunction.includes('中度') || cognitiveFunction.includes('重度')) {
      advice += '加入基础认知训练（注意力、记忆力），从简单指令执行开始；•';
    }
    if (swallowingSafety.includes('呛咳') || swallowingSafety.includes('鼻饲')) {
      advice += '调整饮食质地（糊状/软食），开展吞咽功能训练（空吞咽、冰刺激）；•避免进食时仰头，防止呛咳误吸；•';
    }
    if (walkingAbility.includes('轮椅') || walkingAbility.includes('卧床')) {
      advice += '先训练坐姿平衡和转移能力，再逐步过渡到站立训练；•必要时借助助行器辅助行走；•';
    }
    if (continence.includes('完全不能控制')) {
      advice += '建立规律排便训练，配合盆底肌训练改善二便控制能力；•';
    }

    // 通用建议
    advice += '定期监测基础病控制情况，避免康复期间病情波动；•根据家庭支持情况，指导家属配合居家康复训练。';
    return advice;
  },

  // 生成技师团队注意事项
  generateTechnicianNotes(assessmentData, calculation) {
    const { paralysisType, vitalSigns, familySupport, swallowingSafety, walkingAbility } = assessmentData;
    let notes = '';

    // 设备需求建议
    if (paralysisType.includes('左侧偏瘫') || paralysisType.includes('右侧偏瘫')) {
      notes += '准备单侧忽略评估工具（线段划消测试）、肢体康复训练器械（握力器、平衡杠）；•';
    } else if (paralysisType.includes('四肢瘫')) {
      notes += '准备转移滑板、轮椅、被动关节活动器械，必要时配备生命体征监测设备；•';
    } else if (swallowingSafety.includes('鼻饲')) {
      notes += '准备鼻饲护理工具和吞咽训练辅助器具（压舌板、冰棒）；•';
    }

    // 安全警示
    if (vitalSigns.includes('波动')) {
      notes += '训练中实时监测血压、心率，避免高强度训练；•';
    }
    if (walkingAbility.includes('依赖') || walkingAbility.includes('轮椅')) {
      notes += '注意防跌倒，训练区域需清除障碍物，必要时使用保护带；•';
    }
    if (swallowingSafety.includes('呛咳')) {
      notes += '训练时备好吸痰设备，预防呛咳误吸风险；•';
    }

    // 家庭配合要点
    if (familySupport.includes('较弱') || familySupport.includes('一般')) {
      notes += '详细讲解家庭护理要点（体位摆放、皮肤护理），发放居家训练指导手册；•定期电话随访，督促康复训练；•';
    } else {
      notes += '指导家属参与辅助训练，提升患者康复积极性；•分享康复进展，增强家庭支持信心；•';
    }

    // 难度提示
    if (calculation.cdcCoefficient >= 1.3) {
      notes += '康复难度较高，建议增加训练频次，调整训练强度逐步提升。';
    } else {
      notes += '康复潜力良好，按计划推进训练，定期评估调整方案。';
    }
    return notes;
  },

  // 创建康复订单（后续开发占位）
  createOrder() {
    wx.showModal({
      title: '订单创建',
      content: '康复订单功能已准备就绪，点击确认将生成正式订单',
      confirmText: '确认创建',
      success: () => {
        wx.showToast({ title: '订单创建成功' });
        // 后续可添加支付接口对接逻辑
      }
    });
  },

  // 分享评估报告
  shareReport() {
    wx.showToast({ title: '报告分享功能已启动', icon: 'none' });
    // 后续可添加微信分享接口逻辑
  }
});