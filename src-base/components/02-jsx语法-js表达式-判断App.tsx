import React from 'react'

const App: React.FC = () => {
  const str = '秋天不用来了，你的对象已经慌了'
  const flag = true
  function demo() {
    return 'demo'
  }

  function getFlag() {
    if (flag) {
      return <p>你好,安红</p>
    } else {
      return <p>再见,安红</p>
    }
  }
  return (
    <div>
      <h1>js表达式</h1>
      {/* 
        {xxx}格式表示一个js变量或者表达式，可用于
        1.变量、函数调用或者判断、循环
        2.属性值
        3.用于注释
        注意：js中的判断方式：
            1.if..else语句 -这是语句，在jsx中不能使用 
            2.三元运算符a?b:c;  -可以使用
            3.逻辑运算符&&-可以使用
        表达式和语句区别：
        1.表达式：有值，可用于赋值、运算等
        2.语句：没有值，只能用于执行操作
      */}
      <ul>
        <li>{str}</li>
        <li>{demo()}</li>
        <li>
          {
            // if(true){
            //     return 'true'
            // }
            flag ? <p>你好</p> : <p>再见</p>
          }
        </li>
        <li>{flag && <p>安红，俺想你</p>}</li>
        <li>{getFlag()}</li>
        <li>{1 + 1}</li>
        <li>{1 > 2}</li>
        <li>{[1, 2, 3]}</li>
        <li>
          {[1, 2, 3].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </li>
      </ul>
    </div>
  )
}
export default App
