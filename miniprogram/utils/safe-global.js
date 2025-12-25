// 安全的全局数据访问工具

/**
 * 安全获取全局数据
 * @param {string} key - 数据键名
 * @param {any} defaultValue - 默认值
 * @returns {any}
 */
const getGlobalData = (key, defaultValue = null) => {
  try {
    const app = getApp();
    if (!app || !app.globalData) {
      console.warn('全局应用对象不存在或globalData为空');
      return defaultValue;
    }
    return app.globalData[key] ?? defaultValue;
  } catch (e) {
    console.warn('全局数据访问失败:', e.message);
    return defaultValue;
  }
};

/**
 * 安全设置全局数据
 * @param {string} key - 数据键名
 * @param {any} value - 数据值
 * @returns {boolean} 是否设置成功
 */
const setGlobalData = (key, value) => {
  try {
    const app = getApp();
    if (!app || !app.globalData) {
      console.warn('全局应用对象不存在，无法设置数据');
      return false;
    }
    app.globalData[key] = value;
    return true;
  } catch (e) {
    console.warn('全局数据设置失败:', e.message);
    return false;
  }
};

/**
 * 安全获取当前页面实例
 * @returns {Page|null}
 */
const getCurrentPageSafe = () => {
  try {
    return getCurrentPages().slice(-1)[0] || null;
  } catch (e) {
    console.warn('获取当前页面实例失败:', e.message);
    return null;
  }
};

/**
 * 安全设置页面数据（避免页面卸载后setData）
 * @param {Object} data - 要设置的数据
 * @param {Function} callback - 回调函数
 * @returns {boolean} 是否设置成功
 */
const safeSetData = (data, callback) => {
  const page = getCurrentPageSafe();
  if (!page || page.isUnloaded) {
    console.warn('页面已卸载，跳过setData');
    return false;
  }
  
  try {
    page.setData(data, callback);
    return true;
  } catch (e) {
    console.warn('setData失败:', e.message);
    return false;
  }
};

/**
 * 安全的异步操作包装器（支持取消）
 * @param {Function} asyncFn - 异步函数
 * @param {Object} cancelToken - 取消令牌
 * @returns {Promise}
 */
const safeAsync = (asyncFn, cancelToken = null) => {
  return new Promise((resolve, reject) => {
    if (cancelToken && cancelToken.isCanceled) {
      reject(new Error('操作已取消'));
      return;
    }
    
    asyncFn()
      .then(result => {
        if (cancelToken && cancelToken.isCanceled) {
          reject(new Error('操作已取消'));
          return;
        }
        resolve(result);
      })
      .catch(error => {
        if (cancelToken && cancelToken.isCanceled) {
          reject(new Error('操作已取消'));
          return;
        }
        reject(error);
      });
  });
};

/**
 * 防重复提交锁
 */
class SubmitLock {
  constructor() {
    this.isLocked = false;
    this.timeoutId = null;
  }
  
  /**
   * 尝试获取锁
   * @param {number} timeout - 自动解锁时间（毫秒）
   * @returns {boolean} 是否获取成功
   */
  tryLock(timeout = 2000) {
    if (this.isLocked) {
      return false;
    }
    
    this.isLocked = true;
    
    // 自动解锁
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    this.timeoutId = setTimeout(() => {
      this.unlock();
    }, timeout);
    
    return true;
  }
  
  /**
   * 释放锁
   */
  unlock() {
    this.isLocked = false;
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }
  
  /**
   * 检查是否已锁定
   * @returns {boolean}
   */
  isLocked() {
    return this.isLocked;
  }
}

module.exports = {
  getGlobalData,
  setGlobalData,
  getCurrentPageSafe,
  safeSetData,
  safeAsync,
  SubmitLock
};