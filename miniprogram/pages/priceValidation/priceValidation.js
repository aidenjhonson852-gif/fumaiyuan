// priceValidation页面逻辑
Page({
  data: {
    priceData: null,
    validationResults: [],
    isLoading: false
  },

  onLoad: function(options) {
    console.log('priceValidation页面加载');
    this.loadPriceData();
  },

  loadPriceData: function() {
    this.setData({ isLoading: true });
    
    // 模拟加载价格数据
    setTimeout(() => {
      const mockData = {
        basePrice: 1500,
        discount: 200,
        finalPrice: 1300,
        items: [
          { name: '基础评估', price: 500, valid: true },
          { name: '神经评估', price: 400, valid: true },
          { name: '功能评估', price: 600, valid: true }
        ]
      };
      
      this.setData({
        priceData: mockData,
        validationResults: this.validatePriceData(mockData),
        isLoading: false
      });
    }, 1000);
  },

  validatePriceData: function(data) {
    const results = [];
    
    // 验证基础价格
    if (data.basePrice > 0) {
      results.push({
        type: '基础价格',
        status: '通过',
        message: '基础价格设置正确',
        valid: true
      });
    } else {
      results.push({
        type: '基础价格',
        status: '失败',
        message: '基础价格不能为0或负数',
        valid: false
      });
    }

    // 验证折扣
    if (data.discount >= 0 && data.discount <= data.basePrice) {
      results.push({
        type: '折扣金额',
        status: '通过',
        message: '折扣金额设置合理',
        valid: true
      });
    } else {
      results.push({
        type: '折扣金额',
        status: '失败',
        message: '折扣金额超出合理范围',
        valid: false
      });
    }

    // 验证最终价格
    if (data.finalPrice === data.basePrice - data.discount) {
      results.push({
        type: '最终价格',
        status: '通过',
        message: '价格计算正确',
        valid: true
      });
    } else {
      results.push({
        type: '最终价格',
        status: '失败',
        message: '价格计算错误',
        valid: false
      });
    }

    // 验证各项服务价格
    data.items.forEach((item, index) => {
      if (item.price > 0) {
        results.push({
          type: item.name,
          status: '通过',
          message: `${item.name}价格设置正确`,
          valid: true
        });
      } else {
        results.push({
          type: item.name,
          status: '失败',
          message: `${item.name}价格不能为0或负数`,
          valid: false
        });
      }
    });

    return results;
  },

  revalidate: function() {
    if (this.data.priceData) {
      const newResults = this.validatePriceData(this.data.priceData);
      this.setData({ validationResults: newResults });
      wx.showToast({
        title: '重新验证完成',
        icon: 'success'
      });
    }
  },

  exportReport: function() {
    wx.showModal({
      title: '导出报告',
      content: '是否导出价格验证报告？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '报告导出成功',
            icon: 'success'
          });
        }
      }
    });
  },

  goBack: function() {
    wx.navigateBack();
  }
})