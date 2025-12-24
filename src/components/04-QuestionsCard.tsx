import React from 'react'
import './04-questionsCard.css'
// 问卷卡片组件
type QuestionsCardProps = {
  id: string
  title: string
  isPublished: boolean
  deleteQuestion: (id: string) => void
}
const QuestionsCard: React.FC<QuestionsCardProps> = (props: QuestionsCardProps) => {
  const { id, title, isPublished, deleteQuestion } = props
  // 处理删除问卷
  const handleDelete = (id: string) => {
    // console.log('删除问卷', id)
    deleteQuestion(id)
  }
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
      {/* <button onClick={handleDelete(id)}>删除问卷</button> */}
      {/* 子传父:通过回调函数实现 */}
      <button onClick={() => handleDelete(id)}>删除问卷</button>
    </li>
    // </>
  )
}
export default QuestionsCard
