import { useSelector } from 'react-redux'
export default function StyledComponentsDemo() {
  // 从store中获取count状态
  const { count } = useSelector((state: { counter: { count: number } }) => state.counter)
  return (
    <div>
      <h1>样式组件演示</h1>
      <p>当前计数：{count}</p>
    </div>
  )
}
