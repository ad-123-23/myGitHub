import React, { useState } from 'react'
import QuestionsCard from './04-QuestionsCard'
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
  // 删除问卷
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
  return (
    <div className="list-page">
      <h1>问卷列表</h1>
      <ul>
        {list.map((item) => {
          return <QuestionsCard key={item.id} {...item} deleteQuestion={deleteQuestion} />
        })}
      </ul>
    </div>
  )
}
export default List
