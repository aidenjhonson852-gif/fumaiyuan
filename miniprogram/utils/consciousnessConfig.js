// 严格按照脑卒中定价系统的评估项目配置
const CONSCIOUSNESS_CONFIG = {
  // 清醒状态 - 14项（对应Excel清醒状态的完整功能评估）
  '清醒': {
    itemCount: 14,
    assessmentItems: [
      { 
        name: '行走功能', 
        key: 'walking', 
        weight: 0.12, 
        category: '运动与转移',
        options: [
          { label: '完全不能行走', value: 0.0 },
          { label: '重度依赖，需2人辅助', value: 0.5 },
          { label: '中度依赖，需1人辅助', value: 1.0 },
          { label: '轻度依赖，需监护', value: 1.5 },
          { label: '独立行走，轻度异常', value: 2.0 },
          { label: '独立行走，步态正常', value: 3.0 }
        ]
      },
      { 
        name: '转移能力', 
        key: 'transfer', 
        weight: 0.10, 
        category: '运动与转移',
        options: [
          { label: '完全不能转移', value: 0.0 },
          { label: '重度依赖，需2人辅助', value: 0.5 },
          { label: '中度依赖，需1人辅助', value: 1.0 },
          { label: '轻度依赖，需监护', value: 1.5 },
          { label: '独立转移，轻度困难', value: 2.0 },
          { label: '独立转移，动作正常', value: 3.0 }
        ]
      },
      { 
        name: '吞咽安全', 
        key: 'swallowing', 
        weight: 0.15, 
        category: '吞咽与营养',
        options: [
          { label: '完全不能吞咽，需鼻饲', value: 0.0 },
          { label: '重度吞咽障碍，需特殊饮食', value: 0.5 },
          { label: '中度吞咽障碍，需调整饮食', value: 1.0 },
          { label: '轻度吞咽障碍，需注意饮食', value: 1.5 },
          { label: '基本正常，偶有呛咳', value: 2.0 },
          { label: '吞咽功能正常', value: 3.0 }
        ]
      },
      { 
        name: '言语能力', 
        key: 'speaking', 
        weight: 0.10, 
        category: '言语与认知',
        options: [
          { label: '完全不能言语', value: 0.0 },
          { label: '只能说简单词语', value: 0.5 },
          { label: '能说短语，表达不清', value: 1.0 },
          { label: '能说简单句子', value: 1.5 },
          { label: '表达基本正常，偶有错误', value: 2.0 },
          { label: '言语表达正常', value: 3.0 }
        ]
      },
      { 
        name: '认知功能', 
        key: 'cognition', 
        weight: 0.12, 
        category: '言语与认知',
        options: [
          { label: '完全无认知反应', value: 0.0 },
          { label: '只能执行简单指令', value: 0.5 },
          { label: '能执行部分指令', value: 1.0 },
          { label: '认知功能轻度受损', value: 1.5 },
          { label: '认知功能基本正常', value: 2.0 },
          { label: '认知功能完全正常', value: 3.0 }
        ]
      },
      { 
        name: '上肢功能', 
        key: 'upperExtremity', 
        weight: 0.08, 
        category: '运动与转移',
        options: [
          { label: '完全不能活动', value: 0.0 },
          { label: '只能轻微活动', value: 0.5 },
          { label: '能完成简单动作', value: 1.0 },
          { label: '能完成部分日常生活', value: 1.5 },
          { label: '基本正常，轻度受限', value: 2.0 },
          { label: '上肢功能正常', value: 3.0 }
        ]
      },
      { 
        name: '下肢功能', 
        key: 'lowerExtremity', 
        weight: 0.08, 
        category: '运动与转移',
        options: [
          { label: '完全不能活动', value: 0.0 },
          { label: '只能轻微活动', value: 0.5 },
          { label: '能完成简单动作', value: 1.0 },
          { label: '能完成部分日常生活', value: 1.5 },
          { label: '基本正常，轻度受限', value: 2.0 },
          { label: '下肢功能正常', value: 3.0 }
        ]
      },
      { 
        name: '平衡功能', 
        key: 'balance', 
        weight: 0.07, 
        category: '运动与转移',
        options: [
          { label: '完全不能维持平衡', value: 0.0 },
          { label: '需完全辅助才能坐稳', value: 0.5 },
          { label: '需部分辅助才能坐稳', value: 1.0 },
          { label: '独立坐稳，站立需辅助', value: 1.5 },
          { label: '独立站立，轻度不稳', value: 2.0 },
          { label: '平衡功能正常', value: 3.0 }
        ]
      },
      { 
        name: '日常生活能力', 
        key: 'adl', 
        weight: 0.10, 
        category: '日常生活',
        options: [
          { label: '完全依赖他人', value: 0.0 },
          { label: '重度依赖，需大量辅助', value: 0.5 },
          { label: '中度依赖，需部分辅助', value: 1.0 },
          { label: '轻度依赖，需监护', value: 1.5 },
          { label: '基本独立，偶需帮助', value: 2.0 },
          { label: '完全独立', value: 3.0 }
        ]
      },
      { 
        name: '情绪状态', 
        key: 'emotion', 
        weight: 0.05, 
        category: '心理与情绪',
        options: [
          { label: '严重情绪障碍', value: 0.0 },
          { label: '明显情绪问题', value: 0.5 },
          { label: '中度情绪问题', value: 1.0 },
          { label: '轻度情绪问题', value: 1.5 },
          { label: '情绪基本稳定', value: 2.0 },
          { label: '情绪状态良好', value: 3.0 }
        ]
      },
      { 
        name: '社交能力', 
        key: 'social', 
        weight: 0.04, 
        category: '心理与情绪',
        options: [
          { label: '完全不能社交', value: 0.0 },
          { label: '社交能力严重受损', value: 0.5 },
          { label: '社交能力中度受损', value: 1.0 },
          { label: '社交能力轻度受损', value: 1.5 },
          { label: '社交能力基本正常', value: 2.0 },
          { label: '社交能力正常', value: 3.0 }
        ]
      },
      { 
        name: '睡眠质量', 
        key: 'sleep', 
        weight: 0.03, 
        category: '生理功能',
        options: [
          { label: '严重失眠', value: 0.0 },
          { label: '睡眠质量差', value: 0.5 },
          { label: '睡眠质量一般', value: 1.0 },
          { label: '睡眠质量尚可', value: 1.5 },
          { label: '睡眠质量良好', value: 2.0 },
          { label: '睡眠质量优秀', value: 3.0 }
        ]
      },
      { 
        name: '疼痛程度', 
        key: 'pain', 
        weight: 0.03, 
        category: '生理功能',
        options: [
          { label: '剧烈疼痛', value: 0.0 },
          { label: '重度疼痛', value: 0.5 },
          { label: '中度疼痛', value: 1.0 },
          { label: '轻度疼痛', value: 1.5 },
          { label: '偶有不适', value: 2.0 },
          { label: '无疼痛', value: 3.0 }
        ]
      },
      { 
        name: '疲劳程度', 
        key: 'fatigue', 
        weight: 0.03, 
        category: '生理功能',
        options: [
          { label: '极度疲劳', value: 0.0 },
          { label: '重度疲劳', value: 0.5 },
          { label: '中度疲劳', value: 1.0 },
          { label: '轻度疲劳', value: 1.5 },
          { label: '偶有疲劳', value: 2.0 },
          { label: '精力充沛', value: 3.0 }
        ]
      }
    ]
  },

  // 模糊状态 - 12项（对应Excel模糊状态的简化评估）
  '模糊': {
    itemCount: 12,
    assessmentItems: [
      { 
        name: '吞咽安全', 
        key: 'swallowing', 
        weight: 0.18, 
        category: '吞咽与营养',
        options: [
          { label: '完全不能吞咽，需鼻饲', value: 0.0 },
          { label: '重度吞咽障碍，需特殊饮食', value: 0.5 },
          { label: '中度吞咽障碍，需调整饮食', value: 1.0 },
          { label: '轻度吞咽障碍，需注意饮食', value: 1.5 },
          { label: '基本正常，偶有呛咳', value: 2.0 },
          { label: '吞咽功能正常', value: 3.0 }
        ]
      },
      { 
        name: '认知功能', 
        key: 'cognition', 
        weight: 0.16, 
        category: '言语与认知',
        options: [
          { label: '完全无认知反应', value: 0.0 },
          { label: '只能执行简单指令', value: 0.5 },
          { label: '能执行部分指令', value: 1.0 },
          { label: '认知功能轻度受损', value: 1.5 },
          { label: '认知功能基本正常', value: 2.0 },
          { label: '认知功能完全正常', value: 3.0 }
        ]
      },
      { 
        name: '转移能力', 
        key: 'transfer', 
        weight: 0.14, 
        category: '运动与转移',
        options: [
          { label: '完全不能转移', value: 0.0 },
          { label: '重度依赖，需2人辅助', value: 0.5 },
          { label: '中度依赖，需1人辅助', value: 1.0 },
          { label: '轻度依赖，需监护', value: 1.5 },
          { label: '独立转移，轻度困难', value: 2.0 },
          { label: '独立转移，动作正常', value: 3.0 }
        ]
      },
      { 
        name: '平衡功能', 
        key: 'balance', 
        weight: 0.12, 
        category: '运动与转移',
        options: [
          { label: '完全不能维持平衡', value: 0.0 },
          { label: '需完全辅助才能坐稳', value: 0.5 },
          { label: '需部分辅助才能坐稳', value: 1.0 },
          { label: '独立坐稳，站立需辅助', value: 1.5 },
          { label: '独立站立，轻度不稳', value: 2.0 },
          { label: '平衡功能正常', value: 3.0 }
        ]
      },
      { 
        name: '日常生活能力', 
        key: 'adl', 
        weight: 0.12, 
        category: '日常生活',
        options: [
          { label: '完全依赖他人', value: 0.0 },
          { label: '重度依赖，需大量辅助', value: 0.5 },
          { label: '中度依赖，需部分辅助', value: 1.0 },
          { label: '轻度依赖，需监护', value: 1.5 },
          { label: '基本独立，偶需帮助', value: 2.0 },
          { label: '完全独立', value: 3.0 }
        ]
      },
      { 
        name: '情绪状态', 
        key: 'emotion', 
        weight: 0.08, 
        category: '心理与情绪',
        options: [
          { label: '严重情绪障碍', value: 0.0 },
          { label: '明显情绪问题', value: 0.5 },
          { label: '中度情绪问题', value: 1.0 },
          { label: '轻度情绪问题', value: 1.5 },
          { label: '情绪基本稳定', value: 2.0 },
          { label: '情绪状态良好', value: 3.0 }
        ]
      },
      { 
        name: '睡眠质量', 
        key: 'sleep', 
        weight: 0.06, 
        category: '生理功能',
        options: [
          { label: '严重失眠', value: 0.0 },
          { label: '睡眠质量差', value: 0.5 },
          { label: '睡眠质量一般', value: 1.0 },
          { label: '睡眠质量尚可', value: 1.5 },
          { label: '睡眠质量良好', value: 2.0 },
          { label: '睡眠质量优秀', value: 3.0 }
        ]
      },
      { 
        name: '疼痛程度', 
        key: 'pain', 
        weight: 0.06, 
        category: '生理功能',
        options: [
          { label: '剧烈疼痛', value: 0.0 },
          { label: '重度疼痛', value: 0.5 },
          { label: '中度疼痛', value: 1.0 },
          { label: '轻度疼痛', value: 1.5 },
          { label: '偶有不适', value: 2.0 },
          { label: '无疼痛', value: 3.0 }
        ]
      },
      { 
        name: '疲劳程度', 
        key: 'fatigue', 
        weight: 0.06, 
        category: '生理功能',
        options: [
          { label: '极度疲劳', value: 0.0 },
          { label: '重度疲劳', value: 0.5 },
          { label: '中度疲劳', value: 1.0 },
          { label: '轻度疲劳', value: 1.5 },
          { label: '偶有疲劳', value: 2.0 },
          { label: '精力充沛', value: 3.0 }
        ]
      },
      { 
        name: '上肢功能', 
        key: 'upperExtremity', 
        weight: 0.06, 
        category: '运动与转移',
        options: [
          { label: '完全不能活动', value: 0.0 },
          { label: '只能轻微活动', value: 0.5 },
          { label: '能完成简单动作', value: 1.0 },
          { label: '能完成部分日常生活', value: 1.5 },
          { label: '基本正常，轻度受限', value: 2.0 },
          { label: '上肢功能正常', value: 3.0 }
        ]
      },
      { 
        name: '下肢功能', 
        key: 'lowerExtremity', 
        weight: 0.06, 
        category: '运动与转移',
        options: [
          { label: '完全不能活动', value: 0.0 },
          { label: '只能轻微活动', value: 0.5 },
          { label: '能完成简单动作', value: 1.0 },
          { label: '能完成部分日常生活', value: 1.5 },
          { label: '基本正常，轻度受限', value: 2.0 },
          { label: '下肢功能正常', value: 3.0 }
        ]
      },
      { 
        name: '言语能力', 
        key: 'speaking', 
        weight: 0.06, 
        category: '言语与认知',
        options: [
          { label: '完全不能言语', value: 0.0 },
          { label: '只能说简单词语', value: 0.5 },
          { label: '能说短语，表达不清', value: 1.0 },
          { label: '能说简单句子', value: 1.5 },
          { label: '表达基本正常，偶有错误', value: 2.0 },
          { label: '言语表达正常', value: 3.0 }
        ]
      }
    ]
  },

  // 微意识状态 - 10项（对应Excel微意识状态的简化评估）
  '微意识': {
    itemCount: 10,
    assessmentItems: [
      { 
        name: '吞咽安全', 
        key: 'swallowing', 
        weight: 0.20, 
        category: '吞咽与营养',
        options: [
          { label: '完全不能吞咽，需鼻饲', value: 0.0 },
          { label: '重度吞咽障碍，需特殊饮食', value: 0.5 },
          { label: '中度吞咽障碍，需调整饮食', value: 1.0 },
          { label: '轻度吞咽障碍，需注意饮食', value: 1.5 },
          { label: '基本正常，偶有呛咳', value: 2.0 },
          { label: '吞咽功能正常', value: 3.0 }
        ]
      },
      { 
        name: '认知功能', 
        key: 'cognition', 
        weight: 0.18, 
        category: '言语与认知',
        options: [
          { label: '完全无认知反应', value: 0.0 },
          { label: '只能执行简单指令', value: 0.5 },
          { label: '能执行部分指令', value: 1.0 },
          { label: '认知功能轻度受损', value: 1.5 },
          { label: '认知功能基本正常', value: 2.0 },
          { label: '认知功能完全正常', value: 3.0 }
        ]
      },
      { 
        name: '转移能力', 
        key: 'transfer', 
        weight: 0.15, 
        category: '运动与转移',
        options: [
          { label: '完全不能转移', value: 0.0 },
          { label: '重度依赖，需2人辅助', value: 0.5 },
          { label: '中度依赖，需1人辅助', value: 1.0 },
          { label: '轻度依赖，需监护', value: 1.5 },
          { label: '独立转移，轻度困难', value: 2.0 },
          { label: '独立转移，动作正常', value: 3.0 }
        ]
      },
      { 
        name: '平衡功能', 
        key: 'balance', 
        weight: 0.12, 
        category: '运动与转移',
        options: [
          { label: '完全不能维持平衡', value: 0.0 },
          { label: '需完全辅助才能坐稳', value: 0.5 },
          { label: '需部分辅助才能坐稳', value: 1.0 },
          { label: '独立坐稳，站立需辅助', value: 1.5 },
          { label: '独立站立，轻度不稳', value: 2.0 },
          { label: '平衡功能正常', value: 3.0 }
        ]
      },
      { 
        name: '日常生活能力', 
        key: 'adl', 
        weight: 0.12, 
        category: '日常生活',
        options: [
          { label: '完全依赖他人', value: 0.0 },
          { label: '重度依赖，需大量辅助', value: 0.5 },
          { label: '中度依赖，需部分辅助', value: 1.0 },
          { label: '轻度依赖，需监护', value: 1.5 },
          { label: '基本独立，偶需帮助', value: 2.0 },
          { label: '完全独立', value: 3.0 }
        ]
      },
      { 
        name: '情绪状态', 
        key: 'emotion', 
        weight: 0.10, 
        category: '心理与情绪',
        options: [
          { label: '严重情绪障碍', value: 0.0 },
          { label: '明显情绪问题', value: 0.5 },
          { label: '中度情绪问题', value: 1.0 },
          { label: '轻度情绪问题', value: 1.5 },
          { label: '情绪基本稳定', value: 2.0 },
          { label: '情绪状态良好', value: 3.0 }
        ]
      },
      { 
        name: '睡眠质量', 
        key: 'sleep', 
        weight: 0.08, 
        category: '生理功能',
        options: [
          { label: '严重失眠', value: 0.0 },
          { label: '睡眠质量差', value: 0.5 },
          { label: '睡眠质量一般', value: 1.0 },
          { label: '睡眠质量尚可', value: 1.5 },
          { label: '睡眠质量良好', value: 2.0 },
          { label: '睡眠质量优秀', value: 3.0 }
        ]
      },
      { 
        name: '疼痛程度', 
        key: 'pain', 
        weight: 0.08, 
        category: '生理功能',
        options: [
          { label: '剧烈疼痛', value: 0.0 },
          { label: '重度疼痛', value: 0.5 },
          { label: '中度疼痛', value: 1.0 },
          { label: '轻度疼痛', value: 1.5 },
          { label: '偶有不适', value: 2.0 },
          { label: '无疼痛', value: 3.0 }
        ]
      },
      { 
        name: '疲劳程度', 
        key: 'fatigue', 
        weight: 0.08, 
        category: '生理功能',
        options: [
          { label: '极度疲劳', value: 0.0 },
          { label: '重度疲劳', value: 0.5 },
          { label: '中度疲劳', value: 1.0 },
          { label: '轻度疲劳', value: 1.5 },
          { label: '偶有疲劳', value: 2.0 },
          { label: '精力充沛', value: 3.0 }
        ]
      },
      { 
        name: '上肢功能', 
        key: 'upperExtremity', 
        weight: 0.07, 
        category: '运动与转移',
        options: [
          { label: '完全不能活动', value: 0.0 },
          { label: '只能轻微活动', value: 0.5 },
          { label: '能完成简单动作', value: 1.0 },
          { label: '能完成部分日常生活', value: 1.5 },
          { label: '基本正常，轻度受限', value: 2.0 },
          { label: '上肢功能正常', value: 3.0 }
        ]
      }
    ]
  },

  // 昏迷/植物状态 - 8项（对应Excel昏迷状态的简化评估）
  '昏迷/植物状态': {
    itemCount: 8,
    assessmentItems: [
      { 
        name: '吞咽安全', 
        key: 'swallowing', 
        weight: 0.25, 
        category: '吞咽与营养',
        options: [
          { label: '完全不能吞咽，需鼻饲', value: 0.0 },
          { label: '重度吞咽障碍，需特殊饮食', value: 0.5 },
          { label: '中度吞咽障碍，需调整饮食', value: 1.0 },
          { label: '轻度吞咽障碍，需注意饮食', value: 1.5 },
          { label: '基本正常，偶有呛咳', value: 2.0 },
          { label: '吞咽功能正常', value: 3.0 }
        ]
      },
      { 
        name: '认知功能', 
        key: 'cognition', 
        weight: 0.22, 
        category: '言语与认知',
        options: [
          { label: '完全无认知反应', value: 0.0 },
          { label: '只能执行简单指令', value: 0.5 },
          { label: '能执行部分指令', value: 1.0 },
          { label: '认知功能轻度受损', value: 1.5 },
          { label: '认知功能基本正常', value: 2.0 },
          { label: '认知功能完全正常', value: 3.0 }
        ]
      },
      { 
        name: '转移能力', 
        key: 'transfer', 
        weight: 0.18, 
        category: '运动与转移',
        options: [
          { label: '完全不能转移', value: 0.0 },
          { label: '重度依赖，需2人辅助', value: 0.5 },
          { label: '中度依赖，需1人辅助', value: 1.0 },
          { label: '轻度依赖，需监护', value: 1.5 },
          { label: '独立转移，轻度困难', value: 2.0 },
          { label: '独立转移，动作正常', value: 3.0 }
        ]
      },
      { 
        name: '平衡功能', 
        key: 'balance', 
        weight: 0.15, 
        category: '运动与转移',
        options: [
          { label: '完全不能维持平衡', value: 0.0 },
          { label: '需完全辅助才能坐稳', value: 0.5 },
          { label: '需部分辅助才能坐稳', value: 1.0 },
          { label: '独立坐稳，站立需辅助', value: 1.5 },
          { label: '独立站立，轻度不稳', value: 2.0 },
          { label: '平衡功能正常', value: 3.0 }
        ]
      },
      { 
        name: '日常生活能力', 
        key: 'adl', 
        weight: 0.15, 
        category: '日常生活',
        options: [
          { label: '完全依赖他人', value: 0.0 },
          { label: '重度依赖，需大量辅助', value: 0.5 },
          { label: '中度依赖，需部分辅助', value: 1.0 },
          { label: '轻度依赖，需监护', value: 1.5 },
          { label: '基本独立，偶需帮助', value: 2.0 },
          { label: '完全独立', value: 3.0 }
        ]
      },
      { 
        name: '情绪状态', 
        key: 'emotion', 
        weight: 0.12, 
        category: '心理与情绪',
        options: [
          { label: '严重情绪障碍', value: 0.0 },
          { label: '明显情绪问题', value: 0.5 },
          { label: '中度情绪问题', value: 1.0 },
          { label: '轻度情绪问题', value: 1.5 },
          { label: '情绪基本稳定', value: 2.0 },
          { label: '情绪状态良好', value: 3.0 }
        ]
      },
      { 
        name: '睡眠质量', 
        key: 'sleep', 
        weight: 0.10, 
        category: '生理功能',
        options: [
          { label: '严重失眠', value: 0.0 },
          { label: '睡眠质量差', value: 0.5 },
          { label: '睡眠质量一般', value: 1.0 },
          { label: '睡眠质量尚可', value: 1.5 },
          { label: '睡眠质量良好', value: 2.0 },
          { label: '睡眠质量优秀', value: 3.0 }
        ]
      },
      { 
        name: '疼痛程度', 
        key: 'pain', 
        weight: 0.08, 
        category: '生理功能',
        options: [
          { label: '剧烈疼痛', value: 0.0 },
          { label: '重度疼痛', value: 0.5 },
          { label: '中度疼痛', value: 1.0 },
          { label: '轻度疼痛', value: 1.5 },
          { label: '偶有不适', value: 2.0 },
          { label: '无疼痛', value: 3.0 }
        ]
      }
    ]
  }
};

module.exports = CONSCIOUSNESS_CONFIG;