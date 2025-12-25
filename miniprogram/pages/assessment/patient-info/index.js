// pages/assessment/patient-info/index.js
const app = getApp()

Page({
  data: {
    // 患者信息 - 符合脑卒中定价系统标准
    patientInfo: {
      name: '',
      age: '',
      illnessDuration: '',
      familySupport: '',
      familySupportIndex: 0
    },
    
    // 家庭支持情况选项
    familySupportOptions: ['良好', '一般', '较弱', '无'],
    
    // 当前意识状态
    assessmentType: '',
    
    // 表单验证状态
    isFormValid: false
  },

  onLoad(options) {
    // 获取传递的评估类型
    const assessmentType = options.type || '清醒'
    
    this.setData({
      assessmentType
    })
    
    // 设置页面标题
    wx.setNavigationBarTitle({
      title: '患者信息收集'
    })
  },

  // 输入框变化
  onInputChange(e) {
    const field = e.currentTarget.dataset.field
    const value = e.detail.value
    
    this.setData({
      [`patientInfo.${field}`]: value
    }, () => {
      this.validateForm()
    })
  },

  // 单选按钮变化
  onRadioChange(e) {
    const field = e.currentTarget.dataset.field
    const value = e.currentTarget.dataset.value
    
    this.setData({
      [`patientInfo.${field}`]: value
    }, () => {
      this.validateForm()
    })
  },

  // 日期选择变化
  onDateChange(e) {
    const field = e.currentTarget.dataset.field
    const value = e.detail.value
    
    this.setData({
      [`patientInfo.${field}`]: value
    }, () => {
      this.validateForm()
    })
  },

  // 表单验证
  validateForm() {
    const { name, age, illnessDuration, familySupport } = this.data.patientInfo
    
    const isValid = name.trim() && 
                   age && 
                   illnessDuration && 
                   familySupport
    
    this.setData({
      isFormValid: isValid
    })
  },

  // 取消操作
  onCancel() {
    wx.navigateBack()
  },

  // 提交表单
  onSubmit() {
    if (!this.data.isFormValid) {
      wx.showToast({
        title: '请填写所有必填信息',
        icon: 'none'
      })
      return
    }

    // 保存患者信息到全局数据
    app.globalData.patientInfo = this.data.patientInfo
    
    // 根据评估类型跳转到对应的功能评估页面
    const assessmentType = this.data.assessmentType
    let targetPage = ''
    
    switch(assessmentType) {
      case '昏迷/植物状态':
        targetPage = '/pages/comma-assessment/comma-assessment'
        break
      case '模糊状态':
        targetPage = '/pages/confused-assessment/confused-assessment'
        break
      case '微意识状态':
        targetPage = '/pages/micro-awareness-assessment/micro-awareness-assessment'
        break
      case '清醒状态':
      default:
        targetPage = '/pages/assessment/function/index?consciousness=清醒'
        break
    }
    
    wx.navigateTo({
      url: targetPage
    })
  }
})