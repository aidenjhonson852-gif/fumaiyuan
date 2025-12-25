Page({
  data: {
    currentTime: new Date().toLocaleString(),
    status: '页面已加载'
  },

  onLoad() {
    console.log('testData页面加载成功')
    console.log('当前环境ID:', wx.cloud ? '已初始化' : '未初始化')
  },

  testQuery() {
    console.log('开始测试数据库查询...')
    
    // 测试云开发是否可用
    if (!wx.cloud) {
      console.error('wx.cloud 未定义')
      wx.showToast({
        title: '云开发不可用',
        icon: 'error'
      })
      return
    }
    
    // 初始化云开发
    wx.cloud.init({
      env: 'cloudbase-8ggqq11hf1652a05',
      traceUser: true
    })
    
    // 测试数据库连接
    const db = wx.cloud.database()
    
    db.collection('base_prizes')
      .count()
      .then(res => {
        console.log('数据库连接成功，记录数:', res.total)
        wx.showToast({
          title: `成功！共${res.total}条记录`,
          icon: 'success'
        })
      })
      .catch(err => {
        console.error('数据库查询失败:', err)
        wx.showToast({
          title: '查询失败',
          icon: 'error'
        })
      })
  }
})