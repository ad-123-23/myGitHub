import { createSlice } from '@reduxjs/toolkit'
const counterStore = createSlice({
  name: 'counter', // 命名空间,必须唯一
  // 初始状态
  initialState: {
    count: 101
  },
  // 用于创建的 reducer，同步代码
  reducers: {
    increment: (state) => {
      state.count++
    },
    decrement: (state) => {
      state.count--
    }
  }
})

// 导出 action,供react组件使用
export const { increment, decrement } = counterStore.actions

// 导出 reducer，供store使用
export default counterStore.reducer
