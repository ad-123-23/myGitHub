import { createBrowserRouter } from 'react-router-dom'
import Layout from '../pages/Layout'
import Home from '../pages/Home'
import List from '../pages/List'
import Category from '../pages/Category'
import Me from '../pages/Me'
import NotFound from '../pages/NotFound'

const router = createBrowserRouter([
  {
    path: '/layout',
    element: <Layout />,
    children: [
      {
        path: 'home',
        element: <Home />
      },
      {
        path: 'list',
        element: <List />
      },
      {
        path: 'category',
        element: <Category />
      },
      {
        path: 'me',
        element: <Me />
      }
      // {
      //   path: '*',
      //   element: <Navigate to="/layout/home" replace />
      // }
    ]
  },
  {
    path: '*',
    element: <NotFound />
  }
])

export default router
