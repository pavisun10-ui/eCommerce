import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductsDetail } from "../../Services/api";
import { CartContext } from "../Context/CartContext";
import ButtonField from "../CommonUIElements/ButtonField";
import Loader from "../CommonUIElements/Loader";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [productQuantity, setProductQuantity] = useState(1);
  const { cartState, setCartState } = useContext(CartContext);
  const navigate = useNavigate();

  const displayStar = (count) => {
    const numericRating = Math.round(Number(count)) || 0;
    const filledStars = "★".repeat(numericRating);
    const emptyStars = "☆".repeat(5 - numericRating);
    return filledStars + emptyStars;
  };

  useEffect(() => {
    const fetchProductDetail = async () => {
      const data = await getProductsDetail(id);
      if (!data) {
        navigate("*");
      } else {
        setProduct(data);
      }
      setLoading(false);
    };
    fetchProductDetail();
  }, [id]);

  const handleAddToCart = () => {
    if (productQuantity === 0) return;
    setCartState((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);
      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item,
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  return (
    <>
      <div className="product-container-parent">
        {loading ? (
          <div className="loader-parent">
            <Loader />
          </div>
        ) : (
          <div className="product-container">
            <div className="product-container-imageDiv">
              <img src={product?.image} alt={product?.title} />
            </div>
            <div className="product-container-contentDiv">
              <h2>{product?.title}</h2>
              <p>
                <span style={{ color: "gold", fontSize: "25px" }}>
                  {displayStar(product?.rating?.rate)}
                </span>
              </p>
              <p className="justify-text">
                <strong>Description:</strong> {product?.description}
              </p>
              <p className="product-container-contentPrice">
                ₹{product?.price}
              </p>
              <div className="product-container-quantity">
                <ButtonField
                  onClick={() =>
                    setProductQuantity((prevQuantity) => {
                      return 1 ? 1 : prevQuantity - 1;
                    })
                  }
                >-</ButtonField>
                <span>{productQuantity}</span>
                <ButtonField
                  onClick={() =>
                    setProductQuantity((prevQuantity) => prevQuantity + 1)
                  }
                >
                  +
                </ButtonField>
              </div>
              <ButtonField onClick={() => handleAddToCart(product)}>
                Add to Cart
              </ButtonField>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ProductDetail;
