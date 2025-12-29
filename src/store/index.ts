import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './modules/counterStore'
//  创建store,并导出
export default configureStore({
  reducer: {
    // 注册counter子模块
    counter: counterReducer
  }
})
