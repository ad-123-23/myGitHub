import { Button } from 'antd-mobile'
import { fetchChannelsAPI } from '@/apis/list'
import './index.module.scss'

export default function List() {
  fetchChannelsAPI().then((res) => {
    console.log(res.data.data.channels)
  })

  return (
    <div>
      <h1 className="list">List</h1>
      <Button color="primary">Button</Button>
    </div>
  )
}
