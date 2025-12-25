const cloud = require('wx-server-sdk')
cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

// 管理员密钥验证函数
function validateAdminToken(adminToken) {
  // 从云函数环境变量获取管理员密钥
  const envAdminToken = process.env.ADMIN_SECRET_KEY
  
  // 如果没有设置环境变量，使用默认的临时密钥
  const validToken = envAdminToken || 'TEMP_INIT_KEY_20251211'
  
  return adminToken === validToken
}

// 初始化基础价格表 - 使用 base_prizes 集合
async function initBasePrices(db) {
  const basePrices = [
    {
      mrsLevel: "0-1级",
      description: "极轻微症状，无功能残疾",
      basePrice: 49800,
      currency: "CNY",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      mrsLevel: "2级",
      description: "轻度残疾，复杂活动受限",
      basePrice: 59800,
      currency: "CNY",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      mrsLevel: "3级（轻）",
      description: "扶杖可行走，手部功能基本保留",
      basePrice: 69800,
      currency: "CNY",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      mrsLevel: "3级（重）",
      description: "扶杖可行走，伴严重失语/忽略",
      basePrice: 79800,
      currency: "CNY",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      mrsLevel: "4级（轻）",
      description: "可独立坐立，站立需辅助",
      basePrice: 99800,
      currency: "CNY",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      mrsLevel: "4级（重）",
      description: "可坐立，伴失语/吞咽障碍",
      basePrice: 119800,
      currency: "CNY",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      mrsLevel: "5级",
      description: "卧床，意识清楚",
      basePrice: 139800,
      currency: "CNY",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      mrsLevel: "5级+（最小意识）",
      description: "卧床，伴严重失语/吞咽障碍",
      basePrice: 199800,
      currency: "CNY",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      mrsLevel: "6级（植物状态）",
      description: "限制性接收",
      basePrice: 249800,
      currency: "CNY",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ]
  
  try {
    console.log('开始初始化基础价格表...')
    
    // ⚠️ 修复：先检查并删除现有数据（不能使用空查询）
    console.log('开始检查现有数据...')
    const existingData = await db.collection('base_prizes').get()
    console.log('现有数据条数:', existingData.data.length)

    if (existingData.data.length > 0) {
      console.log('开始删除现有数据...')
      
      // 逐条删除（安全稳定）
      const deletePromises = existingData.data.map(item => 
        db.collection('base_prizes').doc(item._id).remove()
      )
      
      const deleteResults = await Promise.all(deletePromises)
      console.log('删除现有数据结果:', deleteResults)
      console.log(`成功删除 ${existingData.data.length} 条旧数据`)
    } else {
      console.log('没有现有数据需要删除')
    }
    
    // 批量插入新数据
    console.log('开始插入新数据...')
    const addPromises = basePrices.map(price => 
      db.collection('base_prizes').add({ data: price })
    )
    
    const results = await Promise.all(addPromises)
    console.log('批量插入结果:', results)
    
    return {
      success: true,
      message: `✅ 成功初始化 ${basePrices.length} 条基础价格数据`,
      count: basePrices.length
    }
  } catch (error) {
    console.error('初始化基础价格表失败:', error)
    return {
      success: false,
      message: `❌ 初始化失败: ${error.message}`,
      error: error.toString()
    }
  }
}

// 云函数主入口
exports.main = async (event, context) => {
  const { type, adminToken } = event
  
  console.log('收到初始化请求，类型:', type, '管理员令牌:', adminToken ? '已提供' : '未提供')
  
  // 验证管理员权限
  if (!validateAdminToken(adminToken)) {
    return {
      success: false,
      message: "⛔ 无权限操作：管理员密钥无效",
      code: "PERMISSION_DENIED"
    }
  }
  
  const db = cloud.database()
  
  try {
    // 根据类型执行不同的初始化
    if (type === 'all') {
      // 执行所有初始化
      const results = []
      
      const basePricesResult = await initBasePrices(db)
      results.push({ type: 'base_prizes', ...basePricesResult })
      
      const configsResult = await initPricingConfigs(db)
      results.push({ type: 'pricing_configs', ...configsResult })
      
      const vouchersResult = await initVouchers(db)
      results.push({ type: 'vouchers', ...vouchersResult })
      
      return {
        success: results.every(r => r.success),
        message: '✅ 所有数据初始化完成',
        results: results
      }
    } else if (type === 'base_prizes') {
      const result = await initBasePrices(db)
      return result
    } else if (type === 'pricing_configs') {
      const result = await initPricingConfigs(db)
      return result
    } else if (type === 'vouchers') {
      const result = await initVouchers(db)
      return result
    }
    
    return {
      success: false,
      message: `未知的初始化类型: ${type}`,
      code: "INVALID_TYPE"
    }
    
  } catch (error) {
    console.error('初始化过程发生错误:', error)
    return {
      success: false,
      message: `❌ 初始化过程出错: ${error.message}`,
      error: error.toString(),
      code: "INIT_ERROR"
    }
  }
// 初始化定价配置表
async function initPricingConfigs(db) {
  const configs = [
    {
      key: "monthly_discount_rates",
      value: { 1: 1.0, 3: 0.95, 6: 0.9, 12: 0.85 },
      description: "按月付费的折扣率",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      key: "additional_service_fee",
      value: 5000,
      description: "额外服务费（分）",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      key: "minimum_contract_period",
      value: 1,
      description: "最短合同周期（月）",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      key: "payment_method_discount",
      value: { "alipay": 1.0, "wechat": 1.0, "bank_transfer": 0.98 },
      description: "支付方式折扣",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ]
  
  try {
    console.log('开始初始化定价配置表...')
    
    // 清空现有配置数据
    const existingData = await db.collection('pricing_configs').get()
    if (existingData.data.length > 0) {
      const deletePromises = existingData.data.map(item => 
        db.collection('pricing_configs').doc(item._id).remove()
      )
      await Promise.all(deletePromises)
      console.log('清空现有配置数据:', existingData.data.length, '条')
    }
    
    // 插入新数据
    const addPromises = configs.map(config => 
      db.collection('pricing_configs').add({ data: config })
    )
    
    const results = await Promise.all(addPromises)
    console.log('定价配置初始化结果:', results)
    
    return {
      success: true,
      message: `✅ 成功初始化 ${configs.length} 条定价配置`,
      count: configs.length
    }
  } catch (error) {
    console.error('初始化定价配置表失败:', error)
    return {
      success: false,
      message: `❌ 定价配置初始化失败: ${error.message}`,
      error: error.toString()
    }
  }
}

// 初始化代金券表
async function initVouchers(db) {
  const vouchers = [
    {
      code: "WELCOME1000",
      description: "新用户优惠券",
      discountType: "fixed", // fixed: 固定金额, percentage: 百分比
      discountValue: 1000, // 单位：分
      minimumOrder: 30000, // 最低订单金额（分）
      expiryDate: new Date('2025-12-31'),
      usageLimit: 100,
      usedCount: 0,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      code: "REHAB500",
      description: "康复疗程优惠券",
      discountType: "fixed",
      discountValue: 500,
      minimumOrder: 20000,
      expiryDate: new Date('2025-12-31'),
      usageLimit: 50,
      usedCount: 0,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      code: "SAVE10%",
      description: "10%折扣券",
      discountType: "percentage",
      discountValue: 0.1, // 10%
      minimumOrder: 50000,
      expiryDate: new Date('2025-12-31'),
      usageLimit: 20,
      usedCount: 0,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ]
  
  try {
    console.log('开始初始化代金券表...')
    
    // 清空现有代金券数据
    const existingData = await db.collection('vouchers').get()
    if (existingData.data.length > 0) {
      const deletePromises = existingData.data.map(item => 
        db.collection('vouchers').doc(item._id).remove()
      )
      await Promise.all(deletePromises)
      console.log('清空现有代金券数据:', existingData.data.length, '条')
    }
    
    // 插入新数据
    const addPromises = vouchers.map(voucher => 
      db.collection('vouchers').add({ data: voucher })
    )
    
    const results = await Promise.all(addPromises)
    console.log('代金券初始化结果:', results)
    
    return {
      success: true,
      message: `✅ 成功初始化 ${vouchers.length} 条代金券数据`,
      count: vouchers.length
    }
  } catch (error) {
    console.error('初始化代金券表失败:', error)
    return {
      success: false,
      message: `❌ 代金券初始化失败: ${error.message}`,
      error: error.toString()
    }
  }
}