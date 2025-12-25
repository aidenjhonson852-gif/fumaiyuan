Page({
  data: {
    report: null,
    loading: true
  },
  
  onLoad: function(options) {
    console.log('报告详情页面加载，参数:', options);
    
    // 从参数或存储中获取报告数据
    if (options.id) {
      this.loadReportById(options.id);
    } else {
      // 如果没有ID，尝试从存储中获取最新报告
      this.loadLatestReport();
    }
  },
  
  loadReportById: function(id) {
    try {
      const reports = wx.getStorageSync('reports') || [];
      const report = reports.find(r => r.id == id);
      
      if (report) {
        this.setData({
          report: report,
          loading: false
        });
      } else {
        this.showError('报告不存在');
      }
    } catch (error) {
      console.error('加载报告失败:', error);
      this.showError('加载报告失败');
    }
  },
  
  loadLatestReport: function() {
    try {
      const reports = wx.getStorageSync('reports') || [];
      if (reports.length > 0) {
        this.setData({
          report: reports[0],
          loading: false
        });
      } else {
        this.showError('暂无报告');
      }
    } catch (error) {
      this.showError('加载报告失败');
    }
  },
  
  showError: function(message) {
    wx.showToast({
      title: message,
      icon: 'none'
    });
    
    setTimeout(() => {
      wx.navigateBack();
    }, 2000);
  },
  
  onShareAppMessage: function() {
    return {
      title: '脑卒中康复评估报告',
      path: '/pages/report/report'
    };
  }
});