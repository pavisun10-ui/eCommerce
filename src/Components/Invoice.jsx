import { useLocation } from "react-router-dom";
import Grid from '@mui/material/Grid';

const Invoice = () => {
  const location = useLocation();

  const { items, total, invoiceID, purchasedAt,quantity } = location.state || {};

  if (!items) {
    return <p>Your cart is empty. Add some items!</p>;
  }

  return (
    <>
      <h2>Invoice</h2>
      <Grid container spacing={2}>
        <Grid size={8}>
             <div className="cart-container invoice-content" >
        <p>
          <strong>Invoice ID:</strong> #{invoiceID}
        </p>
        <p>
          <strong>Date & Time:</strong> {purchasedAt}
        </p>
      </div>

      <div className="cart-container-parent" style={{padding:"20px 0px"}}>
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
        </Grid>
         <Grid size={4}>
          
      <div className="cart-container" style={{gridTemplateColumns: "auto"}}>
        <div className="cart-summary">
          <h3 style={{textDecoration:"underline"}}>Summary</h3>
          <div className="cart-content">
            <p>Total Price: ₹{total}</p>
            <p>Total Quantity: #{quantity}</p>
          </div>
        </div>
      </div>
         </Grid>
      </Grid>
   
    </>
  );
};

export default Invoice;
