import { useContext } from 'react'
import MsgContext from '../context/msgContext'

export default function SunAA() {
  const msg = useContext(MsgContext)
  return (
    <div>
      <h2>SunAA</h2>
      {/* 接受App:name */}
      <p>{msg}</p>
    </div>
  )
}
