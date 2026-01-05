import { useEffect, useState } from 'react'
import { fetchChannelsAPI, type ChannelItemType } from '@/apis/list'
export const useFetchChannels = () => {
  const [channels, setChannels] = useState<ChannelItemType[]>([])

  useEffect(() => {
    const fetchChannels = async () => {
      try {
        const res = await fetchChannelsAPI()
        setChannels(res.data.data.channels)
      } catch (error) {
        throw new Error('channel 请求失败', error as ErrorOptions)
      }
    }
    fetchChannels()
  }, [])

  return { channels }
}
