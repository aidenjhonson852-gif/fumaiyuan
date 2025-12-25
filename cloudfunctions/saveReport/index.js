const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  
  const reportData = {
    ...event,
    _openid: wxContext.OPENID,
    created_by: wxContext.OPENID,
    created_at: db.serverDate(),
    updated_at: db.serverDate()
  };

  try {
    const result = await db.collection('stroke_assessment_reports').add({
      data: reportData
    });

    return {
      success: true,
      data: {
        reportId: result._id
      }
    };

  } catch (error) {
    console.error('保存报告失败:', error);
    return {
      success: false,
      error: error.message
    };
  }
};