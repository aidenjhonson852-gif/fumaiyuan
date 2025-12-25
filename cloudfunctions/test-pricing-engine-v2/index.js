// 测试版定价引擎云函数
const cloud = require('wx-server-sdk')
cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

// 测试版基础价格配置（与生产版相同，便于验证）
const basePrices = {
  1: 39800,
  2: 59800,
  3: 69800,
  4: { light: 99800, heavy: 119800 },
  5: { light: 149800, heavy: 179800 },
  6: 249800
}

// 价格约束配置
const priceConstraints = {
  4: { light: { min: 110000, max: 150000 }, heavy: { min: 150000, max: 200000 } },
  5: { light: { min: 200000, max: 250000 }, heavy: { min: 250000, max: 300000 } },
  6: { min: 500000, max: 800000 }
}

// 测试版标识
const TEST_VERSION = "测试版-v1.0"

/**
 * 定价计算主函数（测试版）
 */
exports.main = async (event, context) => {
  const { 
    strokeType, 
    paralysisRange, 
    consciousness, 
    complications, 
    functionalDependency 
  } = event
  
  console.log(`[测试版] 接收定价请求:`, event)
  
  try {
    // 1. 临床直接定级
    const grade = determineGrade(consciousness, complications, functionalDependency)
    
    // 2. 计算基础价格
    const basePrice = calculateBasePrice(grade, complications)
    
    // 3. 计算系数
    const tdcCoefficient = calculateTDCCoefficient(strokeType, paralysisRange)
    const cdcCoefficient = calculateCDCCoefficient(complications)
    
    // 4. 计算原始价格
    const rawPrice = Math.round(basePrice * tdcCoefficient * cdcCoefficient)
    
    // 5. 应用价格约束
    const finalPrice = applyPriceConstraints(rawPrice, grade, complications)
    
    // 6. 返回结果（包含测试版标识）
    return {
      success: true,
      version: TEST_VERSION,
      grade: grade.grade,
      gradeLabel: grade.label,
      basePrice,
      tdcCoefficient,
      cdcCoefficient,
      rawPrice,
      finalPrice,
      timestamp: new Date().toISOString()
    }
  } catch (error) {
    console.error(`[测试版] 定价计算错误:`, error)
    return {
      success: false,
      error: error.message,
      version: TEST_VERSION
    }
  }
}

// 分级逻辑函数（与生产版保持一致）
function determineGrade(consciousness, complications, functionalDependency) {
  // 实现临床直接定级逻辑
  // ...（与生产版相同的逻辑）
}

// 其他辅助函数...
// ...（与生产版相同的实现）