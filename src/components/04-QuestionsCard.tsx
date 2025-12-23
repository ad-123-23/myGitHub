import React from 'react'
import './04-questionsCard.css'
// 问卷卡片组件
type QuestionsCardProps = {
  id: string
  title: string
  isPublished: boolean
}
const QuestionsCard: React.FC<QuestionsCardProps> = (props: QuestionsCardProps) => {
  const { id, title, isPublished } = props
  return (
    // <>
    <li key={id} className="list-item">
      {title}
      {isPublished ? (
        <span style={{ color: 'green' }}>已发布</span>
      ) : (
        <span style={{ color: 'red' }}>未发布</span>
      )}{' '}
      <button>发布问卷</button>
      <button>删除问卷</button>
    </li>
    // </>
  )
}
export default QuestionsCard
