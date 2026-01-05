import { Button } from 'antd-mobile'
import styles from './layout.module.scss'
export default function Layout() {
  return (
    <div>
      <h1 className={styles.fs30}>Layout</h1>
      <Button color="success" className={styles['adm-button']}>
        按钮
      </Button>
    </div>
  )
}
