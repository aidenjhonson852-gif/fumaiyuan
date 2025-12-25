// miniprogram/pages/reportSubmit/reportSubmit.js

const pricingModel = require('../../utils/pricingModel.js');

Page({
    data: {
        loading: true,
        report: null,
        showResult: false
    },

    onLoad: function(options) {
        // 收集所有评估数据
        this.collectAllAssessmentData();
    },

    // 收集所有评估数据
    collectAllAssessmentData: function() {
        const patientData = wx.getStorageSync('currentPatientData') || {};
        const functionScores = wx.getStorageSync('currentFunctionScores') || {};
        const neuralScores = wx.getStorageSync('currentNeuralScores') || {};
        const basicScores = wx.getStorageSync('currentBasicScores') || {};
        
        console.log('收集到的评估数据:', {
            patientData,
            functionScores,
            neuralScores,
            basicScores
        });
        
        this.setData({
            patientData
        });
        
        // 生成报告
        this.generateReport(patientData, functionScores, neuralScores, basicScores);
    },

    // 生成报告（使用新的定价模型）
    generateReport: function(patientData, functionScores, neuralScores, basicScores) {
        this.setData({ loading: true });
        
        // 模拟网络请求延迟
        setTimeout(() => {
            // 构造符合pricingModel要求的数据格式
            const assessmentData = {
                consciousnessType: patientData.consciousnessType,
                patientName: patientData.patientName,
                gender: patientData.gender,
                strokeType: patientData.strokeType,
                paralysisSide: patientData.paralysisSide,
                functionScores: functionScores,
                neuralScores: neuralScores,
                basicScores: basicScores,
                ageRange: patientData.ageRange || '56-60岁',
                familySupport: patientData.familySupport || '支持意愿较强',
                illnessDuration: patientData.illnessDuration || '6个月-2年（平台期）'
            };
            
            console.log('开始生成评估报告...');
            
            // 使用定价模型生成报告
            const report = pricingModel.generateAssessmentReport(assessmentData);
            
            // 保存报告
            const saved = pricingModel.saveReportToStorage(report);
            
            if (saved) {
                console.log('报告生成成功:', report);
                
                // 更新页面
                this.setData({
                    report,
                    loading: false,
                    showResult: true
                });
            } else {
                console.error('报告保存失败');
                this.setData({
                    loading: false,
                    error: true
                });
            }
            
            // 清理临时数据
            this.clearTemporaryData();
        }, 1500);
    },

    // 清理临时数据
    clearTemporaryData: function() {
        wx.removeStorageSync('currentPatientData');
        wx.removeStorageSync('currentFunctionScores');
        wx.removeStorageSync('currentNeuralScores');
        wx.removeStorageSync('currentBasicScores');
        wx.removeStorageSync('currentConsciousness');
    },

    // 生成报告
    generateReport: function() {
        this.setData({ loading: true });
        
        // 模拟网络请求延迟
        setTimeout(() => {
            const { patientData, assessmentData } = this.data;
            
            // 使用模型生成报告
            const report = reportModel.generateReport(patientData, assessmentData);
            
            // 保存报告到本地存储
            reportModel.saveReportToStorage(report);
            
            // 更新数据
            this.setData({
                report,
                showPrice: true,
                loading: false
            });
            
            // 清除临时数据
            wx.removeStorageSync('currentPatientData');
            wx.removeStorageSync('currentAssessmentData');
            
            console.log('报告已生成:', report);
        }, 1500);
    },

    // 查看完整报告
    viewFullReport: function() {
        if (this.data.report) {
            // 跳转到报告详情页
            wx.navigateTo({
                url: `/pages/reportDetail/reportDetail?id=${this.data.report.reportId}`
            });
        }
    },

    // 返回首页
    goHome: function() {
        wx.switchTab({
            url: '/pages/index/index'
        });
    },

    // 分享报告
    onShareAppMessage: function() {
        return {
            title: '脑卒中康复评估报告',
            path: `/pages/reportDetail/reportDetail?id=${this.data.report.reportId}`
        };
    }
});