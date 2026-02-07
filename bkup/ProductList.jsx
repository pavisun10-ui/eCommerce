
// import ButtonField from "../CommonUIElements/ButtonField";
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";
import Button from '@mui/material/Button';
import "./Product.css";


const ProductList = ({ products = [] }) => {
  const navigate = useNavigate();

  const displayStar = (count) => {
    const numericRating = Math.round(Number(count)) || 0;
    const filledStars = "★".repeat(numericRating);
    const emptyStars = "☆".repeat(5 - numericRating);
    return filledStars + emptyStars;
  };

  const handleProductNavigation = (id) => {
    navigate(`ProductDetail/${id}`);
  };

 const { cartState, setCartState } = useContext(CartContext);


const handleAddToCart = (product)=>{
 setCartState((prevCart) => {
    const existingProduct = prevCart.find((item) => item.id === product.id);
    if (existingProduct) {
      return prevCart.map((item) =>
        item.id === product.id 
          ? { ...item, quantity: (item.quantity || 1) + 1 } 
          : item
      );
    }
    return [...prevCart, { ...product, quantity: 1 }];
  });
}

  return (
    <>
      <div className="productGrid">
        {products.map((product) => (
          <div className="cardStyle" key={product.id}>
            <div className="image-box">
              <img
                src={product.image}
                alt={product.title}
                 onClick={() => {
                  handleProductNavigation(product.id);
                }}
              />
            </div>
            <div className="text-box">
              <h4 className="text-box-title"
                onClick={() => {
                  handleProductNavigation(product.id);
                }}>{product.title}
              </h4>
              <p className="text-box-content"><strong>Category:</strong> {product.category}</p>
              <p className="text-box-price">₹{product.price}</p>
              <p className="text-box-rating">
                Rating:
                <span style={{ color: "gold", fontSize: "18px" }}>
                  {displayStar(product.rating.rate)}
                </span>
              </p>
                <Button onClick={()=>handleAddToCart(product)} variant="contained">
      Add To Cart
    </Button>
              {/* <ButtonField onClick={()=>handleAddToCart(product)}>Add To Cart</ButtonField> */}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductList;
