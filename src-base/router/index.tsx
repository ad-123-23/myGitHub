// 1.下载react-router-dom：npm install react-router-dom
// 2.创建路由器：createBrowserRouter
import { createBrowserRouter, Navigate } from 'react-router-dom'
import Login from '../pages/Login'
import Article from '../pages/Article'
import Layout from '../pages/Layout'
import Board from '../pages/Board'
import About from '../pages/About'
import NotFound from '../pages/NotFound'
import StyleDemo from '../pages/StyleDemo'
import StyledComponentsDemo from '../pages/StyledComponentsDemo'
import UseRefDemo from '../pages/UseRefDemo'
import UseMemoDemo from '../pages/UseMemoDemo'

const router = createBrowserRouter([
  {
    path: '/UseMemoDemo',
    element: <UseMemoDemo />
  },
  {
    path: '/useRefDemo',
    element: <UseRefDemo />
  },
  {
    path: '/styled-components-demo',
    element: <StyledComponentsDemo />
  },
  {
    path: '/style-demo',
    element: <StyleDemo />
  },
  {
    path: '/layout',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Navigate to="/board" replace />
      },
      {
        path: 'board',
        element: <Board />
      },
      {
        path: 'about',
        element: <About />
      }
    ]
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    // 2.params传参方式
    path: '/article/:id/:title',
    element: <Article />
  },
  {
    path: '*',
    element: <NotFound />
  }
])

export default router
