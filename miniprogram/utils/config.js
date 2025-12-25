// 环境配置管理
const config = {
  // 当前环境（development: 开发, test: 测试, production: 生产）
  currentEnv: 'development',
  
  // 环境配置
  environments: {
    development: {
      name: '开发环境',
      prefix: 'dev',
      cloudFunctionPrefix: 'dev-',
      databasePrefix: 'dev_',
      storagePrefix: 'dev/',
      color: '#52c41a'
    },
    test: {
      name: '测试环境',
      prefix: 'test',
      cloudFunctionPrefix: 'test-',
      databasePrefix: 'test_',
      storagePrefix: 'test/',
      color: '#faad14'
    },
    production: {
      name: '生产环境',
      prefix: 'prod',
      cloudFunctionPrefix: '', // 生产环境无前缀
      databasePrefix: '',
      storagePrefix: '',
      color: '#1890ff'
    }
  },
  
  // 获取当前环境配置
  getCurrentConfig() {
    return this.environments[this.currentEnv]
  },
  
  // 切换环境
  switchEnv(env) {
    if (this.environments[env]) {
      this.currentEnv = env
      console.log(`环境已切换到: ${this.environments[env].name}`)
      return true
    }
    console.error(`未知环境: ${env}`)
    return false
  },
  
  // 获取云函数名称（自动添加环境前缀）
  getCloudFunctionName(funcName) {
    const prefix = this.getCurrentConfig().cloudFunctionPrefix
    return prefix + funcName
  },
  
  // 获取数据库集合名称
  getCollectionName(collectionName) {
    const prefix = this.getCurrentConfig().databasePrefix
    return prefix + collectionName
  },
  
  // 获取存储路径
  getStoragePath(filePath) {
    const prefix = this.getCurrentConfig().storagePrefix
    return prefix + filePath
  },
  
  // 是否测试环境
  isTestEnv() {
    return this.currentEnv === 'test'
  },
  
  // 是否生产环境
  isProductionEnv() {
    return this.currentEnv === 'production'
  }
}

module.exports = config