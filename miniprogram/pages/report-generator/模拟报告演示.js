// 卒中评估报告模拟演示
console.log("🏥 卒中评估报告系统 - 模拟演示\n");

// 模拟报告数据生成
function generateMockReport(patientType) {
  const reports = {
    mild: {
      patient: "轻度患者",
      selections: {
        consciousness: "清醒",
        paralysis: "无明确肢体瘫痪", 
        strokeType: "腔隙性梗死（小于1.5cm），非关键功能区",
        lesionRange: "单发病灶",
        complications: "无并发症",
        recurrence: "首次发病"
      },
      coefficients: {
        neurological: "1.00",
        bodyBasic: "1.10", 
        bodyFunction: "1.00",
        diseaseAge: "0.90",
        ageSupport: "1.00",
        difficulty: "1.02"
      },
      mrsLevel: "2级",
      basePrice: 69800,
      finalPrice: 71196
    },
    moderate: {
      patient: "中度患者", 
      selections: {
        consciousness: "模糊",
        paralysis: "左侧偏瘫",
        strokeType: "大脑中动脉流域皮层支梗死，导致中度偏瘫", 
        lesionRange: "2至3个病灶",
        complications: "轻度脑水肿",
        recurrence: "复发2次，新发病灶非关键区"
      },
      coefficients: {
        neurological: "1.23",
        bodyBasic: "1.10",
        bodyFunction: "1.10", 
        diseaseAge: "0.90",
        ageSupport: "1.00", 
        difficulty: "1.13"
      },
      mrsLevel: "3级（轻）",
      basePrice: 99800,
      finalPrice: 112774
    },
    severe: {
      patient: "重度患者",
      selections: {
        consciousness: "昏迷或植物状态",
        paralysis: "四肢瘫或全瘫",
        strokeType: "脑干或丘脑梗死", 
        lesionRange: "双侧半球受累",
        complications: "意识障碍合并脑疝风险",
        recurrence: "新旧病灶累及双侧半球"
      },
      coefficients: {
        neurological: "1.55",
        bodyBasic: "1.10",
        bodyFunction: "1.80",
        diseaseAge: "0.90", 
        ageSupport: "1.00",
        difficulty: "1.42"
      },
      mrsLevel: "6级（植物状态）", 
      basePrice: 249800,
      finalPrice: 354716
    }
  };
  
  return reports[patientType];
}

function printReport(report) {
  console.log(`📋 ${report.patient}评估报告`);
  console.log("=".repeat(60));
  
  console.log("\n📝 第一页：评估结果");
  console.log("-".repeat(40));
  console.log(`意识状态: ${report.selections.consciousness}`);
  console.log(`瘫痪范围: ${report.selections.paralysis}`);
  console.log(`卒中类型与部位: ${report.selections.strokeType}`);
  console.log(`病灶范围与数量: ${report.selections.lesionRange}`);
  console.log(`急性期并发症: ${report.selections.complications}`);
  console.log(`复发与累积损伤: ${report.selections.recurrence}`);
  
  console.log("\n📊 第二页：康复难度系数分析");
  console.log("-".repeat(40));
  console.log("各维度系数:");
  console.log(`  神经损伤维度系数: ${report.coefficients.neurological}`);
  console.log(`  身体基础维度系数: ${report.coefficients.bodyBasic}`);
  console.log(`  功能状态维度系数: ${report.coefficients.bodyFunction}`);
  console.log(`  病龄维度系数: ${report.coefficients.diseaseAge}`);
  console.log(`  年龄支持维度系数: ${report.coefficients.ageSupport}`);
  
  console.log(`\n🎯 康复难度系数: ${report.coefficients.difficulty}`);
  
  console.log("\n💰 价格分析");
  console.log("-".repeat(40));
  console.log(`MRS分级: ${report.mrsLevel}`);
  console.log(`基础价格: ¥${report.basePrice.toLocaleString()}`);
  console.log(`康复难度系数: ${report.coefficients.difficulty}`);
  console.log(`最终康复价格: ¥${report.finalPrice.toLocaleString()}`);
  
  console.log("\n" + "=".repeat(60));
}

// 演示三种不同严重程度的患者
console.log("🎭 开始模拟演示...\n");

// 轻度患者
const mildReport = generateMockReport('mild');
printReport(mildReport);

// 中度患者  
const moderateReport = generateMockReport('moderate');
printReport(moderateReport);

// 重度患者
const severeReport = generateMockReport('severe');
printReport(severeReport);

// 价格对比分析
console.log("\n📈 价格对比分析");
console.log("=".repeat(60));
console.log(`轻度患者: ¥${mildReport.finalPrice.toLocaleString()} (${mildReport.mrsLevel})`);
console.log(`中度患者: ¥${moderateReport.finalPrice.toLocaleString()} (${moderateReport.mrsLevel})`);
console.log(`重度患者: ¥${severeReport.finalPrice.toLocaleString()} (${severeReport.mrsLevel})`);

console.log("\n📊 价格差异倍数:");
console.log(`中度 vs 轻度: ${(moderateReport.finalPrice / mildReport.finalPrice).toFixed(2)} 倍`);
console.log(`重度 vs 轻度: ${(severeReport.finalPrice / mildReport.finalPrice).toFixed(2)} 倍`);
console.log(`重度 vs 中度: ${(severeReport.finalPrice / moderateReport.finalPrice).toFixed(2)} 倍`);

console.log("\n✅ 验证结果:");
const severeToMildRatio = severeReport.finalPrice / mildReport.finalPrice;
if (Math.abs(severeToMildRatio - 4.95) < 0.1) {
  console.log("🎉 价格差异符合Excel规则要求 (4.95倍)");
} else {
  console.log(`⚠️ 价格差异为 ${severeToMildRatio.toFixed(2)} 倍，目标为4.95倍`);
}

console.log("\n🎯 模拟演示完成！");
console.log("\n💡 在小程序中测试步骤:");
console.log("1. 选择对应的选项组合");
console.log("2. 点击'生成评估报告'");
console.log("3. 查看第一页评估结果");
console.log("4. 点击'下一页'查看系数分析");
console.log("5. 验证价格是否与模拟结果一致");