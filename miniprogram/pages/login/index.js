// 登录页面逻辑
Page({
  data: {
    canIUseGetUserProfile: false
  },

  onLoad: function() {
    // 检查是否支持 getUserProfile
    if (wx.getUserProfile) {
      this.setData({
        canIUseGetUserProfile: true
      })
    }
    
    // 检查之前是否登录过
    this.checkPreviousLogin()
  },

  // 检查之前的登录状态
  checkPreviousLogin: function() {
    try {
      const userInfo = wx.getStorageSync('userInfo')
      if (userInfo) {
        // 已经登录过，跳转到首页
        setTimeout(() => {
          wx.switchTab({
            url: '/pages/assessment/index'
          })
        }, 1000)
      }
    } catch (error) {
      console.error('检查登录状态失败:', error)
    }
  },

  // 微信登录
  onGetUserInfo: function(e) {
    console.log('用户授权信息:', e.detail)
    
    if (e.detail.userInfo) {
      // 用户允许授权
      this.loginSuccess(e.detail.userInfo)
    } else {
      // 用户拒绝授权
      wx.showModal({
        title: '授权提示',
        content: '需要您的授权才能提供个性化服务',
        showCancel: false,
        confirmText: '重新授权'
      })
    }
  },

  // 登录成功处理
  loginSuccess: function(userInfo) {
    // 保存用户信息
    try {
      wx.setStorageSync('userInfo', userInfo)
      wx.setStorageSync('loginTime', new Date().toISOString())
      
      // 生成用户ID
      const userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
      wx.setStorageSync('userId', userId)
      
      // 更新全局数据
      const app = getApp()
      app.globalData.userInfo = userInfo
      app.globalData.userId = userId
      
      // 显示成功提示
      wx.showToast({
        title: '登录成功',
        icon: 'success',
        duration: 1500
      })
      
      // 跳转到首页
      setTimeout(() => {
        wx.switchTab({
          url: '/pages/assessment/index'
        })
      }, 1500)
      
    } catch (error) {
      console.error('保存用户信息失败:', error)
      wx.showToast({
        title: '登录失败，请重试',
        icon: 'error'
      })
    }
  },

  // 游客登录
  onGuestLogin: function() {
    // 生成游客信息
    const guestInfo = {
      nickName: '游客用户',
      avatarUrl: '/images/default-avatar.png',
      isGuest: true
    }
    
    // 生成游客ID
    const guestId = 'guest_' + Date.now()
    
    // 保存游客信息
    try {
      wx.setStorageSync('userInfo', guestInfo)
      wx.setStorageSync('userId', guestId)
      wx.setStorageSync('isGuest', true)
      
      // 更新全局数据
      const app = getApp()
      app.globalData.userInfo = guestInfo
      app.globalData.userId = guestId
      app.globalData.isGuest = true
      
      // 显示提示
      wx.showToast({
        title: '游客模式登录',
        icon: 'success',
        duration: 1500
      })
      
      // 跳转到首页
      setTimeout(() => {
        wx.switchTab({
          url: '/pages/assessment/index'
        })
      }, 1500)
      
    } catch (error) {
      console.error('游客登录失败:', error)
      wx.showToast({
        title: '登录失败，请重试',
        icon: 'error'
      })
    }
  },

  // 查看用户协议
  viewAgreement: function() {
    wx.showModal({
      title: '用户协议',
      content: '本平台致力于为脑卒中患者提供科学、透明的康复评估和定价服务。我们承诺保护用户隐私，所有数据均加密存储。',
      showCancel: false,
      confirmText: '我知道了'
    })
  },

  // 查看隐私政策
  viewPrivacy: function() {
    wx.showModal({
      title: '隐私政策',
      content: '我们严格遵守相关法律法规，对您的个人信息进行加密保护，仅用于康复评估和方案制定，不会用于其他商业用途。',
      showCancel: false,
      confirmText: '我知道了'
    })
  },

  // 分享功能
  onShareAppMessage: function() {
    return {
      title: '脑卒中康复管理平台',
      path: '/pages/login/index',
      imageUrl: '/images/share-login.jpg'
    }
  },

  // 分享到朋友圈
  onShareTimeline: function() {
    return {
      title: '专业脑卒中康复评估平台',
      query: ''
    }
  }
})