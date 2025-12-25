// 验证各种路径
function validatePaths() {
  const paths = [
    '../config/consciousnessConfig',                // 从 utils 目录 - ✅ 成功
    '../../../config/consciousnessConfig',           // 从 pages/assessment/* 目录
    '../../config/consciousnessConfig',              // 从 pages/test-config 目录 - ✅ 成功
    '/config/consciousnessConfig',
    'config/consciousnessConfig',
    'miniprogram/config/consciousnessConfig'
  ];
  
  console.log('=== 路径验证开始 ===');
  
  paths.forEach((path, index) => {
    try {
      const config = require(path);
      console.log(`✅ 路径${index + 1} [${path}] 成功`);
    } catch (error) {
      console.log(`❌ 路径${index + 1} [${path}] 失败: ${error.message}`);
    }
  });
  
  console.log('=== 路径验证结束 ===');
}

module.exports = validatePaths;