import { createContext, useState, type ReactNode } from "react";
import type { ProductType } from "../types/ProductType";

export type CreateContextType={
    cart :ProductType[],
    addToCart:(prod:ProductType)=>void,
    removeFromCart:( id: number)=>void
}


//creat context obj
export const CreateContextObj = createContext<CreateContextType>({
cart:[],
addToCart:(p:ProductType)=>{},
removeFromCart :(id:number)=>{},
});

type ContextProps ={
    children:ReactNode;
}



function Context(props:ContextProps) {

    const  [cart, setCard] = useState<ProductType[]>([]);

    function addToCart(newProduct:ProductType){
   setCard([...cart,newProduct])
    }

    function removeFromCart(prodId:number){
        let copyCart = [...cart];
        let index = cart.findIndex(p=>p.id===prodId) //prodId =102

        //if product found
        if(index!==-1){
            copyCart.splice(index,1)
            setCard(copyCart)
        }
    }
  return (
    <div>
      <CreateContextObj.Provider value={{cart, addToCart, removeFromCart}}>{props.children} </CreateContextObj.Provider>
    </div>
  )
}

export default Context
