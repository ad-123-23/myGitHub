import React, { useRef, useState } from 'react'
import QuestionsCard from './07-QuestionsCard'
const List: React.FC = () => {
  // 问卷列表数据源
  // ref()/reactive
  // const list = [
  //   {
  //     id: 'q1',
  //     title: '问卷1',
  //     isPublished: true
  //   },
  //   {
  //     id: 'q2',
  //     title: '问卷2',
  //     isPublished: false
  //   },
  //   {
  //     id: 'q3',
  //     title: '问卷3',
  //     isPublished: true
  //   },
  //   {
  //     id: 'q4',
  //     title: '问卷4',
  //     isPublished: false
  //   }
  // ]
  // 数据(状态)在哪，操作他的方法就在那
  const [list, setList] = useState([
    {
      id: 'q1',
      title: '问卷1',
      isPublished: true
    },
    {
      id: 'q2',
      title: '问卷2',
      isPublished: false
    },
    {
      id: 'q3',
      title: '问卷3',
      isPublished: true
    },
    {
      id: 'q4',
      title: '问卷4',
      isPublished: false
    }
  ])

  // 新增问卷-通过数组的concat方法实现
  const addQuestion = () => {
    console.log('新增问卷')
    const rId = Math.random().toString().slice(-2)
    const newQuestion = {
      id: 'q' + rId,
      title: '问卷' + rId,
      isPublished: false
    }
    // setList([...list, newQuestion])
    setList(list.concat(newQuestion))
  }
  // 删除问卷---通过数组的filter方法实现
  const deleteQuestion = (id: string) => {
    // console.log('父组件的删除问卷', id)
    // const newList = list.filter((item) => item.id !== id)
    // list.splice(
    //   list.findIndex((item) => item.id === id),
    //   1
    // )
    const newList = list.filter((item) => item.id !== id)
    setList(newList)
    // console.log('删除后的问卷列表', newList)
  }
  // 发布问卷---通过数组的map方法实现
  const publishQuestion = (id: string) => {
    console.log('发布问卷', id)
    // const newList = list.map((item) => {
    //   if (item.id === id) {
    //     return { ...item, isPublished: true }
    //   }
    //   return item
    // })
    // setList(newList)
    setList(list.map((item) => (item.id === id ? { ...item, isPublished: true } : item)))
  }

  const [title, setTitle] = useState('111')
  // const titleRef = useRef<HTMLInputElement>(null)
  // 非受控组件
  // const handleChange1 = () => {
  //   console.log((titleRef.current as HTMLInputElement).value)
  //   // console.log(titleRef.current && titleRef.current.value)
  // }
  // 受控组件：处理输入框的变化
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value)
  }
  return (
    <div className="list-page">
      <h1>问卷列表</h1>
      {/* 非受控组件 */}
      {/* <input type="text" placeholder="请输入问卷标题" ref={titleRef} onChange={handleChange1} /> */}
      {/* 受控组件 */}
      <input type="text" placeholder="请输入问卷标题" value={title} onChange={handleChange} />
      <button onClick={addQuestion}>新增问卷</button>
      <ul>
        {list.map((item) => {
          return (
            <QuestionsCard
              key={item.id}
              {...item}
              deleteQuestion={deleteQuestion}
              publishQuestion={publishQuestion}
            />
          )
        })}
      </ul>
    </div>
  )
}
export default List
