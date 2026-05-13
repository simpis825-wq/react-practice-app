import React, { useContext } from 'react'
import { NavLink } from 'react-router'

import { CreateContextObj } from './Context'


function NavigationBar() {
  const {cart} = useContext(CreateContextObj)// destructuring cart because we need to use this in cart.length
  // console.log(cart, "Cart in navigationbar")
  return (
   
     <div className='container d-flex justify-content-center'>
      <ul className="nav">
          <li className="nav-item shadow rounded bg-info  m-3">
            <NavLink className="nav-link x " to="" >
              Products
              </NavLink>
          </li>
          <li className="nav-item shadow rounded bg-info m-3">
            <NavLink className="nav-link" to="UseCart" >UserCart<span className='badge'>{cart.length}</span></NavLink>
          </li>
        </ul>
    </div>
 
  )
}

export default NavigationBar
