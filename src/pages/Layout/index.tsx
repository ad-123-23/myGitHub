import { Link, Outlet } from 'react-router-dom'
import './index.css'

export default function Layout() {
  return (
    <div>
      <header>Layout头部</header>
      <main>
        <aside>
          <Link to="/board" replace>
            看板
          </Link>
          <br />
          <Link to="/about">关于</Link>
        </aside>
        <section>
          {/* 路由出口 */}
          <Outlet />
        </section>
      </main>
      <footer>Layout底部</footer>
    </div>
  )
}
