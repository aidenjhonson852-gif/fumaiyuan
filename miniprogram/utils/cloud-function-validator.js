// 云函数验证工具 - 直接在微信开发者工具控制台运行

/**
 * 云函数验证测试
 * 在微信开发者工具控制台中运行此函数
 */
function validateCloudFunction() {
  console.log('=== 🚀 云函数部署验证测试开始 ===');
  
  if (!wx.cloud) {
    console.error('❌ 云开发API不可用，请检查云开发环境');
    return;
  }
  
  // 测试用例
  const testCases = [
    {
      name: '连接测试',
      data: { test: true },
      expected: (result) => result.success && result.message.includes('正常运行')
    },
    {
      name: '轻度卒中-清醒状态',
      data: {
        consciousness: "清醒",
        level: "2级",
        strokeType: "缺血型",
        complicationLevel: "无"
      },
      expected: (result) => result.success && result.data.finalPrice > 50000
    },
    {
      name: '重度卒中-微意识状态',
      data: {
        consciousness: "微意识",
        level: "4级（轻）",
        strokeType: "出血型",
        complicationLevel: "中度"
      },
      expected: (result) => result.success && result.data.finalPrice > 200000
    },
    {
      name: '植物状态-最低保障',
      data: {
        consciousness: "植物状态",
        level: "6级（植物状态）",
        strokeType: "出血型",
        complicationLevel: "重度"
      },
      expected: (result) => result.success && result.data.finalPrice >= 500000
    }
  ];
  
  let passed = 0;
  let failed = 0;
  
  // 逐个测试
  testCases.forEach(async (testCase, index) => {
    console.log(`\n🔍 测试 ${index + 1}: ${testCase.name}`);
    
    try {
      const result = await wx.cloud.callFunction({
        name: 'pricing-engine-v2',
        data: testCase.data
      });
      
      console.log('📤 请求数据:', testCase.data);
      console.log('📥 响应结果:', result);
      
      if (testCase.expected(result.result)) {
        console.log('✅ 测试通过');
        if (result.result.data) {
          console.log(`   最终价格: ${result.result.data.finalPriceFormatted}`);
          console.log(`   MRS分级: ${result.result.data.mrsLevel}`);
        }
        passed++;
      } else {
        console.log('❌ 测试失败');
        console.log('   错误信息:', result.result.error || '未知错误');
        failed++;
      }
    } catch (error) {
      console.log('❌ 测试异常');
      console.log('   异常信息:', error);
      failed++;
    }
    
    // 最后一个测试完成后输出统计
    if (index === testCases.length - 1) {
      setTimeout(() => {
        console.log('\n=== 📊 测试统计 ===');
        console.log(`总测试数: ${testCases.length}`);
        console.log(`通过: ${passed}`);
        console.log(`失败: ${failed}`);
        console.log(`通过率: ${((passed / testCases.length) * 100).toFixed(1)}%`);
        
        if (failed === 0) {
          console.log('\n🎉 所有测试通过！云函数部署成功！');
        } else {
          console.log('\n⚠️ 部分测试失败，请检查云函数部署。');
        }
      }, 1000);
    }
  });
}

/**
 * 快速测试函数 - 一键测试
 */
function quickTest() {
  console.log('🚀 快速测试云函数连接...');
  
  wx.cloud.callFunction({
    name: 'pricing-engine-v2',
    data: { test: true }
  }).then(res => {
    console.log('✅ 云函数连接正常');
    console.log('返回数据:', res.result);
    
    // 显示云函数基本信息
    if (res.result.success) {
      console.log('\n📋 云函数基本信息:');
      console.log(`   环境: ${res.result.env}`);
      console.log(`   状态: ${res.result.message}`);
      console.log(`   时间: ${res.result.timestamp}`);
    }
  }).catch(err => {
    console.error('❌ 云函数连接失败');
    console.error('错误信息:', err);
  });
}

/**
 * 测试单个定价案例
 */
function testPricingCase(assessmentData) {
  console.log('🧪 测试定价案例...');
  
  wx.cloud.callFunction({
    name: 'pricing-engine-v2',
    data: assessmentData
  }).then(res => {
    if (res.result.success) {
      console.log('✅ 定价计算成功');
      console.log('📊 计算结果:');
      console.log(`   意识状态: ${res.result.data.consciousness}`);
      console.log(`   MRS分级: ${res.result.data.mrsLevel}`);
      console.log(`   基础价格: ${res.result.data.basePriceFormatted}`);
      console.log(`   最终价格: ${res.result.data.finalPriceFormatted}`);
      console.log(`   FDC系数: ${res.result.data.fdcCoefficient}`);
      console.log(`   TDC系数: ${res.result.data.tdcCoefficient}`);
      console.log(`   CDC系数: ${res.result.data.cdcCoefficient}`);
    } else {
      console.log('❌ 定价计算失败');
      console.log('错误信息:', res.result.error);
    }
  }).catch(err => {
    console.error('❌ 云函数调用异常');
    console.error('异常信息:', err);
  });
}

// 导出函数供控制台使用
window.validateCloudFunction = validateCloudFunction;
window.quickTest = quickTest;
window.testPricingCase = testPricingCase;

console.log('📋 云函数验证工具已加载');
console.log('可用命令:');
console.log('1. validateCloudFunction() - 全面验证测试');
console.log('2. quickTest() - 快速连接测试');
console.log('3. testPricingCase({...}) - 测试单个定价案例');
console.log('\n🚀 开始验证请运行: quickTest() 或 validateCloudFunction()');