import { Link, useNavigate, useParams } from 'react-router-dom'

export default function Article() {
  const navigate = useNavigate()
  // 1.searchParams参数
  // const [params] = useSearchParams()

  // 2.params传参方式
  const params = useParams()
  console.log('params:', params)
  return (
    <div>
      <h1>Article</h1>
      <ul>
        {/* 1.searchParams 获取参数 */}
        {/* <li>id:{params.get('id')}</li>
        <li>title:{params.get('title')}</li> */}

        {/* 2.params 获取参数 */}
        <li>id:{params.id}</li>
        <li>title:{params.title}</li>
      </ul>
      <Link to="/login">去登录页</Link>
      <button onClick={() => navigate('/login')}>去登录页</button>
      {/* 
        push : 跳转到新页面，会在历史记录中添加一条记录-默认方式
        replace : 跳转到新页面，会替换当前历史记录中的记录
       */}
      <button onClick={() => navigate(-1)}>返回</button>
    </div>
  )
}
