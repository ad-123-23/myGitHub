import React, { useState } from 'react'
// import List from './components/04-List'
// import DemoUseState from './components/05-DemouseState'
// import Demo from './components/06-UseStateDemo'
// import List2 from './components/07-List'
import SonA from './components/08-A'
import SonB from './components/08-B'
import MsgContext from './context/msgContext'
const App: React.FC = () => {
  const [money, setMoney] = useState(0)
  const getAMoney = (m: number) => {
    console.log('App', m)
    setMoney(m)
  }
  const name = '张三123456'
  return (
    <div>
      <h1>App-{money}</h1>
      <MsgContext.Provider value={name}>
        <SonA getAMoney={getAMoney} />
      </MsgContext.Provider>

      <hr />
      <SonB money={money} />
      {/* <List2 /> */}
      <hr />
      {/* <List /> */}
      {/* <DemoUseState /> */}
      {/* <Demo /> */}
    </div>
  )
}
export default App
