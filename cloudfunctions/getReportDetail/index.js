const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  const { reportId } = event;

  try {
    const result = await db.collection('stroke_assessment_reports')
      .doc(reportId)
      .get();

    // 检查权限，只能访问自己的报告
    if (result.data._openid !== wxContext.OPENID) {
      return {
        success: false,
        error: '无权访问该报告'
      };
    }

    return {
      success: true,
      data: {
        report: result.data
      }
    };

  } catch (error) {
    console.error('获取报告详情失败:', error);
    return {
      success: false,
      error: error.message
    };
  }
};