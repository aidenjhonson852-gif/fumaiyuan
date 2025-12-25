// pages/assessment/result.js
const mrsLevelGuide = require('../../utils/mrsLevelGuide.js');
Page({
  data: {
    assessmentId: '',
    completionTime: '',
    diseaseAgeCoefficient: 0.9,
    ageSupportCoefficient: 1,
    rehabDifficultyCoefficient: 1.25,
    mrsLevel: '2级',
    basePrice: 59800,
    finalPrice: 74750
  },

  onLoad: function (options) {
    // 获取传递过来的评估数据
    if (options.assessmentData) {
      try {
        const assessmentData = JSON.parse(decodeURIComponent(options.assessmentData));
        console.log('接收到的评估数据:', assessmentData);
        
        this.setData({
          assessmentId: assessmentData.assessmentId || this.generateAssessmentId(),
          completionTime: assessmentData.completionTime || this.getCurrentTime(),
          mrsLevel: assessmentData.mrsLevel || '2级',
          basePrice: assessmentData.basePrice || 59800,
          fdcCoefficient: assessmentData.fdcCoefficient || 1.0,
          tdcCoefficient: assessmentData.tdcCoefficient || 1.0,
          cdcCoefficient: assessmentData.cdcCoefficient || 1.0,
          finalPrice: assessmentData.finalPrice || 59800
        });
      } catch (error) {
        console.error('解析评估数据失败:', error);
        this.setData({
          assessmentId: this.generateAssessmentId(),
          completionTime: this.getCurrentTime()
        });
      }
    } else {
      // 如果没有传递数据，使用默认值
      this.setData({
        assessmentId: this.generateAssessmentId(),
        completionTime: this.getCurrentTime()
      });
    }
  },

  // 获取MRS分级说明
  getMRSDescription: function(mrsLevel) {
    const guide = mrsLevelGuide.getBasePriceGuide(mrsLevel);
    return guide.description || '标准分级';
  },

  // 生成评估ID
  generateAssessmentId: function() {
    return 'AS' + Date.now().toString().slice(-8);
  },

  // 获取当前时间
  getCurrentTime: function() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  },

  // 保存报告
  saveReport: function() {
    wx.showLoading({
      title: '保存中...'
    });

    // 模拟保存操作
    setTimeout(() => {
      wx.hideLoading();
      
      // 保存到本地存储
      const reportData = {
        assessmentId: this.data.assessmentId,
        completionTime: this.data.completionTime,
        diseaseAgeCoefficient: this.data.diseaseAgeCoefficient,
        ageSupportCoefficient: this.data.ageSupportCoefficient,
        rehabDifficultyCoefficient: this.data.rehabDifficultyCoefficient,
        mrsLevel: this.data.mrsLevel,
        basePrice: this.data.basePrice,
        finalPrice: this.data.finalPrice,
        saveTime: this.getCurrentTime()
      };

      // 获取已保存的报告列表
      let savedReports = wx.getStorageSync('savedReports') || [];
      savedReports.unshift(reportData);
      
      // 最多保存20份报告
      if (savedReports.length > 20) {
        savedReports = savedReports.slice(0, 20);
      }
      
      wx.setStorageSync('savedReports', savedReports);

      wx.showToast({
        title: '保存成功',
        icon: 'success',
        duration: 2000
      });
    }, 1500);
  },

  // 分享结果
  shareResult: function() {
    const shareData = {
      title: '脑卒中康复评估结果',
      desc: `评估完成，康复费用：¥${this.data.finalPrice}`,
      path: `/pages/assessment/result?assessmentData=${encodeURIComponent(JSON.stringify({
        assessmentId: this.data.assessmentId,
        completionTime: this.data.completionTime,
        finalPrice: this.data.finalPrice
      }))}`
    };

    wx.showActionSheet({
      itemList: ['分享给微信好友', '生成分享图片'],
      success: (res) => {
        if (res.tapIndex === 0) {
          // 分享给微信好友
          this.onShareAppMessage();
        } else if (res.tapIndex === 1) {
          // 生成分享图片
          this.generateShareImage();
        }
      }
    });
  },

  // 重新评估
  startNewAssessment: function() {
    wx.showModal({
      title: '确认重新评估',
      content: '确定要开始新的评估吗？当前结果将被保存。',
      success: (res) => {
        if (res.confirm) {
          // 清除评估缓存
          wx.removeStorageSync('assessmentData');
          
          // 跳转到评估页面
          wx.redirectTo({
            url: '/pages/assessment/index'
          });
        }
      }
    });
  },

  // 生成分享图片
  generateShareImage: function() {
    wx.showLoading({
      title: '生成图片中...'
    });

    // 模拟生成分享图片
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({
        title: '图片已保存到相册',
        icon: 'success',
        duration: 2000
      });
    }, 2000);
  },

  // 分享给朋友
  onShareAppMessage: function() {
    return {
      title: '脑卒中康复评估结果',
      desc: `评估完成，康复费用：¥${this.data.finalPrice}`,
      path: `/pages/assessment/result?assessmentData=${encodeURIComponent(JSON.stringify({
        assessmentId: this.data.assessmentId,
        completionTime: this.data.completionTime,
        finalPrice: this.data.finalPrice
      }))}`,
      imageUrl: '/images/share-result.png'
    };
  },

  // 返回首页
  goToHome: function() {
    wx.switchTab({
      url: '/pages/index/index'
    });
  }
});