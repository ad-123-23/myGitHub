import { Outlet } from 'react-router-dom'
import Bottom from '@/pages/Layout/Bottom'
import styles from './index.module.scss'

export default function Layout() {
  return (
    <div className={styles.app}>
      <div className={styles.body}>
        <Outlet />
      </div>
      <div className={styles.bottom}>
        <Bottom />
      </div>
    </div>
  )
}
