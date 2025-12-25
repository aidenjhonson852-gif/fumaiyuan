// 本地历史记录页面
Page({
  data: {
    historyList: [],
    activeTab: 'all', // all, reports, drafts
    filteredList: [],
    totalCount: 0,
    reportCount: 0,
    draftCount: 0
  },

  onLoad: function() {
    this.loadHistory();
  },

  // 返回上一页
  goBack: function() {
    wx.navigateBack();
  },

  onShow: function() {
    this.loadHistory();
  },

  // 加载历史记录
  loadHistory: function() {
    wx.showLoading({ title: '加载历史记录...' });
    
    try {
      // 获取新的assessmentReports数据
      const assessmentReports = wx.getStorageSync('assessmentReports') || [];
      console.log('从本地存储加载的报告数据:', assessmentReports);
      
      // 格式化报告数据用于显示
      const formattedReports = assessmentReports.map((report, index) => {
        const patientInfo = report.patientInfo || {};
        const pricingResult = report.pricingResult || {};
        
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
        
        return {
          id: index,
          patientName: patientInfo.patientName || '未命名患者',
          gender: patientInfo.gender || '未知',
          age: age,
          strokeType: patientInfo.strokeType || '未知类型',
          paralysisRange: patientInfo.paralysisRange || '未知范围',
          totalPrice: pricingResult.totalPriceFormatted || pricingResult.finalPriceFormatted || '¥0',
          reportDate: report.generateTime || new Date().toLocaleString(),
          mrsLevel: pricingResult.mrsLevel || pricingResult.mrs_grade || '未分级',
          // 保存完整数据用于详情查看
          fullData: report
        };
      });
      
      console.log('格式化后的报告列表:', formattedReports);
      
      this.setData({
        historyList: formattedReports,
        filteredList: formattedReports,
        loading: false,
        hasReports: formattedReports.length > 0
      });
      
      wx.hideLoading();
    } catch (error) {
      console.error('加载历史记录失败:', error);
      wx.hideLoading();
      wx.showToast({
        title: '加载失败',
        icon: 'error',
        duration: 2000
      });
    }
  },

  // 查看报告详情
  viewReportDetail: function(e) {
    const index = e.currentTarget.dataset.index;
    const report = this.data.filteredList[index];
    
    if (report && report.fullData) {
      try {
        // 将报告数据转换为JSON字符串并编码
        const reportDataStr = JSON.stringify(report.fullData);
        const encodedData = encodeURIComponent(reportDataStr);
        
        console.log('跳转到报告详情，报告ID:', report.fullData.reportId);
        
        wx.navigateTo({
          url: `/pages/report/report?data=${encodedData}`,
          success: () => {
            console.log('成功跳转到报告详情页面');
          },
          fail: (err) => {
            console.error('跳转报告详情失败:', err);
            wx.showToast({
              title: '跳转失败',
              icon: 'none'
            });
          }
        });
      } catch (error) {
        console.error('准备报告数据失败:', error);
        wx.showToast({
          title: '数据错误',
          icon: 'error'
        });
      }
    } else {
      wx.showToast({
        title: '报告数据不存在',
        icon: 'none'
      });
    }
  },

  // 删除报告
  deleteReport: function(e) {
    const index = e.currentTarget.dataset.index;
    const report = this.data.filteredList[index];
    
    if (!report) return;
    
    const self = this;
    
    wx.showModal({
      title: '确认删除',
      content: `确定要删除 ${report.patientName} 的报告吗？`,
      success: function(res) {
        if (res.confirm) {
          try {
            const assessmentReports = wx.getStorageSync('assessmentReports') || [];
            
            // 根据索引删除对应的完整报告
            const originalIndex = assessmentReports.findIndex(r => 
              r.patientInfo?.patientName === report.patientName && 
              r.generateTime === report.reportDate
            );
            
            if (originalIndex !== -1) {
              assessmentReports.splice(originalIndex, 1);
              wx.setStorageSync('assessmentReports', assessmentReports);
              
              wx.showToast({
                title: '删除成功',
                icon: 'success',
                duration: 1500
              });
              
              // 重新加载列表
              setTimeout(() => {
                self.loadHistory();
              }, 1500);
            } else {
              wx.showToast({
                title: '未找到要删除的报告',
                icon: 'none'
              });
            }
          } catch (error) {
            console.error('删除报告失败:', error);
            wx.showToast({
              title: '删除失败',
              icon: 'error',
              duration: 2000
            });
          }
        }
      }
    });
  },

  // 切换标签
  onTabChange: function(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ activeTab: tab });
    this.filterHistory(tab);
  },

  // 过滤历史记录
  filterHistory: function(tab) {
    const { historyList } = this.data;
    let filtered = historyList;

    if (tab === 'reports') {
      filtered = historyList.filter(item => !item.is_draft);
    } else if (tab === 'drafts') {
      filtered = historyList.filter(item => item.is_draft);
    }

    this.setData({ 
      filteredList: filtered,
      activeTab: tab
    });
  },

  // 查看详情
  onViewDetail: function(e) {
    const item = e.currentTarget.dataset.item;
    
    // 将数据保存到全局，然后跳转到详情页面
    const app = getApp();
    app.globalData.currentHistoryItem = item;
    
    wx.navigateTo({
      url: '/pages/history-detail/history-detail'
    });
  },

  // 删除记录
  onDelete: function(e) {
    const item = e.currentTarget.dataset.item;
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这条记录吗？',
      success: (res) => {
        if (res.confirm) {
          this.deleteItem(item);
        }
      }
    });
  },

  // 执行删除
  deleteItem: function(item) {
    try {
      // 从历史记录中删除
      let history = wx.getStorageSync('pricingHistory') || [];
      history = history.filter(h => h.id !== item.id);
      wx.setStorageSync('pricingHistory', history);

      // 如果是单独存储的报告或草稿，也要删除
      if (item.is_draft) {
        wx.removeStorageSync('pricingDraft');
      } else {
        wx.removeStorageSync('pricingReport');
      }

      this.loadHistory(); // 重新加载并更新计数
      wx.showToast({
        title: '删除成功',
        icon: 'success'
      });
    } catch (error) {
      console.error('删除失败:', error);
      wx.showToast({
        title: '删除失败',
        icon: 'none'
      });
    }
  },

  // 清空所有记录
  onClearAll: function() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有本地记录吗？此操作不可恢复。',
      success: (res) => {
        if (res.confirm) {
          try {
            wx.removeStorageSync('pricingHistory');
            wx.removeStorageSync('pricingReport');
            wx.removeStorageSync('pricingDraft');
            
            this.setData({
              historyList: [],
              filteredList: [],
              totalCount: 0,
              reportCount: 0,
              draftCount: 0
            });
            
            wx.showToast({
              title: '清空成功',
              icon: 'success'
            });
          } catch (error) {
            console.error('清空失败:', error);
            wx.showToast({
              title: '清空失败',
              icon: 'none'
            });
          }
        }
      }
    });
  }
});