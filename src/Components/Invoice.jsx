import { useLocation } from "react-router-dom";

const Invoice = () => {
  const location = useLocation();

  const { items, total, invoiceID, purchasedAt } = location.state || {};

  if (!items) {
    return <p>Your cart is empty. Add some items!</p>;
  }

  return (
    <>
      <h2>Invoice</h2>
      <div className="cart-container">
        <p>
          <strong>Invoice ID:</strong> #{invoiceID}
        </p>
        <p>
          <strong>Date & Time:</strong> {purchasedAt}
        </p>
      </div>

      <div className="cart-container-parent">
        {items.map((cartItem, index) => (
          <div className="cart-container" key={index}>
            <div className="cart-image">
              <img src={cartItem.image} alt={cartItem.title} />
            </div>
            <div className="cart-content">
              <h4>Name: {cartItem.title}</h4>
              <p>Quantity: {cartItem.quantity}</p>
              <p>Price: ₹{cartItem.price}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-container">
        <div className="cart-summary">
          <h3>Summary</h3>
          <div className="cart-content">
            <p>Total Price: ₹{total}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Invoice;
