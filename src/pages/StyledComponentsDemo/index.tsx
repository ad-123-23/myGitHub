import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, add, minus } from '../../store/modules/counterStore'
import { fetchChannels } from '../../store/modules/channelStore'
import { useEffect } from 'react'
import type { RootState, AppDispatch } from '../../store'
export default function StyledComponentsDemo() {
  // 4从store中获取count状态
  // type stateType = { counter: { count: number } }

  const { count } = useSelector((state: RootState) => state.counter)
  const dispatch = useDispatch<AppDispatch>()
  const { channels } = useSelector((state: RootState) => state.channel)
  console.log('channels:', channels)
  useEffect(() => {
    dispatch(fetchChannels())
  }, [dispatch])
  return (
    <div>
      <h1>样式组件演示</h1>
      <button onClick={() => dispatch(add(2))}>+2</button>
      <button onClick={() => dispatch(increment())}>+</button>
      <p>当前计数：{count}</p>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(minus(2))}>-2</button>
      <ul>
        {channels.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  )
}
