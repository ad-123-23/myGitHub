import { createBrowserRouter } from 'react-router-dom'
import List from '../pages/List'
import NotFound from '../pages/NotFound'


const router = createBrowserRouter([
  {
    path: '/',
    element: <List />
  },
  {
    path: '*',
    element: <NotFound />
  }
])

export default router
