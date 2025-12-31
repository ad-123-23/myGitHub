import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './modules/counterStore'
import channelReducer from './modules/channelStore'

import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'

const persistConfigCounter = {
  key: 'counter',
  storage: storage,
  whitelist: ['count'] // 只持久化 count 状态
}

const persistedReducerCounter = persistReducer(persistConfigCounter, counterReducer)
//  创建store,并导出
const store = configureStore({
  reducer: {
    // 注册counter子模块
    counter: persistedReducerCounter,
    channel: channelReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false // 关闭序列化检查
    })
})

// 导出类型以供使用
// export type RootState = ReturnType<typeof store.getState>
// export type AppDispatch = typeof store.dispatch

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

// 在 store 配置文件中添加
import { type TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

export default store
export const persistor = persistStore(store)
