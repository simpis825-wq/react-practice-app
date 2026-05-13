// import React, { useContext } from "react";
// import Context, { CreateContextObj } from "./Context";

// function UseCart() {
//   const {cart,removeFromCart} = useContext(CreateContextObj)
//   // console.log(cart,"Cart in user cart")
//   return (
//     <div className="container ">
//       <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 mt-5">
//       {cart.map((product) => ( 
//         <div className="card text-center h-100" key={product.id}>
        
        
//         <img src={product.thumbnail} className="W-50" />
//          <div className="card-body">
//             <p className="lead text-primary"> Title : {product.title}</p>
//             {/* <p>Price : {product.price}</p> */}
//             {/* <p className="text-info fs-5">{product.brand}</p> */}
//              {/* <p>{product.description}</p> */}
//           </div>
        
//         {/* //   <div>
//         //     <button type="button" className="btn btn-primary" onClick={()=>removeFromCart(product.id)}>Remove</button>
//         //   </div> */}
          
//          </div>
       
//       ))}
//       </div>
//     </div>
//   );
// }

//export default UseCart;



import { useContext } from 'react'
import { CreateContextObj } from './Context'
 
function UseCart() {
  const {cart,removeFromCart} = useContext(CreateContextObj)
  console.log(cart)
  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 mt-5">
      {cart.map(product => (
        <div className="card text-center h-100" key={product.id}>
          <img src={product.thumbnail} className="W-100" alt="" />
          <div className="card-body">
            <p className="lead text-primary"> Title : {product.title}</p>
            <p>Price : {product.price}</p>
            <p className="text-info fs-5">{product.brand}</p>
            <p>{product.description}</p>
          </div>
          <button
            type="button"
            className="btn btn-info"
            onClick={() => removeFromCart(product.id)}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  )
}
 
export default UseCart
 