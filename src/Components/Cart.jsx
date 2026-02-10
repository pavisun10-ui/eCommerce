import { useContext } from "react";
import { CartContext } from "../Components/Context/CartContext";
import ButtonField from "./CommonUIElements/ButtonField";
import { useNavigate } from "react-router-dom";
import DeleteIcon from "@mui/icons-material/Delete";

const Cart = () => {
  // const { cartState,setCartState} = useContext(CartContext);
  const { cartState, dispatch } = useContext(CartContext);
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (cartState.length > 0) {
      const totalAmount = cartState
        .reduce((acc, item) => acc + item.price * item.quantity, 0)
        .toFixed(2);

        const totalQuantity = cartState.reduce((acc,item)=>acc+item.quantity,0)

      const generatedID =
        Math.floor(Math.random() * (500000 - 1000 + 1)) + 1000;

      navigate("/Invoice", {
        state: {
          items: cartState,
          total: totalAmount,
          invoiceID: generatedID,
          purchasedAt: new Date().toLocaleString(),
          quantity:totalQuantity,
        },
      });
      dispatch({ type: "CLEAR_CART" });
    } else {
      alert("Your cart is empty!");
    }
  };

  return (
    <>
      <div className="cart-container-parent">
        {cartState.length > 0 ? (
          cartState.map((cartItem, index) => (
            <div className="cart-container" key={index}>
              <div className="cart-image">
                <img src={cartItem.image} alt={cartItem.title} />
              </div>

              <div className="cart-content">
                <h4>{cartItem.title}</h4>
                <p>Qty: {cartItem.quantity}</p>
                <p>Price: ₹{cartItem.price}</p>
              </div>
              <div className="cart-buttons">
                <ButtonField
                  onClick={() =>
                    dispatch({ type: "REMOVE_ITEM", payload: cartItem.id })
                  }
                >
                  -
                </ButtonField>

                <span style={{ margin: "0 10px", fontWeight: "bold" }}>
                  {cartItem ? cartItem.quantity : 0}
                </span>
                <ButtonField
                  style={{ marginRight: "10px" }}
                  onClick={() =>
                    dispatch({ type: "ADD_ITEM", payload: cartItem })
                  }
                >
                  +
                </ButtonField>
                <ButtonField
                  style={{ marginRight: "10px" }}
                  onClick={() =>
                    dispatch({ type: "DELETE_ITEM", payload: cartItem.id })
                  }
                >
                  <DeleteIcon />
                </ButtonField>
              </div>
            </div>
          ))
        ) : (
          <p>Your cart is empty. Add some items!</p>
        )}
        {cartState.length > 0 && (
          <div className="cart-summary">
             <ButtonField onClick={handleCheckout}>Checkout</ButtonField>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
