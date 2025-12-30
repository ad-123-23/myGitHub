import { createSlice } from '@reduxjs/toolkit'
import type { Dispatch } from 'redux'
import axios from 'axios'
type Channel = {
  id: number
  name: string
}
type ChannelState = {
  channels: Channel[]
}
const initialState: ChannelState = {
  channels: []
}
const channelStore = createSlice({
  name: 'channel',
  initialState: initialState,
  reducers: {
    setChannels(state, action) {
      state.channels = action.payload
    }
  }
})

export const { setChannels } = channelStore.actions
// 通过axios获取数据
const fetchChannels = () => {
  return async (dispatch: Dispatch) => {
    const res = await axios.get('https://geek.itheima.net/v1_0/channels')
    // console.log('fetchChannels', res.data.data.channels)
    dispatch(setChannels(res.data.data.channels))
  }
}
export { fetchChannels }
export default channelStore.reducer
