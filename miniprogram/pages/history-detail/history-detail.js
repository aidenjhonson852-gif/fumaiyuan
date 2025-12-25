// 历史记录详情页面
Page({
  data: {
    historyItem: null,
    loading: true
  },

  onLoad: function(options) {
    const app = getApp();
    const historyItem = app.globalData.currentHistoryItem;
    
    if (historyItem) {
      this.setData({
        historyItem: historyItem,
        loading: false
      });
    } else {
      this.setData({
        loading: false
      });
      wx.showToast({
        title: '数据不存在',
        icon: 'none'
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }
  },

  // 返回上一页
  goBack: function() {
    wx.navigateBack();
  },

  // 复制内容
  copyContent: function() {
    const item = this.data.historyItem;
    if (!item) return;

    const text = `脑卒中康复评估报告
    
患者信息：
姓名：${item.patient_name}
性别：${item.gender}
出生日期：${item.birth_date}
评估日期：${item.assessment_date}

病情信息：
卒中类型：${item.stroke_type}
瘫痪范围：${item.paralysis_range}
意识状态：${item.consciousness_state}

定价结果：
最终价格：¥${item.final_price}
基础价格：¥${item.base_price}
MRS分级：${item.mrs_grade}
年龄系数：${item.age_coefficient}
卒中系数：${item.stroke_coefficient}
功能系数：${item.function_coefficient}

保存时间：${item.savedAt}
记录类型：${item.is_draft ? '草稿' : '正式报告'}
`;

    wx.setClipboardData({
      data: text,
      success: () => {
        wx.showToast({
          title: '已复制到剪贴板',
          icon: 'success'
        });
      }
    });
  },

  // 删除记录
  deleteRecord: function() {
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这条记录吗？此操作不可恢复。',
      success: (res) => {
        if (res.confirm) {
          const item = this.data.historyItem;
          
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

            wx.showToast({
              title: '删除成功',
              icon: 'success'
            });

            setTimeout(() => {
              wx.navigateBack();
            }, 1500);
          } catch (error) {
            console.error('删除失败:', error);
            wx.showToast({
              title: '删除失败',
              icon: 'none'
            });
          }
        }
      }
    });
  }
});