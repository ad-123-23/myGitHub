import { useState } from 'react'
import './index.css'
// 1.安装classnames
// 2.导入classnames
// import classNames from 'classnames'
import { clsx } from 'clsx'
type ListItem = { id: number; name: string; age: number }
export default function StyleDemo() {
  const [list, setList] = useState<ListItem[]>([
    { id: 1, name: '张三', age: 7 },
    { id: 2, name: '李四', age: 19 },
    { id: 3, name: '王五', age: 20 }
  ])

  return (
    <div>
      <h1>样式演示</h1>
      <div style={{ color: 'red', fontSize: '40px' }}>内联样式演示</div>
      <div className="red-text">className样式演示</div>
      <button onClick={() => setList([...list, { id: list.length + 1, name: '新增用户', age: 0 }])}>
        新增
      </button>
      <ul>
        {list.map((item) => {
          // 3.使用classnames库动态切换类名
          //   const publishedClassName = classNames({
          //     'list-item': true,
          //     'list-item-active': item.age >= 18
          //   })
          //   const publishedClassName = classNames(
          //     {
          //       'list-item': true
          //     },
          //     {
          //       'list-item-active': item.age >= 18
          //     }
          //   )
          // 4.使用clsx库动态切换类名
          const publishedClassName = clsx('list-item', { 'list-item-active': item.age >= 18 })
          return (
            <li className={publishedClassName} key={item.id}>
              {/* // <li
            //   className={item.age >= 18 ? 'list-item list-item-active' : 'list-item'}
            //   key={item.id}
            // > */}
              {item.name} - {item.age}岁
            </li>
          )
        })}
      </ul>
    </div>
  )
}
