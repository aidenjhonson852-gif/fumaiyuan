// pages/patient-info/patient-info?.js

// 辅助函数：获取今天日期
function getTodayDate() {
    const now = new Date();
    return now.toISOString().split('T')[0];
}

Page({
    data: {
        patientInfo: {
            name: '',
            gender: '男',
            birthDate: '',
            strokeType: '缺血型',
            paralysisRange: '左侧偏瘫',
            onsetDate: '',
            familySupport: '支持意愿强',
            assessmentDate: getTodayDate()
        },
        
        strokeTypes: [
            { value: '缺血型', label: '缺血型' },
            { value: '出血型(<30ml)', label: '出血型(<30ml)，非关键区' },
            { value: '出血型(30-60ml或关键区)', label: '出血型(30-60ml)或关键区出血' },
            { value: '出血型(>60ml或脑干)', label: '出血型(>60ml)或原发性脑干出血' }
        ],
        
        paralysisRanges: [
            { value: '左侧偏瘫', label: '左侧偏瘫' },
            { value: '右侧偏瘫', label: '右侧偏瘫' },
            { value: '双侧偏瘫', label: '双侧偏瘫（双侧肢体瘫痪，程度可不对称）' },
            { value: '四肢瘫/全瘫', label: '四肢瘫/全瘫（四肢完全性瘫痪）' },
            { value: '交叉瘫', label: '交叉瘫（一侧上肢+对侧下肢瘫痪）' },
            { value: '单瘫', label: '单瘫（单个肢体瘫痪）' },
            { value: '无明确肢体瘫痪', label: '无明确肢体瘫痪（仅感觉/语言/认知障碍）' }
        ],
        
        familySupports: [
            { value: '支持意愿强', label: '支持意愿强' },
            { value: '支持意愿较强', label: '支持意愿较强' },
            { value: '支持意愿一般', label: '支持意愿一般' },
            { value: '支持意愿较弱', label: '支持意愿较弱' }
        ],
        
        selectedStrokeTypeIndex: 0,
        selectedParalysisRangeIndex: 0,
        selectedFamilySupportIndex: 0,
        errors: {}
    },
    
    onLoad: function(options) {
        console.log('🔥 患者信息页面强制默认值修复开始');
        
        // 1. 彻底清空缓存（避免干扰）
        wx.removeStorageSync('patientInfo');
        console.log('✅ 患者信息缓存已清空');
        
        // 2. 接收意识状态参数
        const consciousnessType = options?.consciousnessType ? decodeURIComponent(options.consciousnessType) : '清醒';
        this.setData({
            consciousnessType: consciousnessType
        });
        
        // 3. 🔥 强制设置默认值（无视缓存，优先级最高）
        const today = getTodayDate();
        const onsetDate = new Date();
        onsetDate.setMonth(onsetDate.getMonth() - 6);
        const onsetDateStr = onsetDate.toISOString().split('T')[0];
        
        const defaultFormData = {
            patientInfo: {
                name: "", // 患者姓名不用填写，留空
                gender: "男",
                birthDate: "1970-01-01", // 固定默认出生日期
                strokeType: "缺血型",
                paralysisRange: "左侧偏瘫",
                onsetDate: onsetDateStr, // 前6个月
                familySupport: "支持意愿强",
                assessmentDate: today
            },
            selectedStrokeTypeIndex: 0,
            selectedParalysisRangeIndex: 0,
            selectedFamilySupportIndex: 0
        };
        
        // 4. 🔥 强制赋值到页面
        this.setData(defaultFormData, () => {
            console.log('🔥 患者信息强制默认值已赋值:', {
                出生日期: this.data.patientInfo.birthDate,
                发病日期: this.data.patientInfo.onsetDate,
                卒中类型: this.data.patientInfo.strokeType,
                瘫痪范围: this.data.patientInfo.paralysisRange,
                意识状态: consciousnessType
            });
        });
        
        console.log('🔥 患者信息强制默认值修复完成');
    },
    
    onInputChange: function(e) {
        const { field } = e?.currentTarget.dataset;
        const value = e?.detail.value;
        
        const errors = this.data.errors;
        delete errors[field];
        
        this.setData({
            [`patientInfo.${field}`]: value,
            errors: errors
        });
    },
    
    onDateChange: function(e) {
        const { field } = e?.currentTarget.dataset;
        const value = e?.detail.value;
        
        this.setData({
            [`patientInfo.${field}`]: value
        });
    },
    
    onGenderChange: function(e) {
        const index = parseInt(e?.detail.value);
        const gender = index === 1 ? '女' : '男';
        
        this.setData({
            'patientInfo.gender': gender
        });
    },
    
    onStrokeTypeChange: function(e) {
        const index = parseInt(e?.detail.value);
        const strokeType = this.data.strokeTypes[index].value;
        
        this.setData({
            'patientInfo.strokeType': strokeType,
            selectedStrokeTypeIndex: index
        });
    },
    
    onParalysisRangeChange: function(e) {
        const index = parseInt(e?.detail.value);
        const paralysisRange = this.data.paralysisRanges[index].value;
        
        this.setData({
            'patientInfo.paralysisRange': paralysisRange,
            selectedParalysisRangeIndex: index
        });
    },
    
    onFamilySupportChange: function(e) {
        const index = parseInt(e?.detail.value);
        const familySupport = this.data.familySupports[index].value;
        
        this.setData({
            'patientInfo.familySupport': familySupport,
            selectedFamilySupportIndex: index
        });
    },
    
    validateForm: function() {
        const { patientInfo } = this.data;
        let isValid = true;
        const errors = {}; // 直接定义，不要用可选链赋值
        
        // 验证姓名
        if (!patientInfo?.name || patientInfo?.name.trim() === '') {
            errors.name = '请输入患者姓名';
            isValid = false;
        }
        
        // 验证性别
        if (!patientInfo?.gender) {
            errors.gender = '请选择性别';
            isValid = false;
        }
        
        // 验证出生日期
        if (!patientInfo?.birthDate) {
            errors.birthDate = '请选择出生日期';
            isValid = false;
        }
        
        // 验证卒中类型
        if (!patientInfo?.strokeType) {
            errors.strokeType = '请选择卒中类型';
            isValid = false;
        }
        
        // 验证瘫痪范围
        if (!patientInfo?.paralysisRange) {
            errors.paralysisRange = '请选择瘫痪范围';
            isValid = false;
        }
        
        // 验证家庭支持
        if (!patientInfo?.familySupport) {
            errors.familySupport = '请选择家庭支持情况';
            isValid = false;
        }
        
        // 验证发病日期
        if (!patientInfo?.onsetDate) {
            errors.onsetDate = '请选择发病日期';
            isValid = false;
        }
        
        // 验证日期逻辑
        if (patientInfo?.onsetDate && patientInfo?.birthDate) {
            const birthDate = new Date(patientInfo?.birthDate);
            const onsetDate = new Date(patientInfo?.onsetDate);
            
            if (onsetDate < birthDate) {
                errors.onsetDate = '发病日期不能早于出生日期';
                isValid = false;
            }
        }
        
        this.setData({ errors });
        return { isValid, errors };
    },
    
    // 表单提交函数（与WXML中的bindsubmit="onSubmit"对应）
    onSubmit: function(e) {
        console.log('=== 表单提交开始 ===');
        
    // 1. 收集数据
    const patientInfo = {
      patientName: this.data.patientInfo.name,
      gender: this.data.patientInfo.gender,
      birthDate: this.data.patientInfo.birthDate,
      strokeType: this.data.patientInfo.strokeType,
      paralysisRange: this.data.patientInfo.paralysisRange,
      onsetDate: this.data.patientInfo.onsetDate,
      consciousnessType: this.data.consciousnessType || '清醒',
      age: this.calculateAge(this.data.patientInfo.birthDate)
    };

        console.log('收集到的患者信息:', patientInfo);

        // 2. 验证必填项
        const validation = this.validateForm();
        if (!validation.isValid) {
            console.error('表单验证失败:', validation.errors);
            wx.showToast({
                title: '请完成所有必填项',
                icon: 'error',
                duration: 2000
            });
            return;
        }

        // 3. 保存到全局数据
        const app = getApp();
        app.globalData.patientInfo = patientInfo;
        
        // 初始化完整的currentSession
        app.globalData.currentSession = {
            consciousness: this.data.consciousnessType || '清醒',
            patientInfo: patientInfo,
            neuralAssessment: null,
            physicalAssessment: null,
            functionalAssessment: null,
            assessmentData: null,
            pricingResult: null
        };

        console.log('保存到全局数据成功:', app.globalData.currentSession);

        // 4. 也保存到本地存储作为备份
        try {
            wx.setStorageSync('patientInfo', patientInfo);
            console.log('患者信息已保存到本地存储');
        } catch (e) {
            console.error('保存到本地存储失败:', e);
        }

    // 5. 显示成功提示并跳转到神经损伤评估页面
    wx.showToast({
      title: '信息已保存',
      icon: 'success'
    });
    
    setTimeout(() => {
      wx.navigateTo({
        url: `/pages/neural-assessment/neural-assessment?consciousnessType=${encodeURIComponent(this.data.consciousnessType || '清醒')}`
      });
    }, 1500);
    },
    
    navigateToFunctionAssessment: function() {
        const consciousnessType = wx.getStorageSync('currentConsciousness') || '清醒';
        
        // 修复：跳转到正确的功能评估页面（functional-assessment页面）
        wx.navigateTo({
            url: `/pages/functional-assessment/functional-assessment?consciousnessType=${consciousnessType}`,
            fail: (err) => {
                console.log('跳转失败:', err);
                wx.showModal({
                    title: '提示', 
                    content: '功能评估页面加载失败，请检查页面配置',
                    showCancel: false
                });
            }
        });
    },

    // 添加计算年龄的函数
    calculateAge: function(birthDate) {
        if (!birthDate) return 0;
        
        const birth = new Date(birthDate);
        const today = new Date();
        let age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        
        return age;
    }
});