// 临时测试数据
const TEST_RESULT_DATA = {
  success: true,
  data: {
    assessmentId: "ASS20251205001",
    mrsLevel: "3级（重）",
    basePrice: 79800,
    fdcCoefficient: 1.23,
    tdcCoefficient: 1.35,
    cdcCoefficient: 1.12,
    totalPrice: 154632,
    breakdown: {
      neurologicalCoefficient: 1.2,
      bodyBaseCoefficient: 1.15,
      functionStateCoefficient: 1.4,
      diseaseAgeCoefficient: 1.1,
      ageSupportCoefficient: 1.05
    },
    assessmentData: {
      patientName: "贾宝玉",
      gender: "男",
      birthDate: "1958-11-15",
      strokeType: "出血型",
      paralysisType: "左侧偏瘫",
      onsetDate: "2025-04-07",
      assessmentDate: "2025-12-05",
      consciousness: "清醒",
      walkingAbility: "独立行走，但步态轻微异常",
      familySupport: "支持意愿较弱"
    },
    formulaUsed: "循证定价算法 V2.0（严格遵循Excel逻辑）"
  }
};

// 保存到缓存
wx.setStorageSync('last_assessment_result', TEST_RESULT_DATA.data);