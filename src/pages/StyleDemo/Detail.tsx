// import './detail.css'
import styles from './detail.module.css'
export default function Detail() {
  return (
    <div>
      <h1>详情页</h1>
      <ol>
        <li className={styles['list-item']}>1</li>
        <li className={styles['list-item']}>2</li>
      </ol>
    </div>
  )
}
