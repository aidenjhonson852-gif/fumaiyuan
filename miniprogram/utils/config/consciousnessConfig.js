// utils/config/consciousnessConfig.js - 基于脑卒中定价系统Excel身体功能表
module.exports = {
  // 昏迷/植物状态 - 6项核心生命功能评估（按照Excel身体功能表设计）
  '昏迷/植物状态': {
    itemCount: 6,
    assessmentItems: [
      {
        name: '躯干控制',
        key: 'trunkControl',
        category: '核心生命功能',
        options: [
          { text: '能独立坐稳，动态平衡好', value: 1.0 },
          { text: '能独立坐稳，静态平衡好', value: 1.05 },
          { text: '需用手撑着才能坐稳', value: 1.2 },
          { text: '需靠背或他人扶着才能坐', value: 1.5 },
          { text: '完全无法保持坐姿（瘫倒）', value: 1.8 }
        ]
      },
      {
        name: '站立平衡',
        key: 'standingBalance',
        category: '核心生命功能',
        options: [
          { text: '独立站立，单腿站>10秒', value: 1.0 },
          { text: '独立站立，单腿站<5秒', value: 1.1 },
          { text: '扶持下站立稳定', value: 1.4 },
          { text: '最大辅助下勉强站立', value: 1.7 },
          { text: '完全不能站立', value: 2.0 }
        ]
      },
      {
        name: '肢体感觉',
        key: 'sensation',
        category: '核心生命功能',
        options: [
          { text: '完全有感觉', value: 1.0 },
          { text: '有点麻木(能感觉到但不敏感)', value: 1.1 },
          { text: '大部分没感觉(仅深压有知觉)', value: 1.4 },
          { text: '完全没知觉', value: 1.7 }
        ]
      },
      {
        name: '吞咽安全',
        key: 'swallowing',
        category: '核心生命功能',
        options: [
          { text: '正常进食/水，无呛咳', value: 1.0 },
          { text: '饮水呛咳，或进食后有异物感', value: 1.1 },
          { text: '进软食/糊状食物尚可，饮水呛咳', value: 1.5 },
          { text: '仅能缓慢进食少量糊状食物，需部分鼻饲补充', value: 1.8 },
          { text: '完全依赖鼻饲，正处于拔管训练期', value: 2.0 },
          { text: '完全依赖鼻饲/胃造瘘，无法尝试拔管', value: 2.2 }
        ]
      },
      {
        name: '面部功能',
        key: 'facialFunction',
        category: '核心生命功能',
        options: [
          { text: '表情正常(对称)，无流涎，闭目完全', value: 1.0 },
          { text: '表情少，微笑稍不对称，偶有轻微流涎', value: 1.1 },
          { text: '明显面瘫，常流涎，闭目力弱', value: 1.4 },
          { text: '严重面瘫，口角持续漏水，闭目不全', value: 1.7 }
        ]
      },
      {
        name: '转移能力',
        key: 'transfer',
        category: '核心生命功能',
        options: [
          { text: '完全独立安全完成', value: 1.0 },
          { text: '需监护或少量辅助', value: 1.3 },
          { text: '需1人中度/大量扶持', value: 1.6 },
          { text: '需2人或借助机器', value: 1.9 },
          { text: '完全依赖，无法转移', value: 2.2 }
        ]
      }
    ]
  },
  
  // 清醒状态 - 14项评估（按照Excel身体功能表设计）
  '清醒': {
    itemCount: 14,
    assessmentItems: [
      {
        name: '行走功能',
        key: 'walking',
        category: '运动功能',
        options: [
          { text: '独立走，步态基本平稳', value: 1.0 },
          { text: '独立行走，但步态轻微异常', value: 1.1 },
          { text: '需用拐杖/助行器，独立行走', value: 1.2 },
          { text: '需别人轻度扶着才能走', value: 1.4 },
          { text: '需别人重度扶持才能挪步', value: 1.6 },
          { text: '完全不能走(靠轮椅)', value: 1.9 },
          { text: '完全卧床，无法坐轮椅', value: 2.1 }
        ]
      },
      {
        name: '转移能力',
        key: 'transfer',
        category: '运动功能',
        options: [
          { text: '完全独立安全完成', value: 1.0 },
          { text: '需监护或少量辅助', value: 1.3 },
          { text: '需1人中度/大量扶持', value: 1.6 },
          { text: '需2人或借助机器', value: 1.9 },
          { text: '完全依赖，无法转移', value: 2.2 }
        ]
      },
      {
        name: '上肢近端功能',
        key: 'upperLimb',
        category: '运动功能',
        options: [
          { text: '肩肘完全正常，能完全抵抗阻力', value: 1.0 },
          { text: '肩肘基本正常，抵抗阻力稍差', value: 1.1 },
          { text: '肩肘轻度无力，抗重力但抗阻力差', value: 1.3 },
          { text: '肩肘中度无力，抗重力差，需辅助', value: 1.6 },
          { text: '肩肘重度无力，几乎不能活动', value: 1.9 },
          { text: '肩肘完全不能活动', value: 2.2 }
        ]
      },
      {
        name: '手部精细功能',
        key: 'handFunction',
        category: '运动功能',
        options: [
          { text: '手功能完全正常，可精细操作', value: 1.0 },
          { text: '手功能基本正常，精细操作稍差', value: 1.1 },
          { text: '手轻度笨拙，粗大操作尚可', value: 1.3 },
          { text: '手中度笨拙，仅能粗大抓握', value: 1.6 },
          { text: '手重度笨拙，几乎不能使用', value: 1.9 },
          { text: '手完全不能使用', value: 2.2 }
        ]
      },
      {
        name: '吞咽安全',
        key: 'swallowing',
        category: '吞咽功能',
        options: [
          { text: '正常进食/水，无呛咳', value: 1.0 },
          { text: '饮水呛咳，或进食后有异物感', value: 1.1 },
          { text: '进软食/糊状食物尚可，饮水呛咳', value: 1.5 },
          { text: '仅能缓慢进食少量糊状食物，需部分鼻饲补充', value: 1.8 },
          { text: '完全依赖鼻饲，正处于拔管训练期', value: 2.0 },
          { text: '完全依赖鼻饲/胃造瘘，无法尝试拔管', value: 2.2 }
        ]
      },
      {
        name: '听懂能力',
        key: 'comprehension',
        category: '沟通功能',
        options: [
          { text: '完全能听懂复杂指令', value: 1.0 },
          { text: '能听懂简单指令，复杂指令需重复', value: 1.2 },
          { text: '只能听懂简单短句，常需重复', value: 1.5 },
          { text: '只能听懂单词，常需手势辅助', value: 1.8 },
          { text: '几乎听不懂，主要靠表情手势', value: 2.1 },
          { text: '完全听不懂', value: 2.3 }
        ]
      },
      {
        name: '说话能力',
        key: 'speech',
        category: '沟通功能',
        options: [
          { text: '说话完全正常，表达流利', value: 1.0 },
          { text: '说话基本正常，偶有找词困难', value: 1.1 },
          { text: '说话轻度缓慢，表达简单句为主', value: 1.3 },
          { text: '说话缓慢，主要说单词短语', value: 1.6 },
          { text: '只能发出简单声音，表达困难', value: 1.9 },
          { text: '完全不能说话', value: 2.2 }
        ]
      },
      {
        name: '认知功能',
        key: 'cognition',
        category: '认知功能',
        options: [
          { text: '认知完全正常，时间地点人物定向好', value: 1.0 },
          { text: '认知基本正常，轻度注意力或记忆力下降', value: 1.2 },
          { text: '认知轻度障碍，注意力不集中，近记忆差', value: 1.5 },
          { text: '认知中度障碍，注意力明显下降，远记忆也差', value: 1.8 },
          { text: '认知重度障碍，仅残存片段记忆', value: 2.1 },
          { text: '认知完全丧失', value: 2.4 }
        ]
      },
      {
        name: '自理能力',
        key: 'selfCare',
        category: '生活自理',
        options: [
          { text: '完全独立完成洗漱穿衣如厕等', value: 1.0 },
          { text: '基本独立，仅需少量帮助', value: 1.3 },
          { text: '需中度帮助完成部分活动', value: 1.6 },
          { text: '需大量帮助完成大部分活动', value: 1.9 },
          { text: '完全依赖他人完成所有活动', value: 2.2 }
        ]
      },
      {
        name: '二便控制',
        key: 'continence',
        category: '生活自理',
        options: [
          { text: '完全能控制大小便', value: 1.0 },
          { text: '偶尔尿急或夜间尿床', value: 1.2 },
          { text: '经常尿急或偶尔大便失禁', value: 1.5 },
          { text: '经常大小便失禁', value: 1.8 },
          { text: '完全无法控制大小便', value: 2.1 }
        ]
      },
      {
        name: '躯干控制',
        key: 'trunkControl',
        category: '其他功能',
        options: [
          { text: '能独立坐稳，动态平衡好', value: 1.0 },
          { text: '能独立坐稳，静态平衡好', value: 1.05 },
          { text: '需用手撑着才能坐稳', value: 1.2 },
          { text: '需靠背或他人扶着才能坐', value: 1.5 },
          { text: '完全无法保持坐姿（瘫倒）', value: 1.8 }
        ]
      },
      {
        name: '站立平衡',
        key: 'standingBalance',
        category: '其他功能',
        options: [
          { text: '独立站立，单腿站>10秒', value: 1.0 },
          { text: '独立站立，单腿站<5秒', value: 1.1 },
          { text: '扶持下站立稳定', value: 1.4 },
          { text: '最大辅助下勉强站立', value: 1.7 },
          { text: '完全不能站立', value: 2.0 }
        ]
      },
      {
        name: '肢体感觉',
        key: 'sensation',
        category: '其他功能',
        options: [
          { text: '完全有感觉', value: 1.0 },
          { text: '有点麻木(能感觉到但不敏感)', value: 1.1 },
          { text: '大部分没感觉(仅深压有知觉)', value: 1.4 },
          { text: '完全没知觉', value: 1.7 }
        ]
      },
      {
        name: '面部功能',
        key: 'facialFunction',
        category: '其他功能',
        options: [
          { text: '表情正常(对称)，无流涎，闭目完全', value: 1.0 },
          { text: '表情少，微笑稍不对称，偶有轻微流涎', value: 1.1 },
          { text: '明显面瘫，常流涎，闭目力弱', value: 1.4 },
          { text: '严重面瘫，口角持续漏水，闭目不全', value: 1.7 }
        ]
      }
    ]
  },
  
  // 模糊状态 - 10项评估（按照Excel身体功能表设计）
  '模糊': {
    itemCount: 10,
    assessmentItems: [
      {
        name: '行走功能',
        key: 'walking',
        category: '运动功能',
        options: [
          { text: '独立走，步态基本平稳', value: 1.0 },
          { text: '独立行走，但步态轻微异常', value: 1.1 },
          { text: '需用拐杖/助行器，独立行走', value: 1.2 },
          { text: '需别人轻度扶着才能走', value: 1.4 },
          { text: '需别人重度扶持才能挪步', value: 1.6 },
          { text: '完全不能走(靠轮椅)', value: 1.9 },
          { text: '完全卧床，无法坐轮椅', value: 2.1 }
        ]
      },
      {
        name: '转移能力',
        key: 'transfer',
        category: '运动功能',
        options: [
          { text: '完全独立安全完成', value: 1.0 },
          { text: '需监护或少量辅助', value: 1.3 },
          { text: '需1人中度/大量扶持', value: 1.6 },
          { text: '需2人或借助机器', value: 1.9 },
          { text: '完全依赖，无法转移', value: 2.2 }
        ]
      },
      {
        name: '上肢近端功能',
        key: 'upperLimb',
        category: '运动功能',
        options: [
          { text: '肩肘完全正常，能完全抵抗阻力', value: 1.0 },
          { text: '肩肘基本正常，抵抗阻力稍差', value: 1.1 },
          { text: '肩肘轻度无力，抗重力但抗阻力差', value: 1.3 },
          { text: '肩肘中度无力，抗重力差，需辅助', value: 1.6 },
          { text: '肩肘重度无力，几乎不能活动', value: 1.9 },
          { text: '肩肘完全不能活动', value: 2.2 }
        ]
      },
      {
        name: '手部精细功能',
        key: 'handFunction',
        category: '运动功能',
        options: [
          { text: '手功能完全正常，可精细操作', value: 1.0 },
          { text: '手功能基本正常，精细操作稍差', value: 1.1 },
          { text: '手轻度笨拙，粗大操作尚可', value: 1.3 },
          { text: '手中度笨拙，仅能粗大抓握', value: 1.6 },
          { text: '手重度笨拙，几乎不能使用', value: 1.9 },
          { text: '手完全不能使用', value: 2.2 }
        ]
      },
      {
        name: '吞咽安全',
        key: 'swallowing',
        category: '吞咽功能',
        options: [
          { text: '正常进食/水，无呛咳', value: 1.0 },
          { text: '饮水呛咳，或进食后有异物感', value: 1.1 },
          { text: '进软食/糊状食物尚可，饮水呛咳', value: 1.5 },
          { text: '仅能缓慢进食少量糊状食物，需部分鼻饲补充', value: 1.8 },
          { text: '完全依赖鼻饲，正处于拔管训练期', value: 2.0 },
          { text: '完全依赖鼻饲/胃造瘘，无法尝试拔管', value: 2.2 }
        ]
      },
      {
        name: '听懂能力',
        key: 'comprehension',
        category: '沟通功能',
        options: [
          { text: '完全能听懂复杂指令', value: 1.0 },
          { text: '能听懂简单指令，复杂指令需重复', value: 1.2 },
          { text: '只能听懂简单短句，常需重复', value: 1.5 },
          { text: '只能听懂单词，常需手势辅助', value: 1.8 },
          { text: '几乎听不懂，主要靠表情手势', value: 2.1 },
          { text: '完全听不懂', value: 2.3 }
        ]
      },
      {
        name: '说话能力',
        key: 'speech',
        category: '沟通功能',
        options: [
          { text: '说话完全正常，表达流利', value: 1.0 },
          { text: '说话基本正常，偶有找词困难', value: 1.1 },
          { text: '说话轻度缓慢，表达简单句为主', value: 1.3 },
          { text: '说话缓慢，主要说单词短语', value: 1.6 },
          { text: '只能发出简单声音，表达困难', value: 1.9 },
          { text: '完全不能说话', value: 2.2 }
        ]
      },
      {
        name: '认知功能',
        key: 'cognition',
        category: '认知功能',
        options: [
          { text: '认知完全正常，时间地点人物定向好', value: 1.0 },
          { text: '认知基本正常，轻度注意力或记忆力下降', value: 1.2 },
          { text: '认知轻度障碍，注意力不集中，近记忆差', value: 1.5 },
          { text: '认知中度障碍，注意力明显下降，远记忆也差', value: 1.8 },
          { text: '认知重度障碍，仅残存片段记忆', value: 2.1 },
          { text: '认知完全丧失', value: 2.4 }
        ]
      },
      {
        name: '自理能力',
        key: 'selfCare',
        category: '生活自理',
        options: [
          { text: '完全独立完成洗漱穿衣如厕等', value: 1.0 },
          { text: '基本独立，仅需少量帮助', value: 1.3 },
          { text: '需中度帮助完成部分活动', value: 1.6 },
          { text: '需大量帮助完成大部分活动', value: 1.9 },
          { text: '完全依赖他人完成所有活动', value: 2.2 }
        ]
      },
      {
        name: '二便控制',
        key: 'continence',
        category: '生活自理',
        options: [
          { text: '完全能控制大小便', value: 1.0 },
          { text: '偶尔尿急或夜间尿床', value: 1.2 },
          { text: '经常尿急或偶尔大便失禁', value: 1.5 },
          { text: '经常大小便失禁', value: 1.8 },
          { text: '完全无法控制大小便', value: 2.1 }
        ]
      }
    ]
  },
  
  // 微意识状态 - 8项评估（按照Excel身体功能表设计）
  '微意识': {
    itemCount: 8,
    assessmentItems: [
      {
        name: '行走功能',
        key: 'walking',
        category: '运动功能',
        options: [
          { text: '独立走，步态基本平稳', value: 1.0 },
          { text: '独立行走，但步态轻微异常', value: 1.1 },
          { text: '需用拐杖/助行器，独立行走', value: 1.2 },
          { text: '需别人轻度扶着才能走', value: 1.4 },
          { text: '需别人重度扶持才能挪步', value: 1.6 },
          { text: '完全不能走(靠轮椅)', value: 1.9 },
          { text: '完全卧床，无法坐轮椅', value: 2.1 }
        ]
      },
      {
        name: '转移能力',
        key: 'transfer',
        category: '运动功能',
        options: [
          { text: '完全独立安全完成', value: 1.0 },
          { text: '需监护或少量辅助', value: 1.3 },
          { text: '需1人中度/大量扶持', value: 1.6 },
          { text: '需2人或借助机器', value: 1.9 },
          { text: '完全依赖，无法转移', value: 2.2 }
        ]
      },
      {
        name: '上肢近端功能',
        key: 'upperLimb',
        category: '运动功能',
        options: [
          { text: '肩肘完全正常，能完全抵抗阻力', value: 1.0 },
          { text: '肩肘基本正常，抵抗阻力稍差', value: 1.1 },
          { text: '肩肘轻度无力，抗重力但抗阻力差', value: 1.3 },
          { text: '肩肘中度无力，抗重力差，需辅助', value: 1.6 },
          { text: '肩肘重度无力，几乎不能活动', value: 1.9 },
          { text: '肩肘完全不能活动', value: 2.2 }
        ]
      },
      {
        name: '手部精细功能',
        key: 'handFunction',
        category: '运动功能',
        options: [
          { text: '手功能完全正常，可精细操作', value: 1.0 },
          { text: '手功能基本正常，精细操作稍差', value: 1.1 },
          { text: '手轻度笨拙，粗大操作尚可', value: 1.3 },
          { text: '手中度笨拙，仅能粗大抓握', value: 1.6 },
          { text: '手重度笨拙，几乎不能使用', value: 1.9 },
          { text: '手完全不能使用', value: 2.2 }
        ]
      },
      {
        name: '吞咽安全',
        key: 'swallowing',
        category: '吞咽功能',
        options: [
          { text: '正常进食/水，无呛咳', value: 1.0 },
          { text: '饮水呛咳，或进食后有异物感', value: 1.1 },
          { text: '进软食/糊状食物尚可，饮水呛咳', value: 1.5 },
          { text: '仅能缓慢进食少量糊状食物，需部分鼻饲补充', value: 1.8 },
          { text: '完全依赖鼻饲，正处于拔管训练期', value: 2.0 },
          { text: '完全依赖鼻饲/胃造瘘，无法尝试拔管', value: 2.2 }
        ]
      },
      {
        name: '听懂能力',
        key: 'comprehension',
        category: '沟通功能',
        options: [
          { text: '完全能听懂复杂指令', value: 1.0 },
          { text: '能听懂简单指令，复杂指令需重复', value: 1.2 },
          { text: '只能听懂简单短句，常需重复', value: 1.5 },
          { text: '只能听懂单词，常需手势辅助', value: 1.8 },
          { text: '几乎听不懂，主要靠表情手势', value: 2.1 },
          { text: '完全听不懂', value: 2.3 }
        ]
      },
      {
        name: '说话能力',
        key: 'speech',
        category: '沟通功能',
        options: [
          { text: '说话完全正常，表达流利', value: 1.0 },
          { text: '说话基本正常，偶有找词困难', value: 1.1 },
          { text: '说话轻度缓慢，表达简单句为主', value: 1.3 },
          { text: '说话缓慢，主要说单词短语', value: 1.6 },
          { text: '只能发出简单声音，表达困难', value: 1.9 },
          { text: '完全不能说话', value: 2.2 }
        ]
      },
      {
        name: '认知功能',
        key: 'cognition',
        category: '认知功能',
        options: [
          { text: '认知完全正常，时间地点人物定向好', value: 1.0 },
          { text: '认知基本正常，轻度注意力或记忆力下降', value: 1.2 },
          { text: '认知轻度障碍，注意力不集中，近记忆差', value: 1.5 },
          { text: '认知中度障碍，注意力明显下降，远记忆也差', value: 1.8 },
          { text: '认知重度障碍，仅残存片段记忆', value: 2.1 },
          { text: '认知完全丧失', value: 2.4 }
        ]
      }
    ]
  }
};