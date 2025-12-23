import React from 'react'
import QuestionsCard from './04-QuestionsCard'
const List: React.FC = () => {
  // 问卷列表数据源
  const list = [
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
  ]
  return (
    <div className="list-page">
      <h1>问卷列表</h1>
      <ul>
        {list.map((item) => {
          return <QuestionsCard key={item.id} {...item} />
        })}
      </ul>
    </div>
  )
}
export default List
