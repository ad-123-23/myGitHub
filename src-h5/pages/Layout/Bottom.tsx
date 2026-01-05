import { TabBar } from 'antd-mobile'
import { useLocation, useNavigate } from 'react-router-dom'
import { AppOutline, MessageOutline, UnorderedListOutline, UserOutline } from 'antd-mobile-icons'

export default function Bottom() {
  const navigate = useNavigate()
  const location = useLocation()
  const { pathname } = location

  const setRouteActive = (value: string) => {
    navigate(value)
  }

  const tabs = [
    {
      key: '/home',
      title: '首页',
      icon: <AppOutline />
    },
    {
      key: '/list',
      title: '列表',
      icon: <UnorderedListOutline />
    },
    {
      key: '/category',
      title: '分类',
      icon: <MessageOutline />
    },
    {
      key: '/me',
      title: '我的',
      icon: <UserOutline />
    }
  ]

  return (
    <TabBar activeKey={pathname} onChange={(value) => setRouteActive(value)}>
      {tabs.map((item) => (
        <TabBar.Item key={item.key} icon={item.icon} title={item.title} />
      ))}
    </TabBar>
  )
}
