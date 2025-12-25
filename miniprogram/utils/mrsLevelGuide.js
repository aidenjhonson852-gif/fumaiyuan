// MRS分级说明文档
// 根据Excel表格的MRS公式，MRS分级与意识状态直接相关

const MRS_LEVEL_GUIDE = {
  // 清醒/模糊状态的MRS分级
  '清醒/模糊': {
    description: '患者意识清楚或模糊，可配合评估',
    levels: [
      { score: '>=2', level: '5级', description: '重度残疾，完全依赖他人' },
      { score: '>=1.7', level: '4级（重）', description: '中重度残疾，大部分依赖他人' },
      { score: '>=1.5', level: '4级（轻）', description: '中度残疾，部分依赖他人' },
      { score: '>=1.3', level: '3级（重）', description: '中轻度残疾，需要一些帮助' },
      { score: '>=1.1', level: '3级（轻）', description: '轻度残疾，基本独立' },
      { score: '>=1', level: '2级', description: '轻度残疾，完全独立' },
      { score: '<1', level: '1级', description: '无明显残疾' }
    ]
  },
  
  // 微意识状态的MRS分级
  '微意识': {
    description: '患者处于微意识状态，配合度差',
    levels: [
      { score: '>=2.1', level: '5级+（最小意识）', description: '极重度残疾，最小意识状态' },
      { score: '>=2', level: '5级', description: '极重度残疾，完全依赖他人' },
      { score: '>=1.7', level: '4级（重）', description: '重度残疾，大部分依赖他人' },
      { score: '>=1.5', level: '4级（轻）', description: '中度残疾，部分依赖他人' },
      { score: '>=1.3', level: '3级（重）', description: '中轻度残疾，需要一些帮助' },
      { score: '>=1.1', level: '3级（轻）', description: '轻度残疾，基本独立' },
      { score: '<1.1', level: '2级', description: '轻度残疾，完全独立' }
    ]
  },
  
  // 昏迷/植物状态的MRS分级
  '昏迷/植物状态': {
    description: '患者无意识，仅评估基本生命功能',
    levels: [
      { level: '6级（植物状态）', description: '植物状态，完全无意识' }
    ]
  }
};

// 基础价格对应表
const BASE_PRICE_MAP = {
  '0级': { price: 29800, description: '无症状' },
  '1级': { price: 39800, description: '轻度残疾' },
  '2级': { price: 59800, description: '中度残疾' },
  '3级（轻）': { price: 89800, description: '中重度残疾（轻）' },
  '3级（重）': { price: 99800, description: '中重度残疾（重）' },
  '4级（轻）': { price: 129800, description: '重度残疾（轻）' },
  '4级（重）': { price: 149800, description: '重度残疾（重）' },
  '5级': { price: 169800, description: '极重度残疾' },
  '5级+（最小意识）': { price: 189800, description: '极重度残疾+最小意识' },
  '6级（植物状态）': { price: 209800, description: '植物状态' }
};

// 获取MRS分级说明
function getMRSLevelGuide(consciousness) {
  if (consciousness === '清醒' || consciousness === '模糊') {
    return MRS_LEVEL_GUIDE['清醒/模糊'];
  } else if (consciousness === '微意识') {
    return MRS_LEVEL_GUIDE['微意识'];
  } else if (consciousness === '昏迷/植物状态') {
    return MRS_LEVEL_GUIDE['昏迷/植物状态'];
  }
  return null;
}

// 获取基础价格说明
function getBasePriceGuide(mrsLevel) {
  return BASE_PRICE_MAP[mrsLevel] || { price: 59800, description: '默认价格' };
}

// 格式化MRS分级显示
function formatMRSLevel(mrsLevel) {
  const guide = getBasePriceGuide(mrsLevel);
  return {
    level: mrsLevel,
    price: guide.price,
    description: guide.description
  };
}

module.exports = {
  MRS_LEVEL_GUIDE,
  BASE_PRICE_MAP,
  getMRSLevelGuide,
  getBasePriceGuide,
  formatMRSLevel
};