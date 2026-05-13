import React from 'react'
import { Outlet } from 'react-router'
import Product from './Product'
import UseCart from './UseCart'
import NavigationBar from './NavigationBar'


function RootLayout() {
  return (
    <div>
       <NavigationBar/>
         <div className="container" style={{minHeight:"100vh"}}>
             <Outlet/>
          
         </div>
       
        
  
    </div>
  )
}

export default RootLayout
// why we pass outlet
// why context props children
// why we are changing state only once
// what
//  does setCard function do
// check how find function or removefunc works 
