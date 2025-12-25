// pages/report/report.js - 完整修复版
Page({
  data: {
    report: null,
    loading: true,
    error: null
  },
  
  onLoad: function(options) {
    console.log('📄 报告页面加载，参数:', options);
    
    // 显示加载状态
    wx.showLoading({
      title: '加载报告中...',
      mask: true
    });
    
    // 从URL参数获取数据
    if (options.data) {
      this.loadFromUrlData(options.data);
    } else if (options.id) {
      this.loadFromLocalStorage(options.id);
    } else {
      this.loadLatestReport();
    }
  },
  
  // 从URL参数加载
  loadFromUrlData: function(urlData) {
    try {
      const reportData = JSON.parse(decodeURIComponent(urlData));
      console.log('✅ 从URL加载报告成功');
      
      this.setData({
        report: this.formatReportData(reportData),
        loading: false,
        error: null
      });
      
      wx.hideLoading();
      
    } catch (error) {
      console.error('❌ 解析URL数据失败:', error);
      this.showError('报告数据格式错误');
    }
  },
  
  // 从本地存储按ID加载
  loadFromLocalStorage: function(id) {
    try {
      const reports = wx.getStorageSync('assessmentReports') || [];
      const report = reports.find(r => r.reportId === id || r.id === id);
      
      if (report) {
        this.setData({
          report: this.formatReportData(report),
          loading: false,
          error: null
        });
        console.log('✅ 从本地存储加载报告成功');
        wx.hideLoading();
      } else {
        this.showError('报告不存在');
      }
    } catch (error) {
      console.error('❌ 加载本地存储失败:', error);
      this.showError('加载报告失败');
    }
  },
  
  // 加载最新报告
  loadLatestReport: function() {
    try {
      const reports = wx.getStorageSync('assessmentReports') || [];
      if (reports.length > 0) {
        this.setData({
          report: this.formatReportData(reports[0]),
          loading: false,
          error: null
        });
        console.log('✅ 加载最新报告成功');
        wx.hideLoading();
      } else {
        this.showError('暂无报告，请先生成报告');
      }
    } catch (error) {
      console.error('❌ 加载最新报告失败:', error);
      this.showError('加载报告失败');
    }
  },
  
  // 格式化报告数据
  formatReportData: function(rawData) {
    const patientInfo = rawData.patientInfo || {};
    const pricingResult = rawData.pricingResult || {};
    const neuralAssessment = rawData.neuralAssessment || {};
    const physicalAssessment = rawData.physicalAssessment || {};
    const functionalAssessment = rawData.functionalAssessment || {};
    
    // 计算年龄
    let age = '未知';
    if (patientInfo.birthDate) {
      try {
        const birthYear = new Date(patientInfo.birthDate).getFullYear();
        const currentYear = new Date().getFullYear();
        age = (currentYear - birthYear) + '岁';
      } catch (error) {
        console.error('计算年龄失败:', error);
        age = '未知';
      }
    }
    
    // 提取MRS级别和系数信息
    const mrsLevel = pricingResult.mrsLevel || pricingResult.mrs_grade || '未分级';
    const basePrice = pricingResult.basePriceFormatted || pricingResult.base_price_formatted || '¥0';
    const finalPrice = pricingResult.finalPriceFormatted || pricingResult.totalPriceFormatted || pricingResult.final_price_formatted || '¥0';
    
    // 关键修复：正确获取意识状态数据
    const consciousness = rawData.consciousness || rawData.consciousnessType || 
                         pricingResult.consciousness || patientInfo.consciousnessType || '未填写';
    
    return {
      // 报告信息
      reportId: rawData.reportId || 'RPT-' + Date.now(),
      generateTime: rawData.generateTime || new Date().toLocaleString('zh-CN'),
      
      // 患者信息
      patientName: patientInfo.patientName || '未填写',
      gender: patientInfo.gender || '未填写',
      birthDate: patientInfo.birthDate || '未填写',
      age: age,
      
      // 评估信息
      strokeType: patientInfo.strokeType || '未填写',
      paralysisRange: patientInfo.paralysisRange || '未填写',
      consciousness: consciousness,
      
      // 定价结果
      mrsLevel: mrsLevel,
      basePrice: basePrice,
      finalPrice: finalPrice,
      
      // 系数
      fdcCoefficient: pricingResult.fdcCoefficient || pricingResult.fdc_coefficient || 1.0,
      tdcCoefficient: pricingResult.tdcCoefficient || pricingResult.tdc_coefficient || 1.0,
      cdcCoefficient: pricingResult.cdcCoefficient || pricingResult.cdc_coefficient || 1.0,
      
      // 详细数据
      details: {
        neural: neuralAssessment,
        physical: physicalAssessment,
        functional: functionalAssessment
      }
    };
  },
  
  // 计算年龄
  calculateAge: function(birthDate) {
    if (!birthDate) return '未知';
    const birth = new Date(birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age + '岁';
  },
  
  // 显示错误
  showError: function(message) {
    wx.hideLoading();
    
    this.setData({
      loading: false,
      error: message
    });
    
    wx.showToast({
      title: message,
      icon: 'none',
      duration: 3000
    });
    
    // 3秒后返回上一页
    setTimeout(() => {
      wx.navigateBack();
    }, 3000);
  },
  
  // 分享报告
  onShareAppMessage: function() {
    return {
      title: '脑卒中康复评估报告',
      path: '/pages/report/report?share=true'
    };
  },
  
  // 返回首页
  returnHome: function() {
    wx.reLaunch({
      url: '/pages/index/index'
    });
  },
  
  // 重新评估
  reEvaluate: function() {
    wx.navigateBack();
  }
});