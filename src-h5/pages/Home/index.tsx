import styles from './index.module.scss'
import { Tabs } from 'antd-mobile'
import { useFetchChannels } from './useFetchChannels'
import HomeList from './HomeList'

export default function Home() {
  const { channels } = useFetchChannels()
  return (
    <div>
      <div className={styles.tabContainer}>
        <Tabs defaultActiveKey="0">
          {channels.map((item) => (
            <Tabs.Tab title={item.name} key={item.id}>
              <div className={styles.listContainer}>
                {/* HomeList列表 */}
                <HomeList channel_id={item.id + ''} />
              </div>
            </Tabs.Tab>
          ))}
        </Tabs>
      </div>
    </div>
  )
}
