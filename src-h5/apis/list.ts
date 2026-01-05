import { http } from '@/utils'
import type { ResType } from './shared'

// 2.定义channel类型
export type ChannelItemType = {
  id: number
  name: string
}

type ChannelsType = {
  channels: ChannelItemType[]
}
// 3.定义api接口
const fetchChannelsAPI = () =>
  http.request<ResType<ChannelsType>>({
    url: '/channels'
  })
export { fetchChannelsAPI }

// 1.定义单个文章字段接口
type ListItemType = {
  art_id: string
  title: string
  aut_id: string
  comm_count: number
  pubdate: string
  aut_name: string
  is_top: 0 | 1
  cover: {
    type: 0 | 1 | 3
    images: string[]
  }
}

// 2.定义文章列表接口
export type ListType = {
  results: ListItemType[]
  pre_timestamp: string
}

type ListParamsType = {
  channel_id: string
  timestamp: string
}
// 4.定义文章列表api接口
export const fetchListAPI = (params: ListParamsType) =>
  http.request<ResType<ListType>>({
    method: 'GET',
    url: '/articles',
    params
  })
