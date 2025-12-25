import React, { useEffect, useState } from 'react'
import QuestionsCard from './07-QuestionsCard'
// immer: immer库，实现state的修改
// lodash: 一个工具库，提供了很多常用的函数,随机数
import _ from 'lodash'
import './07-List.css'
// import { produce } from 'immer'
const List: React.FC = () => {
  // console.log('在组件渲染完成时候，发送一次ajax请求获取数据')
  useEffect(() => {
    console.log('在组件渲染完成时候，发送一次ajax发送请求')
    return () => {
      console.log('在组件销毁时候，执行的方法')
    }
  }, [])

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
      isPublished: true,
      createTime: '2025-09-01',
      like: 500
    },
    {
      id: 'q2',
      title: '问卷2',
      isPublished: false,
      createTime: '2024-09-02',
      like: 100
    },
    {
      id: 'q3',
      title: '问卷3',
      isPublished: true,
      createTime: '2025-10-03',
      like: 50
    },
    {
      id: 'q4',
      title: '问卷4',
      isPublished: false,
      createTime: '2022-10-04',
      like: 800
    }
  ])

  // useEffect(() => {
  //   console.log('初次渲染时候或者当list发生改变时，执行的方法')
  // }, [list])

  const [title, setTitle] = useState('')
  // 受控组件：处理输入框的变化
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value)
  }
  // 新增问卷-通过数组的concat方法实现
  const addQuestion = () => {
    // 非空判断
    if (!title) {
      alert('请输入问卷标题')
      return
    }
    // const rId = Math.random().toString().slice(-2)
    const rId = _.uniqueId('qq')
    const newQuestion = {
      id: rId,
      title: title,
      isPublished: false,
      createTime: new Date().toLocaleDateString(),
      like: _.random(100, 1000)
    }
    setList([...list, newQuestion])
    // 清空输入框
    setTitle('')
  }
  // 删除问卷---通过数组的filter方法实现
  const deleteQuestion = (id: string) => {
    const newList = list.filter((item) => item.id !== id)
    setList(newList)
  }
  // 发布问卷---通过数组的map方法实现
  const publishQuestion = (id: string) => {
    setList(list.map((item) => (item.id === id ? { ...item, isPublished: true } : item)))
  }

  // 排序
  // 保存类型
  const [type, setType] = useState('')
  const sortQuestions = (type: 'createTime' | 'like') => {
    setType(type)
    // 方式一：使用immer库的produce函数实现
    // setList(
    //   produce((draft) => {
    //     draft.sort((a, b) => {
    //       if (type === 'createTime') {
    //         return new Date(b.createTime).getTime() - new Date(a.createTime).getTime()
    //       } else {
    //         return b.like - a.like
    //       }
    //     })
    //   })
    // )
    // 方式二：_.orderBy()
    setList(_.orderBy(list, [type], ['desc']))
  }
  return (
    <div className="list-page">
      <h1>问卷列表</h1>
      <button
        onClick={() => sortQuestions('createTime')}
        className={type === 'createTime' ? 'sort-btn-active' : ''}
      >
        最新
      </button>
      <button
        onClick={() => sortQuestions('like')}
        className={type === 'like' ? 'sort-btn-active' : ''}
      >
        最热
      </button>
      {/* 受控组件 */}
      <input type="text" placeholder="请输入问卷标题" value={title} onChange={handleChange} />
      <button onClick={addQuestion}>新增问卷</button>
      <ul>
        {list.map((item) => {
          return (
            <QuestionsCard
              key={item.id}
              {...item}
              createTime={item.createTime}
              like={item.like}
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
