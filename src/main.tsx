import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import router from './router'
import { RouterProvider } from 'react-router-dom'

import store from './store'
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* 3注入store 给子组件使用 */}
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
)
