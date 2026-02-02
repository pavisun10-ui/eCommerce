import { useState } from "react"
import { CartContext } from "./CartContext"

const CartProvider = ({children}) => {

const [cartState,setCartState] = useState([]);

  return (
    <>
    <CartContext.Provider value={{cartState,setCartState}}>
        {children}
    </CartContext.Provider>
    </>
    
  )
}

export default CartProvider