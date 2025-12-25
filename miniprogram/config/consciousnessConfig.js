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
          { label: '独立完成转移', value: 2.0 },
          { label: '完全独立安全完成', value: 3.0 }
        ]
      },
      { 
        name: '上肢近端功能', 
        key: 'upperLimb', 
        weight: 0.07, 
        category: '运动与转移',
        options: [
          { label: '完全不能活动', value: 0.0 },
          { label: '轻微活动，无功能', value: 0.5 },
          { label: '重度受限，需帮助', value: 1.0 },
          { label: '中度受限，可部分自理', value: 1.5 },
          { label: '轻度受限，可大部分自理', value: 2.0 },
          { label: '正常，完全自理', value: 3.0 }
        ]
      },
      { 
        name: '手部精细功能', 
        key: 'handFunction', 
        weight: 0.08, 
        category: '运动与转移',
        options: [
          { label: '完全无功能', value: 0.0 },
          { label: '轻微活动，无抓握', value: 0.5 },
          { label: '粗大抓握，无精细动作', value: 1.0 },
          { label: '部分精细动作，缓慢笨拙', value: 1.5 },
          { label: '大部分精细动作，稍慢', value: 2.0 },
          { label: '正常精细动作，灵活', value: 3.0 }
        ]
      },
      { 
        name: '吞咽安全', 
        key: 'swallowing', 
        weight: 0.15, 
        category: '吞咽与沟通',
        options: [
          { label: '完全不能经口进食', value: 0.0 },
          { label: '极度困难，需管饲', value: 0.5 },
          { label: '重度困难，易呛咳', value: 1.0 },
          { label: '中度困难，调整食物', value: 1.5 },
          { label: '轻度困难，偶呛', value: 2.0 },
          { label: '正常进食，无呛咳', value: 3.0 }
        ]
      },
      { 
        name: '听懂能力', 
        key: 'comprehension', 
        weight: 0.09, 
        category: '吞咽与沟通',
        options: [
          { label: '完全不能理解', value: 0.0 },
          { label: '能理解简单词句', value: 0.5 },
          { label: '能理解简单指令', value: 1.0 },
          { label: '能理解复杂指令', value: 1.5 },
          { label: '能理解大部分对话', value: 2.0 },
          { label: '完全正常理解', value: 3.0 }
        ]
      },
      { 
        name: '说话能力', 
        key: 'speech', 
        weight: 0.06, 
        category: '吞咽与沟通',
        options: [
          { label: '完全不能说话', value: 0.0 },
          { label: '仅能发单音节', value: 0.5 },
          { label: '能说简单词句', value: 1.0 },
          { label: '能说简单句子', value: 1.5 },
          { label: '能正常交流，稍慢', value: 2.0 },
          { label: '正常流利说话', value: 3.0 }
        ]
      },
      { 
        name: '认知功能', 
        key: 'cognition', 
        weight: 0.07, 
        category: '认知与自理',
        options: [
          { label: '严重认知障碍', value: 0.0 },
          { label: '重度认知障碍', value: 0.5 },
          { label: '中度认知障碍', value: 1.0 },
          { label: '轻度认知障碍', value: 1.5 },
          { label: '轻微执行功能下降', value: 2.0 },
          { label: '认知功能正常', value: 3.0 }
        ]
      },
      { 
        name: '自理能力', 
        key: 'selfCare', 
        weight: 0.07, 
        category: '认知与自理',
        options: [
          { label: '完全不能自理', value: 0.0 },
          { label: '重度依赖他人', value: 0.5 },
          { label: '中度依赖他人', value: 1.0 },
          { label: '轻度依赖他人', value: 1.5 },
          { label: '大部分能自理', value: 2.0 },
          { label: '完全能自理', value: 3.0 }
        ]
      },
      { 
        name: '二便控制', 
        key: 'continence', 
        weight: 0.06, 
        category: '认知与自理',
        options: [
          { label: '完全失禁', value: 0.0 },
          { label: '频繁失禁', value: 0.5 },
          { label: '偶有失禁', value: 1.0 },
          { label: '基本能控制', value: 1.5 },
          { label: '大部分能控制', value: 2.0 },
          { label: '完全能控制', value: 3.0 }
        ]
      },
      { 
        name: '躯干控制', 
        key: 'trunkControl', 
        weight: 0.03, 
        category: '其他功能',
        options: [
          { label: '完全不能控制', value: 0.0 },
          { label: '需要重度支撑', value: 0.5 },
          { label: '需要中度支撑', value: 1.0 },
          { label: '需要轻度支撑', value: 1.5 },
          { label: '基本能独立控制', value: 2.0 },
          { label: '完全独立控制', value: 3.0 }
        ]
      },
      { 
        name: '站立平衡', 
        key: 'standingBalance', 
        weight: 0.02, 
        category: '其他功能',
        options: [
          { label: '完全不能站立', value: 0.0 },
          { label: '需要大量支撑', value: 0.5 },
          { label: '需要中度支撑', value: 1.0 },
          { label: '需要轻度支撑', value: 1.5 },
          { label: '能独立站立', value: 2.0 },
          { label: '站立平衡良好', value: 3.0 }
        ]
      },
      { 
        name: '肢体感觉', 
        key: 'sensation', 
        weight: 0.00, 
        category: '不纳入权重',
        options: [
          { label: '完全无感觉', value: 0.0 },
          { label: '重度感觉减退', value: 0.5 },
          { label: '中度感觉减退', value: 1.0 },
          { label: '轻度感觉减退', value: 1.5 },
          { label: '基本正常感觉', value: 2.0 },
          { label: '完全正常感觉', value: 3.0 }
        ]
      },
      { 
        name: '面部功能', 
        key: 'facialFunction', 
        weight: 0.00, 
        category: '不纳入权重',
        options: [
          { label: '面部完全麻痹', value: 0.0 },
          { label: '重度面瘫', value: 0.5 },
          { label: '中度面瘫', value: 1.0 },
          { label: '轻度面瘫', value: 1.5 },
          { label: '基本正常', value: 2.0 },
          { label: '完全正常', value: 3.0 }
        ]
      }
    ]
  },
  
  // 模糊状态 - 10项（根据Excel重新调整）
  '模糊': {
    itemCount: 10,
    assessmentItems: [
      { name: '行走功能', key: 'walking', weight: 0.10, category: '运动与转移', options: [
        { label: '完全不能行走', value: 0.0 }, { label: '需要重度帮助', value: 1.0 }, { label: '需要中度帮助', value: 1.5 }, { label: '需要轻度帮助', value: 2.0 }, { label: '基本独立', value: 2.5 }, { label: '完全独立', value: 3.0 }
      ]},
      { name: '转移能力', key: 'transfer', weight: 0.12, category: '运动与转移', options: [
        { label: '完全不能转移', value: 0.0 }, { label: '需要重度帮助', value: 1.0 }, { label: '需要中度帮助', value: 1.5 }, { label: '需要轻度帮助', value: 2.0 }, { label: '基本独立', value: 2.5 }, { label: '完全独立', value: 3.0 }
      ]},
      { name: '上肢近端功能', key: 'upperLimb', weight: 0.05, category: '运动与转移', options: [
        { label: '完全不能活动', value: 0.0 }, { label: '需要重度帮助', value: 1.0 }, { label: '需要中度帮助', value: 1.5 }, { label: '需要轻度帮助', value: 2.0 }, { label: '基本正常', value: 2.5 }, { label: '完全正常', value: 3.0 }
      ]},
      { name: '手部精细功能', key: 'handFunction', weight: 0.05, category: '运动与转移', options: [
        { label: '完全无功能', value: 0.0 }, { label: '需要重度帮助', value: 1.0 }, { label: '需要中度帮助', value: 1.5 }, { label: '需要轻度帮助', value: 2.0 }, { label: '基本正常', value: 2.5 }, { label: '完全正常', value: 3.0 }
      ]},
      { name: '吞咽安全', key: 'swallowing', weight: 0.20, category: '吞咽与沟通', options: [
        { label: '完全不能吞咽', value: 0.0 }, { label: '需要管饲', value: 1.0 }, { label: '容易呛咳', value: 1.5 }, { label: '偶尔呛咳', value: 2.0 }, { label: '基本安全', value: 2.5 }, { label: '完全安全', value: 3.0 }
      ]},
      { name: '听懂能力', key: 'comprehension', weight: 0.08, category: '吞咽与沟通', options: [
        { label: '完全不能理解', value: 0.0 }, { label: '能理解简单词句', value: 1.0 }, { label: '能理解简单指令', value: 1.5 }, { label: '能理解复杂指令', value: 2.0 }, { label: '基本理解', value: 2.5 }, { label: '完全理解', value: 3.0 }
      ]},
      { name: '说话能力', key: 'speech', weight: 0.05, category: '吞咽与沟通', options: [
        { label: '完全不能说话', value: 0.0 }, { label: '仅能发单音', value: 1.0 }, { label: '能说简单词句', value: 1.5 }, { label: '能说简单句子', value: 2.0 }, { label: '基本流利', value: 2.5 }, { label: '完全流利', value: 3.0 }
      ]},
      { name: '认知功能', key: 'cognition', weight: 0.05, category: '认知与自理', options: [
        { label: '严重认知障碍', value: 0.0 }, { label: '重度认知障碍', value: 1.0 }, { label: '中度认知障碍', value: 1.5 }, { label: '轻度认知障碍', value: 2.0 }, { label: '基本正常', value: 2.5 }, { label: '完全正常', value: 3.0 }
      ]},
      { name: '自理能力', key: 'selfCare', weight: 0.05, category: '认知与自理', options: [
        { label: '完全不能自理', value: 0.0 }, { label: '需要重度帮助', value: 1.0 }, { label: '需要中度帮助', value: 1.5 }, { label: '需要轻度帮助', value: 2.0 }, { label: '基本自理', value: 2.5 }, { label: '完全自理', value: 3.0 }
      ]},
      { name: '二便控制', key: 'continence', weight: 0.05, category: '认知与自理', options: [
        { label: '完全失禁', value: 0.0 }, { label: '经常失禁', value: 1.0 }, { label: '偶尔失禁', value: 1.5 }, { label: '基本能控制', value: 2.0 }, { label: '大部分能控制', value: 2.5 }, { label: '完全能控制', value: 3.0 }
      ]}
    ]
  },
  
  // 微意识状态 - 8项
  '微意识': {
    itemCount: 8,
    assessmentItems: [
      { name: '行走功能', key: 'walking', weight: 0.08, category: '运动与转移', options: [
        { label: '完全不能行走', value: 0.0 }, { label: '需要重度帮助', value: 1.0 }, { label: '需要中度帮助', value: 1.5 }, { label: '需要轻度帮助', value: 2.0 }, { label: '基本独立', value: 2.5 }, { label: '完全独立', value: 3.0 }
      ]},
      { name: '转移能力', key: 'transfer', weight: 0.15, category: '运动与转移', options: [
        { label: '完全不能转移', value: 0.0 }, { label: '需要重度帮助', value: 1.0 }, { label: '需要中度帮助', value: 1.5 }, { label: '需要轻度帮助', value: 2.0 }, { label: '基本独立', value: 2.5 }, { label: '完全独立', value: 3.0 }
      ]},
      { name: '上肢近端功能', key: 'upperLimb', weight: 0.03, category: '运动与转移', options: [
        { label: '完全不能活动', value: 0.0 }, { label: '需要重度帮助', value: 1.0 }, { label: '需要中度帮助', value: 1.5 }, { label: '需要轻度帮助', value: 2.0 }, { label: '基本正常', value: 2.5 }, { label: '完全正常', value: 3.0 }
      ]},
      { name: '手部精细功能', key: 'handFunction', weight: 0.03, category: '运动与转移', options: [
        { label: '完全无功能', value: 0.0 }, { label: '需要重度帮助', value: 1.0 }, { label: '需要中度帮助', value: 1.5 }, { label: '需要轻度帮助', value: 2.0 }, { label: '基本正常', value: 2.5 }, { label: '完全正常', value: 3.0 }
      ]},
      { name: '吞咽安全', key: 'swallowing', weight: 0.25, category: '吞咽与沟通', options: [
        { label: '完全不能吞咽', value: 0.0 }, { label: '需要管饲', value: 1.0 }, { label: '容易呛咳', value: 1.5 }, { label: '偶尔呛咳', value: 2.0 }, { label: '基本安全', value: 2.5 }, { label: '完全安全', value: 3.0 }
      ]},
      { name: '听懂能力', key: 'comprehension', weight: 0.05, category: '吞咽与沟通', options: [
        { label: '完全不能理解', value: 0.0 }, { label: '能理解简单词句', value: 1.0 }, { label: '能理解简单指令', value: 1.5 }, { label: '能理解复杂指令', value: 2.0 }, { label: '基本理解', value: 2.5 }, { label: '完全理解', value: 3.0 }
      ]},
      { name: '说话能力', key: 'speech', weight: 0.03, category: '吞咽与沟通', options: [
        { label: '完全不能说话', value: 0.0 }, { label: '仅能发单音', value: 1.0 }, { label: '能说简单词句', value: 1.5 }, { label: '能说简单句子', value: 2.0 }, { label: '基本流利', value: 2.5 }, { label: '完全流利', value: 3.0 }
      ]},
      { name: '认知功能', key: 'cognition', weight: 0.03, category: '认知与自理', options: [
        { label: '严重认知障碍', value: 0.0 }, { label: '重度认知障碍', value: 1.0 }, { label: '中度认知障碍', value: 1.5 }, { label: '轻度认知障碍', value: 2.0 }, { label: '基本正常', value: 2.5 }, { label: '完全正常', value: 3.0 }
      ]}
    ]
  },
  
  // 昏迷/植物状态 - 6项核心生命功能
  '昏迷/植物状态': {
    itemCount: 6,
    assessmentItems: [
      { name: '躯干控制', key: 'trunkControl', weight: 0.10, category: '核心生命功能', options: [
        { label: '完全无控制', value: 0.0 }, { label: '需要重度支撑', value: 1.0 }, { label: '需要中度支撑', value: 1.5 }, { label: '需要轻度支撑', value: 2.0 }, { label: '基本独立', value: 2.5 }, { label: '完全独立', value: 3.0 }
      ]},
      { name: '站立平衡', key: 'standingBalance', weight: 0.10, category: '核心生命功能', options: [
        { label: '完全不能站立', value: 0.0 }, { label: '需要重度支撑', value: 1.0 }, { label: '需要中度支撑', value: 1.5 }, { label: '需要轻度支撑', value: 2.0 }, { label: '基本能站', value: 2.5 }, { label: '完全平衡', value: 3.0 }
      ]},
      { name: '肢体感觉', key: 'sensation', weight: 0.15, category: '核心生命功能', options: [
        { label: '完全无感觉', value: 0.0 }, { label: '重度感觉减退', value: 1.0 }, { label: '中度感觉减退', value: 1.5 }, { label: '轻度感觉减退', value: 2.0 }, { label: '基本正常', value: 2.5 }, { label: '完全正常', value: 3.0 }
      ]},
      { name: '吞咽安全', key: 'swallowing', weight: 0.35, category: '核心生命功能', options: [
        { label: '完全不能吞咽', value: 0.0 }, { label: '需要管饲', value: 1.0 }, { label: '容易呛咳', value: 1.5 }, { label: '偶尔呛咳', value: 2.0 }, { label: '基本安全', value: 2.5 }, { label: '完全安全', value: 3.0 }
      ]},
      { name: '面部功能', key: 'facialFunction', weight: 0.15, category: '核心生命功能', options: [
        { label: '完全麻痹', value: 0.0 }, { label: '重度面瘫', value: 1.0 }, { label: '中度面瘫', value: 1.5 }, { label: '轻度面瘫', value: 2.0 }, { label: '基本正常', value: 2.5 }, { label: '完全正常', value: 3.0 }
      ]},
      { name: '转移能力', key: 'transfer', weight: 0.15, category: '核心生命功能', options: [
        { label: '完全不能转移', value: 0.0 }, { label: '需要重度帮助', value: 1.0 }, { label: '需要中度帮助', value: 1.5 }, { label: '需要轻度帮助', value: 2.0 }, { label: '基本独立', value: 2.5 }, { label: '完全独立', value: 3.0 }
      ]}
    ]
  }
};

// 兼容性别名映射 - 将完整键名映射到实际配置键
const ALIAS_MAPPING = {
  '清醒状态': '清醒',
  '模糊状态': '模糊',
  '微意识状态': '微意识',
  '昏迷/植物状态': '昏迷/植物状态'  // 直接使用原键名
};

// 动态设置别名
Object.keys(ALIAS_MAPPING).forEach(alias => {
  const actualKey = ALIAS_MAPPING[alias];
  if (CONSCIOUSNESS_CONFIG[actualKey]) {
    CONSCIOUSNESS_CONFIG[alias] = CONSCIOUSNESS_CONFIG[actualKey];
  }
});

// 必须导出！
module.exports = CONSCIOUSNESS_CONFIG;
