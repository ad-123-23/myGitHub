import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  return (
    <div>
      <h1>Login</h1>
      {/* 声明式导航 */}
      {/* 1.searchParams参数?a=1 */}
      <Link to="/article?id=123&title=文章标题">去文章列表</Link>
      {/* 编程式导航 */}
      {/* 2.编程式导航params参数 */}
      <button onClick={() => navigate('/article/123/文章标题')}>去文章列表</button>
    </div>
  )
}

// vue:query参数?a=1  === react:searchParams参数?a=1
// vue:params参数/:id ===react:params参数/:id

// vue:params参数在url中以/:paramName的形式出现
// react:params参数在url中以/:paramName的形式出现
