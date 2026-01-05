// import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, add, minus } from '../../store/modules/counterStore'
import { fetchChannels } from '../../store/modules/channelStore'
import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../store'

export default function StyledComponentsDemo() {
  const { count } = useAppSelector((state) => state.counter)
  const dispatch = useAppDispatch()
  const { channels } = useAppSelector((state) => state.channel)
  // if(true){
  // useEffect(() => {
  //   if()
  // }, []) //错误
  // }
  // 3. 获取dispatch方法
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
