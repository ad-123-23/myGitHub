import { useState } from 'react'
import { produce } from 'immer'

export default function Demo() {
  const [obj, setObj] = useState({
    name: '张三',
    age: 18
  })
  const [arr, setArr] = useState([1, 2, 3])
  //state是不可变数据，不能直接修改state，只能通过setState更新state
  const doClick = () => {
    // obj.age = 26//不能直接修改state
    // setObj({
    //   ...obj,
    //   age: 26
    // })
    setObj(
      produce(obj, (draft) => {
        draft.age = 26
        draft.name = '张三三'
      })
    )
  }

  const doArr = () => {
    // arr.push(4)//不能直接修改state
    // setArr(arr.push(4)) //不可以，返回值是4

    // setArr(arr.concat(4)) //返回值是新数组
    // setArr([...arr, 4])//可以
    setArr(
      produce(arr, (draft) => {
        draft.push(4)
      })
    )
  }
  return (
    <div>
      <div>{arr}</div>
      <button onClick={doArr}>增加</button>

      <div>{JSON.stringify(obj)}</div>
      <button onClick={doClick}>增加年龄</button>
    </div>
  )
}
