import React from 'react'
import './07-questionsCard.css'
// 问卷卡片组件
type QuestionsCardProps = {
  id: string
  title: string
  isPublished: boolean
  createTime: string
  like: number
  deleteQuestion: (id: string) => void
  publishQuestion: (id: string) => void
}
const QuestionsCard: React.FC<QuestionsCardProps> = (props: QuestionsCardProps) => {
  const { id, title, isPublished, createTime, like, deleteQuestion, publishQuestion } = props
  // 处理删除问卷
  const handleDelete = (id: string) => {
    // console.log('删除问卷', id)
    deleteQuestion(id)
  }
  const handlePublish = (id: string) => {
    // console.log('发布问卷', id)
    publishQuestion(id)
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
      <strong>{createTime}</strong>
      <em>{like}</em>
      <button onClick={() => handlePublish(id)}>发布问卷</button>
      {/* <button onClick={handleDelete(id)}>删除问卷</button> */}
      {/* 子传父:通过回调函数实现 */}
      <button onClick={() => handleDelete(id)}>删除问卷</button>
    </li>
    // </>
  )
}
export default QuestionsCard
