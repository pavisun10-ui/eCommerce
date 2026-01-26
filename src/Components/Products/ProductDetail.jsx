import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`).then((response) => {
      setProduct(response.data);
    });
  }, [id]);

  if (!product) {
    return <div style={{ padding: "20px" }}>Loading Product Details...</div>;
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" ,gap:"10px"}}>
      <div style={{ border: "1px solid #aca7a7" }}>
        <img
          src={product.image}
          alt={product.title}
          style={{ width: "100px", marginTop: "20px" }}
        />
      </div>
      <div style={{ border: "1px solid #aca7a7" , padding:"10px"}}>
        <h4>{product.title}</h4>
        <p>Category: {product.category}</p>
        <p><strong>Description:</strong> {product.description}</p>
        <p style={{ color: "green" }}>₹{product.price}</p>
        <p>
          <strong>Rating:</strong> {product.rating?.rate}</p>
      </div>
    </div>
  );
};

export default ProductDetail;
