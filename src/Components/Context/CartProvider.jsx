// import { useState } from "react"
// import { CartContext } from "./CartContext"


// const CartProvider = ({children}) => {

// const [cartState,setCartState] = useState([]);

//   return (
//     <>
//     <CartContext.Provider value={{cartState,setCartState}}>
//         {children}
//     </CartContext.Provider>
//     </>
    
//   )
// }

// export default CartProvider


import { useReducer } from "react";
import { CartContext } from "./CartContext";

const cartReducer = (state, action) => {
 switch (action.type) {
    case "ADD_ITEM": {
      const existingProduct = state.find((item) => item.id === action.payload.id);
      if (existingProduct) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
       return [...state, { ...action.payload, quantity: 1 }];
    }

    case "REMOVE_ITEM": {
      const existingProduct = state.find((item) => item.id === action.payload);
      if (!existingProduct) return state;
      if (existingProduct.quantity > 1) {
        return state.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
       return state.filter((item) => item.id !== action.payload);
    }

    case "DELETE_ITEM":{
      return state.filter((item) => item.id !== action.payload);
    
    }

    case "CLEAR_CART":
      return [];

    default:
      return state;
  }
}; 

const CartProvider = ({ children }) => {
  const [cartState, dispatch] = useReducer(cartReducer, []);

  return (
    <CartContext.Provider value={{ cartState, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;