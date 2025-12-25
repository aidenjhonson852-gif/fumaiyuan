// 统一的配置文件加载器
let CONFIG = null;

function loadConfig() {
  if (CONFIG !== null) {
    return CONFIG;
  }

  try {
    // 尝试不同的路径 - 配置文件现在在miniprogram/config下
    const paths = [
      '../config/consciousnessConfig',       // 从utils目录（正确）
      '../../config/consciousnessConfig',     // 从pages子目录
      'config/consciousnessConfig',          // 从miniprogram根目录
      '../../../config/consciousnessConfig'   // 从项目根目录
    ];

    for (const path of paths) {
      try {
        CONFIG = require(path);
        console.log('✅ 配置文件加载成功，路径:', path);
        return CONFIG;
      } catch (e) {
        console.log('❌ 路径失败:', path, e.message);
        continue;
      }
    }

    throw new Error('所有路径都无法加载配置文件');
  } catch (error) {
    console.error('❌ 配置文件加载失败:', error);
    
    // 返回硬编码的默认配置
    CONFIG = {
      '昏迷/植物状态': {
        assessmentItems: ['躯干控制', '站立平衡', '肢体感觉', '吞咽安全', '面部功能', '转移能力'],
        weights: {
          '躯干控制': 0.10,
          '站立平衡': 0.10,
          '肢体感觉': 0.15,
          '吞咽安全': 0.35,
          '面部功能': 0.15,
          '转移能力': 0.15
        }
      },
      '模糊状态': {
        assessmentItems: ['转移能力', '吞咽安全', '听懂能力', '说话能力', '认知功能', '自理能力', '二便控制', '躯干控制', '站立平衡', '肢体感觉'],
        weights: {
          '转移能力': 0.12,
          '吞咽安全': 0.20,
          '听懂能力': 0.12,
          '说话能力': 0.10,
          '认知功能': 0.15,
          '自理能力': 0.10,
          '二便控制': 0.08,
          '躯干控制': 0.05,
          '站立平衡': 0.03,
          '肢体感觉': 0.05
        }
      },
      '微意识状态': {
        assessmentItems: ['躯干控制', '站立平衡', '肢体感觉', '吞咽安全', '面部功能', '转移能力', '认知功能', '自理能力'],
        weights: {
          '躯干控制': 0.10,
          '站立平衡': 0.10,
          '肢体感觉': 0.15,
          '吞咽安全': 0.25,
          '面部功能': 0.10,
          '转移能力': 0.10,
          '认知功能': 0.10,
          '自理能力': 0.10
        }
      },
      '清醒状态': {
        assessmentItems: ['行走功能', '转移能力', '上肢近端功能', '手部精细功能', '吞咽安全', '听懂能力', '说话能力', '认知功能', '自理能力', '二便控制', '躯干控制', '站立平衡', '肢体感觉', '面部功能'],
        weights: {
          '行走功能': 0.12,
          '转移能力': 0.10,
          '上肢近端功能': 0.07,
          '手部精细功能': 0.08,
          '吞咽安全': 0.15,
          '听懂能力': 0.09,
          '说话能力': 0.06,
          '认知功能': 0.07,
          '自理能力': 0.07,
          '二便控制': 0.06,
          '躯干控制': 0.03,
          '站立平衡': 0.02,
          '肢体感觉': 0,
          '面部功能': 0
        }
      }
    };
    
    console.log('✅ 使用硬编码配置');
    return CONFIG;
  }
}

module.exports = {
  getConfig: () => loadConfig()
};