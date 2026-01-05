import { Image, List, InfiniteScroll } from 'antd-mobile'
// mock数据
// import { users } from './users'
import { useEffect, useState } from 'react'
import { fetchListAPI, type ListType } from '@/apis/list'
type PropsType = {
  channel_id: string
}
const HomeList = (props: PropsType) => {
  const { channel_id } = props
  const [list, setList] = useState<ListType>({
    results: [],
    pre_timestamp: ''
  })

  useEffect(() => {
    try {
      ;(async () => {
        const {
          data: {
            data: { results, pre_timestamp }
          }
        } = await fetchListAPI({
          //   channel_id: '0',
          channel_id,
          timestamp: '' + new Date().getTime()
        })
        setList({
          results: [...list.results, ...results],
          pre_timestamp
        })
      })()
    } catch (error) {
      console.log('fetch homelist error ', error)
    }
  }, [channel_id])

  // 加载更多
  const [hasMore, setHadMore] = useState(true)
  const loadMore = async () => {
    try {
      const res = await fetchListAPI({
        channel_id: channel_id,
        timestamp: list.pre_timestamp
      })
      // 没有数据立刻停止
      if (res.data.data.results.length === 0) {
        setHadMore(false)
      }
      setList({
        // 拼接新老列表数据
        results: [...list.results, ...res.data.data.results],
        // 重置时间参数 为下一次请求做准备
        pre_timestamp: res.data.data.pre_timestamp
      })
    } catch (error) {
      throw new Error('load list more error', error as ErrorOptions)
    }
  }

  return (
    <>
      <List>
        {list.results.map((item) => (
          <List.Item
            key={item.art_id}
            prefix={
              <Image
                src={item.cover.images?.[0] || ''}
                style={{ borderRadius: 20 }}
                fit="cover"
                width={40}
                height={40}
              />
            }
            description={item.pubdate}
          >
            {item.title}
          </List.Item>
        ))}
      </List>
      {/* 加载更多 */}
      <InfiniteScroll loadMore={loadMore} hasMore={hasMore} />
    </>
  )
}

export default HomeList
