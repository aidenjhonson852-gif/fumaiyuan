Page({
  // 页面初始数据
  data: {
    assessmentId: "",
    reportTime: "",
    patientInfo: {},
    mrsLevel: "",
    rehabMonths: 0,
    potentialLevel: "",
    potentialText: "",
    recoveryPotential: {
      score: 0,
      level: "",
      difficulty: "",
      factors: {},
      recommendation: ""
    },
    factorPercentages: {},
    potentialColor: "",
    details: {
      finalPriceYuan: 0,
      basePriceYuan: 0,
      periodDiscount: {
        discountAmount: 0,
        rate: 0
      },
      paymentDiscount: {
        discountAmount: 0,
        rate: 0,
        method: ""
      },
      recoveryPotentialAdjustment: {
        adjustmentAmount: 0
      },
      voucherDiscount: {
        amount: 0,
        voucherDiscountYuan: 0
      },
      additionalServiceFee: 0,
      additionalServiceFeeYuan: 0
    },
    voucherInfo: {},
    paymentMethod: "",
    description: "",
    // 预计算的文本变量
    periodDiscountRateText: "",
    periodDiscountAmountText: "",
    paymentDiscountRateText: "",
    paymentDiscountAmountText: "",
    adjustmentAmountText: ""
  },

  // 页面加载时执行
  onLoad(options) {
    // 假设这里是获取数据的逻辑（比如从上个页面传递、或从云数据库获取）
    // 示例：从页面跳转参数中获取数据（实际需根据你的业务逻辑修改）
    const receiveData = JSON.parse(options.data || "{}");
    this.setData({
      assessmentId: receiveData.assessmentId || "REPORT-20251214",
      reportTime: new Date().toLocaleString(),
      patientInfo: receiveData.patientInfo || {
        patientName: "张三",
        age: 55,
        gender: "男",
        rehabStage: "恢复期"
      },
      mrsLevel: receiveData.mrsLevel || "3级",
      rehabMonths: receiveData.rehabMonths || 6,
      potentialLevel: receiveData.potentialLevel || "high",
      potentialText: receiveData.potentialText || "高潜力",
      recoveryPotential: receiveData.recoveryPotential || {
        score: 85,
        level: "高潜力",
        difficulty: "康复难度较低",
        factors: {
          mrsScore: 70
        },
        recommendation: "建议每周进行3次康复训练，每次60分钟"
      },
      factorPercentages: receiveData.factorPercentages || {
        agePercent: "5%",
        genderPercent: "0%",
        stagePercent: "10%"
      },
      potentialColor: receiveData.potentialColor || "#4CAF50",
      details: receiveData.details || {
        finalPriceYuan: 12800.50,
        basePriceYuan: 15000.00,
        periodDiscount: {
          discountAmount: 150000,
          rate: 0.1
        },
        paymentDiscount: {
          discountAmount: 75000,
          rate: 0.05,
          method: "一次性"
        },
        recoveryPotentialAdjustment: {
          adjustmentAmount: -50000
        },
        voucherDiscount: {
          amount: 100000,
          voucherDiscountYuan: 1000.00
        },
        additionalServiceFee: 50000,
        additionalServiceFeeYuan: 500.00
      },
      voucherInfo: receiveData.voucherInfo || {
        code: "REHAB2025"
      },
      paymentMethod: receiveData.paymentMethod || "一次性",
      description: receiveData.description || "6个月基础康复服务"
    });

    // ========== 预计算文本变量（加在这里） ==========
    const details = this.data.details;
    this.setData({
      periodDiscountRateText: `${((1 - details.periodDiscount.rate) * 100).toFixed(0)}%`,
      periodDiscountAmountText: `${(details.periodDiscount.discountAmount / 100).toFixed(2)}`,
      paymentDiscountRateText: `${((1 - details.paymentDiscount.rate) * 100).toFixed(0)}%`,
      paymentDiscountAmountText: `${(details.paymentDiscount.discountAmount / 100).toFixed(2)}`,
      adjustmentAmountText: `${(Math.abs(details.recoveryPotentialAdjustment.adjustmentAmount) / 100).toFixed(2)}`
    });
  },

  // 获取支付方式文本
  getPaymentMethodText(method) {
    const methodMap = {
      "一次性": "一次性",
      "分期": "分3期"
    };
    return methodMap[method] || method;
  },

  // 保存报告
  saveReport() {
    wx.showToast({
      title: "报告已保存",
      icon: "success"
    });
  },

  // 分享报告
  shareReport() {
    wx.showModal({
      title: "分享方案",
      content: "已生成分享链接，可发送给康复顾问",
      showCancel: false
    });
  },

  // 开始新评估
  startNewAssessment() {
    wx.navigateBack({
      delta: 1
    });
  },

  // 联系服务
  contactService() {
    wx.makePhoneCall({
      phoneNumber: "400-123-4567"
    });
  }
});