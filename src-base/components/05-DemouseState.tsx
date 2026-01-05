import React, { useState } from 'react'

const Demo: React.FC = () => {
  // let count = 0
  const [count, setCount] = useState(0)
  // 定义点击事件处理函数
  const doClick = () => {
    // count +=
    // count++
    //被合并的
    // setCount(count + 1) //异步更新
    // setCount(count + 1) //异步更新
    // setCount(count + 1) //
    // 函数形式：
    // 1. 先获取到最新的state值
    // 2. 基于最新的state值进行计算
    // 3. 返回新的state值
    setCount((count) => count + 1)
    setCount((count) => count + 1)
    setCount((count) => count + 1)
  }

  return (
    <div>
      <div>useState</div>
      <ul>
        <li>{count}</li>
        <li>
          <button onClick={doClick}>增加+1</button>
        </li>
      </ul>
    </div>
  )
}
export default Demo
