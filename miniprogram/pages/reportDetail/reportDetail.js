// pages/reportDetail/reportDetail.js
Page({
  data: {
    reportId: '',
    report: null,
    loading: true,
    
    // 标签页
    activeTab: 'overview',
    tabs: [
      { key: 'overview', name: '概览' },
      { key: 'assessment', name: '评估详情' },
      { key: 'pricing', name: '定价明细' },
      { key: 'recommendation', name: '康复建议' }
    ]
  },

  onLoad(options) {
    this.setData({ 
      reportId: options.id,
      loading: true 
    });
    this.loadReportDetail();
  },

  onShow() {
    // 页面显示时刷新数据
    if (this.data.reportId && !this.data.report) {
      this.loadReportDetail();
    }
  },

  // 加载报告详情
  async loadReportDetail() {
    try {
      const result = await wx.cloud.callFunction({
        name: 'getReportDetail',
        data: { reportId: this.data.reportId }
      });
      
      if (result.result.success) {
        this.setData({
          report: result.result.data.report,
          loading: false
        });
      } else {
        throw new Error(result.result.error);
      }
      
    } catch (error) {
      console.error('加载报告详情失败:', error);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
      this.setData({ loading: false });
    }
  },

  // 切换标签页
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ activeTab: tab });
  },

  // 计算年龄
  calculateAge(birthDate) {
    if (!birthDate) return 0;
    const birth = new Date(birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  },

  // 格式化日期
  formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
  },

  // 格式化价格
  formatPrice(price) {
    if (!price) return '0';
    return parseFloat(price).toLocaleString('zh-CN');
  },

  // 格式化评估数据
  formatAssessmentData(assessmentData) {
    if (!assessmentData) return [];
    
    try {
      const data = typeof assessmentData === 'string' 
        ? JSON.parse(assessmentData) 
        : assessmentData;
      
      return Object.entries(data).map(([key, value]) => ({
        key,
        label: this.getAssessmentLabel(key),
        value: this.formatAssessmentValue(key, value)
      }));
    } catch (error) {
      console.error('格式化评估数据失败:', error);
      return [];
    }
  },

  // 获取评估项标签
  getAssessmentLabel(key) {
    const labelMap = {
      'motorFunction': '运动功能',
      'sensoryFunction': '感觉功能',
      'cognitiveFunction': '认知功能',
      'speechFunction': '言语功能',
      'balanceFunction': '平衡功能',
      'coordinationFunction': '协调功能',
      'muscleStrength': '肌力',
      'jointRange': '关节活动度',
      'dailyLiving': '日常生活能力',
      'walkingAbility': '行走能力',
      'upperLimbFunction': '上肢功能',
      'lowerLimbFunction': '下肢功能'
    };
    
    return labelMap[key] || key;
  },

  // 格式化评估值
  formatAssessmentValue(key, value) {
    if (typeof value === 'number') {
      return `${value}分`;
    }
    return value || '无数据';
  },

  // 获取康复建议
  getRecommendations() {
    const report = this.data.report;
    if (!report) return [];
    
    const recommendations = [
      '根据MRS分级制定个性化康复计划',
      '重点关注神经功能恢复训练',
      '加强日常生活能力训练',
      '定期评估康复效果并调整方案'
    ];
    
    // 根据卒中类型添加建议
    if (report.stroke_type === '出血型') {
      recommendations.push('注意血压控制，避免再次出血');
    } else if (report.stroke_type === '缺血型') {
      recommendations.push('加强抗凝治疗，预防血栓形成');
    }
    
    // 根据偏瘫范围添加建议
    if (report.paralysis_range?.includes('左侧')) {
      recommendations.push('加强右侧肢体代偿功能训练');
    } else if (report.paralysis_range?.includes('右侧')) {
      recommendations.push('加强左侧肢体代偿功能训练');
    }
    
    return recommendations;
  },

  // 获取康复目标
  getGoals() {
    const report = this.data.report;
    if (!report) return [];
    
    const goals = [
      '提高日常生活自理能力',
      '改善运动功能和协调性',
      '增强认知和言语功能',
      '预防并发症和二次卒中'
    ];
    
    // 根据MRS分级调整目标
    const mrsGrade = report.mrs_grade;
    if (mrsGrade === '0-1级' || mrsGrade === '1级') {
      goals.push('实现完全独立生活');
    } else if (mrsGrade === '2级') {
      goals.push('达到基本生活自理');
    } else if (mrsGrade === '3级') {
      goals.push('实现部分生活自理');
    } else {
      goals.push('维持现有功能，防止恶化');
    }
    
    return goals;
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  },

  // 分享报告
  onShare() {
    wx.showActionSheet({
      itemList: ['分享给好友', '生成分享图片', '复制链接'],
      success: (res) => {
        switch (res.tapIndex) {
          case 0:
            this.shareToFriend();
            break;
          case 1:
            this.generateShareImage();
            break;
          case 2:
            this.copyLink();
            break;
        }
      }
    });
  },

  // 分享给好友
  shareToFriend() {
    wx.showShareMenu({
      withShareTicket: true
    });
  },

  // 生成分享图片
  async generateShareImage() {
    wx.showLoading({ title: '生成图片中...' });
    
    try {
      // 这里可以调用云函数生成分享图片
      // const result = await wx.cloud.callFunction({
      //   name: 'generateReportShareImage',
      //   data: { reportId: this.data.reportId }
      // });
      
      wx.hideLoading();
      
      // 预览图片
      wx.previewImage({
        urls: ['/images/share_cover.jpg'] // 临时使用默认图片
      });
      
    } catch (error) {
      wx.hideLoading();
      wx.showToast({
        title: '生成失败',
        icon: 'none'
      });
    }
  },

  // 复制链接
  copyLink() {
    const link = `${getApp().globalData.appBaseUrl}/pages/reportDetail/reportDetail?id=${this.data.reportId}`;
    
    wx.setClipboardData({
      data: link,
      success: () => {
        wx.showToast({
          title: '链接已复制',
          icon: 'success'
        });
      }
    });
  },

  // 导出报告
  onExport() {
    wx.showActionSheet({
      itemList: ['导出为PDF', '导出为Excel', '导出为Word'],
      success: async (res) => {
        const exportType = ['pdf', 'excel', 'word'][res.tapIndex];
        
        wx.showLoading({ title: '导出中...' });
        
        try {
          // 这里可以调用云函数导出报告
          // const result = await wx.cloud.callFunction({
          //   name: 'exportReport',
          //   data: { reportId: this.data.reportId, exportType }
          // });
          
          wx.hideLoading();
          
          // 下载文件
          // wx.downloadFile({
          //   url: result.data.fileUrl,
          //   success: (downloadRes) => {
          //     wx.openDocument({
          //       filePath: downloadRes.tempFilePath
          //     });
          //   }
          // });
          
          wx.showToast({
            title: '导出功能开发中',
            icon: 'none'
          });
          
        } catch (error) {
          wx.hideLoading();
          wx.showToast({
            title: '导出失败',
            icon: 'none'
          });
        }
      }
    });
  },

  // 打印报告
  onPrint() {
    wx.showToast({
      title: '打印功能开发中',
      icon: 'none'
    });
  },

  // 保存到相册
  onSave() {
    wx.showToast({
      title: '保存功能开发中',
      icon: 'none'
    });
  },

  // 重新加载
  retryLoad() {
    this.setData({ loading: true });
    this.loadReportDetail();
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {
    return {
      title: `${this.data.report?.patient_name || '患者'}的脑卒中康复评估报告`,
      path: `/pages/reportDetail/reportDetail?id=${this.data.reportId}`,
      imageUrl: '/images/share_cover.jpg'
    };
  }
})