import { useContext, useState } from "react";
import { CartContext } from "../Components/Context/CartContext";
// import Loader from "./CommonUIElements/Loader";

const Cart = () => {
  const [loading, setLoading] = useState(true);
  const { cartState } = useContext(CartContext);
  const totalAmount = cartState
    .reduce((acc, item) => acc + item.price * item.quantity, 0)
    .toFixed(2);

  return (
    <>
      <div className="product-container-parent">
        {cartState.length > 0 ? (
          cartState.map((cartItem, index) => (
            <div className="product-container" key={index}>
              <div className="product-container-imageDiv">
                <img src={cartItem.image} alt={cartItem.title} />
              </div>
              <div className="product-container-contentDiv">
                <h4>{cartItem.title}</h4>
                <p>Qty: {cartItem.quantity}</p>
                <p>Price: ₹{cartItem.price}</p>

                {cartState.length > 0 && (
                  <div className="cart-summary">
                    <h3>Grand Total: ₹{totalAmount}</h3>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <p>Your cart is empty. Add some items!</p>
        )}
      </div>
    </>
  );
};

export default Cart;
