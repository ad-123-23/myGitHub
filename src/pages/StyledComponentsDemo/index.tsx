import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement } from '../../store/modules/counterStore'
export default function StyledComponentsDemo() {
  // 4从store中获取count状态
  type stateType = { counter: { count: number } }

  const { count } = useSelector((state: stateType) => state.counter)
  const dispatch = useDispatch()
  return (
    <div>
      <h1>样式组件演示</h1>
      <button onClick={() => dispatch(increment())}>+</button>
      <p>当前计数：{count}</p>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  )
}
