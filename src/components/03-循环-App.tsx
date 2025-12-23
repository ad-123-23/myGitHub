import React from 'react'
const App: React.FC = () => {
  const arr = [1, 2, 3]
  const list = [
    { id: 1, name: '张三', age: 18 },
    { id: 2, name: '李四', age: 19 },
    { id: 3, name: '王五', age: 20 }
  ]
  return (
    <div>
      <h1>循环</h1>
      <ol>
        {list.map((item, index) => {
          return (
            <li key={item.id}>
              {index + 1}- {item.name}-{item.age}
            </li>
          )
        })}
      </ol>
      <ul>
        {
          // for(let i = 0; i < arr.length; i++){
          //     return arr[i]
          // }
          // arr.forEach((item) => {
          //     return item
          // })
          arr.map((item) => {
            return <li key={item}>{item}</li>
          })
        }
      </ul>
    </div>
  )
}
export default App
