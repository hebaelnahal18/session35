import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Cart from './Components/Cart.jsx'
import ProductsPage from './Products/ProductsPage.jsx'
const router=createBrowserRouter(
  [
    {
      path:'/',
      element:<App/>
    },
        {
      path:'cart',
      element:<Cart/>
    },
    {
      path:'products',
      element:<ProductsPage/>
    }

  ]
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
