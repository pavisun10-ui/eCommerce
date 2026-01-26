import "./Product.css";
import { useNavigate } from "react-router-dom";

const ProductList = ({ products = [] }) => {
  const navigate = useNavigate();

  const displayStar = (count) => {
    const numericRating = Math.round(Number(count)) || 0;
    const filledStars = "★".repeat(numericRating);
    const emptyStars = "☆".repeat(5 - numericRating);
    return filledStars + emptyStars;
  };

  const handleProductNavigation = (id) =>{
   navigate(`/ProductDetail/${id}`)
  }

  return (
    <>
      <div className="productGrid">
        {products.map((product) => (
          <div className="cardStyle" key={product.id}>
            <img
              src={product.image}
              alt={product.title}
              style={{ width: "100px", marginTop: "20px" }}
              onClick={()=>{handleProductNavigation(product.id)}}
            />
            <h4 onClick={()=>{handleProductNavigation(product.id)}}> {product.title} </h4>
            <p>Category: {product.category}</p>
            <p>₹{product.price}</p>
            <p>
              Rating:
              <span style={{ color: "gold", fontSize: "18px" }}>
                {displayStar(product.rating.rate)}
              </span>
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductList;
