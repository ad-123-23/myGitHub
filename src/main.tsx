import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import router from './router'
import { RouterProvider } from 'react-router-dom'

// import store from './store'
import { Provider } from 'react-redux'
import store, { persistor } from './store'
import { PersistGate } from 'redux-persist/integration/react'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* 3注入store 给子组件使用 */}
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {/* 5. 持久化数据 */}
      </PersistGate>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
)
