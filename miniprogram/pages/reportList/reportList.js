// 报告列表页面 - 优化版
Page({
  data: {
    reportList: [],
    reportCount: 0,
    loading: false,
    refreshing: false
  },

  onLoad() {
    this.loadReports();
  },

  onShow() {
    this.loadReports();
  },

  // 加载报告列表
  loadReports() {
    this.setData({ loading: true });
    
    // 模拟数据 - 实际应该调用云函数
    const mockReports = [
      {
        id: '1',
        patientName: '张先生',
        assessmentDate: '2025-12-21',
        assessmentDateFormatted: '2025-12-21',
        finalPrice: 53820,
        finalPriceFormatted: '53,820',
        mrsGrade: '2级',
        mrsLevel: '2级',
        mrsGradeDisplay: '2级',
        gender: '男',
        age: 2,
        strokeType: '缺血型',
        paralysisRange: '左侧偏瘫',
        consciousnessState: '清醒'
      },
      {
        id: '2',
        patientName: '李女士',
        assessmentDate: '2025-12-20',
        assessmentDateFormatted: '2025-12-20',
        finalPrice: 65800,
        finalPriceFormatted: '65,800',
        mrsGrade: '3级(轻)',
        mrsLevel: '3级',
        mrsGradeDisplay: '3级(轻)',
        gender: '女',
        age: 45,
        strokeType: '出血型',
        paralysisRange: '右侧偏瘫',
        consciousnessState: '清醒'
      },
      {
        id: '3',
        patientName: '王先生',
        assessmentDate: '2025-12-19',
        assessmentDateFormatted: '2025-12-19',
        finalPrice: 72800,
        finalPriceFormatted: '72,800',
        mrsGrade: '4级(重)',
        mrsLevel: '4级',
        mrsGradeDisplay: '4级(重)',
        gender: '男',
        age: 68,
        strokeType: '混合型',
        paralysisRange: '双侧瘫痪',
        consciousnessState: '模糊'
      }
    ];
    
    setTimeout(() => {
      this.setData({
        reportList: mockReports,
        reportCount: mockReports.length,
        loading: false,
        refreshing: false
      });
    }, 1000);
  },

  // 下拉刷新
  onRefresh() {
    this.setData({ refreshing: true });
    this.loadReports();
  },

  // 开始新的评估
  startNewAssessment() {
    wx.navigateTo({
      url: '/pages/patient-info/patient-info'
    });
  },

  // 查看报告详情
  viewReportDetail(e) {
    const reportId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/reportDetail/reportDetail?id=${reportId}`
    });
  },

  // 分享报告
  shareReport(e) {
    const reportId = e.currentTarget.dataset.id;
    wx.showToast({
      title: '分享功能开发中',
      icon: 'none'
    });
  },

  // 导出报告
  exportReport(e) {
    const reportId = e.currentTarget.dataset.id;
    wx.showActionSheet({
      itemList: ['导出为PDF', '导出为Excel'],
      success: (res) => {
        const type = ['PDF', 'Excel'][res.tapIndex];
        wx.showToast({
          title: `导出${type}成功`,
          icon: 'success'
        });
      }
    });
  },

  // 删除报告
  deleteReport(e) {
    const reportId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这份报告吗？删除后无法恢复',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '报告已删除',
            icon: 'success'
          });
          
          // 从列表中移除
          const newList = this.data.reportList.filter(
            item => item.id !== reportId
          );
          
          this.setData({
            reportList: newList,
            reportCount: newList.length
          });
        }
      }
    });
  },

  // 返回首页
  goToHome() {
    wx.switchTab({
      url: '/pages/index/index'
    });
  },

  onShareAppMessage() {
    return {
      title: '脑卒中康复评估报告',
      path: '/pages/reportList/reportList'
    };
  }
})