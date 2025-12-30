import React, { useState, useMemo } from 'react'
const UseMemoDemo: React.FC = () => {
  console.log('rerender')
  const [count, setCount] = useState<number>(0)
  const [name, setName] = useState<string>('张三')
  const doubleCount = useMemo(() => {
    console.log('计算doubleCount')
    return count * 2
  }, [count])
  return (
    <div>
      <p>useMemoDemo</p>
      <p>count: {count}</p>
      <p>doubleCount: {doubleCount}</p>
      <button onClick={() => setCount(count + 1)}>增加</button>
      <input value={name} onChange={(e) => setName(e.target.value)} />
    </div>
  )
}
export default UseMemoDemo
