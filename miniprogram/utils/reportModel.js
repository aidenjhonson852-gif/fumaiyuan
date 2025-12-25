// miniprogram/utils/reportModel.js

/**
 * 脑卒中康复评估报告模型
 * 严格遵循Excel规则的报告生成
 */

// 导入Excel严格定价模型
const pricingModel = require('./pricingModel.js');

// 康复方案配置（基于MRS分级）
const REHAB_PLANS = {
    '0-1级': {
        duration: '3-6个月',
        intensity: '轻度',
        includes: ['物理治疗', '作业治疗', '言语治疗', '认知训练'],
        goals: ['功能完全恢复', '回归正常生活', '预防复发']
    },
    '2级': {
        duration: '3-6个月',
        intensity: '轻度-中度',
        includes: ['物理治疗', '作业治疗', '言语治疗', '认知训练'],
        goals: ['功能基本恢复', '生活基本自理', '回归社会工作']
    },
    '3级（轻）': {
        duration: '6-12个月',
        intensity: '中度',
        includes: ['强化物理治疗', '作业治疗', '言语治疗', '认知康复'],
        goals: ['功能显著改善', '生活部分自理', '家庭支持康复']
    },
    '3级（重）': {
        duration: '6-12个月',
        intensity: '中度-重度',
        includes: ['强化物理治疗', '作业治疗', '言语治疗', '认知康复'],
        goals: ['功能明显改善', '生活需要辅助', '专业护理支持']
    },
    '4级（轻）': {
        duration: '12-18个月',
        intensity: '重度',
        includes: ['物理治疗', '作业治疗', '言语治疗', '护理康复'],
        goals: ['功能部分改善', '生活高度依赖', '长期护理规划']
    },
    '4级（重）': {
        duration: '12-18个月',
        intensity: '重度-极重度',
        includes: ['物理治疗', '作业治疗', '言语治疗', '护理康复'],
        goals: ['功能维持', '生活完全依赖', '专业全面护理']
    },
    '5级': {
        duration: '18-24个月',
        intensity: '极重度',
        includes: ['被动康复', '护理康复', '感官刺激', '呼吸管理'],
        goals: ['生命体征维持', '预防并发症', '家庭护理培训']
    },
    '5级+（最小意识）': {
        duration: '18-24个月',
        intensity: '极重度',
        includes: ['被动康复', '护理康复', '感官刺激', '意识促进'],
        goals: ['意识状态改善', '生命体征稳定', '并发症预防']
    },
    '6级（植物状态）': {
        duration: '24个月以上',
        intensity: '极重度',
        includes: ['生命支持', '被动康复', '护理康复', '并发症管理'],
        goals: ['生命体征维持', '预防感染', '家庭护理指导']
    }
};

/**
 * 生成评估报告（严格遵循Excel规则）
 * @param {Object} patientData - 患者数据
 * @param {Object} assessmentData - 评估数据
 * @returns {Object} 完整报告
 */
function generateReport(patientData, assessmentData) {
    const timestamp = new Date().getTime();
    const reportId = `REP_${timestamp}`;
    
    console.log('🧾 开始生成Excel严格报告...');
    
    // 构造完整的评估数据
    const completeAssessmentData = {
        consciousness: patientData.assessmentType || '清醒',
        functionScores: assessmentData.details ? 
            assessmentData.details.reduce((scores, item) => {
                scores[item.category || 'default'] = item.score;
                return scores;
            }, {}) : {},
        patientInfo: patientData
    };
    
    // 使用Excel严格定价模型计算价格
    const priceResult = pricingModel.calculateFinalPrice(completeAssessmentData);
    
    // 获取康复方案
    const rehabPlan = REHAB_PLANS[priceResult.mrsLevel] || REHAB_PLANS['2级'];
    
    return {
        reportId,
        patientInfo: {
            name: patientData.name || '未填写',
            gender: patientData.gender || '未填写',
            age: patientData.age || '未填写',
            strokeType: patientData.strokeType || '未填写',
            paralysisSide: patientData.paralysisSide || '未填写',
            assessmentType: patientData.assessmentType || '清醒状态'
        },
        assessmentResult: {
            mrsLevel: priceResult.mrsLevel,
            score: assessmentData.totalScore || 0,
            date: new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString(),
            details: assessmentData.details || []
        },
        priceInfo: {
            mrsLevel: priceResult.mrsLevel,
            basePrice: priceResult.basePrice,
            finalPrice: priceResult.finalPrice,
            finalPriceDisplay: priceResult.finalPriceDisplay,
            breakdown: {
                baseAmount: priceResult.basePrice,
                neuralCoeff: priceResult.coefficients.neuralDamage,
                basicCoeff: priceResult.coefficients.bodyBasic,
                functionCoeff: priceResult.coefficients.bodyFunction,
                illnessCoeff: priceResult.coefficients.illness,
                ageSupportCoeff: priceResult.coefficients.ageSupport,
                totalDifficultyCoeff: priceResult.coefficients.totalDifficulty
            },
            paymentMethods: ['医保支付', '自费支付', '商业保险']
        },
        rehabilitationPlan: rehabPlan,
        recommendations: generateRecommendations(priceResult.mrsLevel),
        isCompleted: true,
        createdAt: new Date().toISOString()
    };
}

/**
 * 生成康复建议（基于MRS分级）
 */
function generateRecommendations(mrsLevel) {
    const baseRecommendations = [
        '定期复查评估',
        '坚持康复训练',
        '注意营养均衡',
        '家属参与护理'
    ];
    
    // 根据MRS分级添加专门建议
    if (mrsLevel.includes('0-1级') || mrsLevel === '2级') {
        baseRecommendations.push('积极参与社会活动');
        baseRecommendations.push('预防二次中风');
    } else if (mrsLevel.includes('3级') || mrsLevel.includes('4级')) {
        baseRecommendations.push('加强家庭康复训练');
        baseRecommendations.push('定期专业康复指导');
    } else if (mrsLevel.includes('5级') || mrsLevel.includes('6级')) {
        baseRecommendations.push('需要专业护理支持');
        baseRecommendations.push('建议家庭环境改造');
        baseRecommendations.push('预防并发症管理');
    }
    
    return baseRecommendations;
}

/**
 * 保存报告到本地存储
 */
function saveReportToStorage(report) {
    try {
        const existingReports = wx.getStorageSync('strokeReports') || [];
        existingReports.unshift(report); // 新报告放在最前面
        
        wx.setStorageSync('strokeReports', existingReports);
        return true;
    } catch (error) {
        console.error('保存报告失败:', error);
        return false;
    }
}

/**
 * 从本地存储获取所有报告
 */
function getAllReports() {
    try {
        return wx.getStorageSync('strokeReports') || [];
    } catch (error) {
        console.error('获取报告失败:', error);
        return [];
    }
}

/**
 * 根据ID获取单个报告
 */
function getReportById(reportId) {
    const reports = getAllReports();
    return reports.find(report => report.reportId === reportId);
}

module.exports = {
    generateReport,
    saveReportToStorage,
    getAllReports,
    getReportById
};