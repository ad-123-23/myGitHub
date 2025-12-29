import { useState } from 'react'

// 1.安装sass：npm i sass
// 2.将css文件改为.module.scss
// 3.导入sass文件
import styles from './index.module.scss'
import { clsx } from 'clsx'
import Detail from './Detail'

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
      <Detail />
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
          const publishedClassName = clsx(styles['list-item'], {
            [styles['list-item-active']]: item.age >= 18
          })

          return (
            <li className={publishedClassName} key={item.id}>
              {item.name} - <span className={styles['red-text']}>{item.age}岁</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
