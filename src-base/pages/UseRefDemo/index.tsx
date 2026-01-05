import React, { useState, useRef } from 'react'
export default function UseRefDemo() {
  // 受控组件
  const [value, setValue] = useState('hello world')
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value)
  }
  //   非受控组件
  const val: string = '你好'
  // 获取dom元素
  const inputRef = useRef<HTMLInputElement>(null)
  //   const str = useRef<string>('hello world')
  const [str, setStr] = useState('hello 2')
  const handleInputChange2 = () => {
    // setValue(e.target.value)
    // console.log(e.target.value)
    console.log(inputRef.current?.value)
  }
  return (
    <div>
      <h1 onClick={() => setStr('hello 3')}>useRef演示-{str}</h1>
      {/* 受控组件 */}
      <input type="text" value={value} onChange={handleInputChange} />
      <hr />
      {/* 非受控组件 */}
      <input type="text" ref={inputRef} defaultValue={val} onChange={handleInputChange2} />
    </div>
  )
}
