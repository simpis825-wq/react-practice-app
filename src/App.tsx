import React from 'react'


import { BrowserRouter, createBrowserRouter, RouterProvider } from 'react-router'
import Product from './components/Product'
import UseCart from './components/UseCart'
import RootLayout from './components/RootLayout'
import ProductComp from './components/ProductComp'

function App() {
  let routerObj = createBrowserRouter([
    {
      path:'',
      element:<RootLayout/>,
      children:[
        {
          index:true,
          element:<Product/>
        },
        {
          path:'/',
          element:<Product/>
        },
      
        {
      path:'UseCart',
      element:<UseCart/>
    },
    {
    path:'productComp',
    element:<ProductComp/>
    }

      ]
  }
    
  ])
  return (
    <div>
     {/* <Product/> */}
     <RouterProvider  router={routerObj}/>
    </div>
  )
}

export default App

