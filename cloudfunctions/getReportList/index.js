const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();
const _ = db.command;

exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  const { page = 1, pageSize = 10, year, strokeType } = event;
  const offset = (page - 1) * pageSize;

  try {
    // 构建查询条件
    let query = db.collection('stroke_assessment_reports')
      .where({
        _openid: wxContext.OPENID // 只查询当前用户的报告
      });

    // 年份筛选
    if (year) {
      query = query.where({
        assessment_date: _.gte(`${year}-01-01`).and(_.lte(`${year}-12-31`))
      });
    }

    // 卒中类型筛选
    if (strokeType && strokeType !== '全部') {
      query = query.where({
        stroke_type: strokeType
      });
    }

    // 执行查询
    const [listResult, countResult] = await Promise.all([
      query
        .orderBy('assessment_date', 'desc')
        .orderBy('created_at', 'desc')
        .skip(offset)
        .limit(pageSize)
        .field({
          _id: true,
          patient_name: true,
          gender: true,
          birth_date: true,
          assessment_date: true,
          stroke_type: true,
          paralysis_range: true,
          consciousness_state: true,
          mrs_grade: true,
          base_price: true,
          final_price: true,
          age_coefficient: true,
          functional_assessment: true
        })
        .get(),
      query.count()
    ]);

    return {
      success: true,
      data: {
        list: listResult.data,
        total: countResult.total,
        page,
        pageSize
      }
    };

  } catch (error) {
    console.error('获取报告列表失败:', error);
    return {
      success: false,
      error: error.message
    };
  }
};