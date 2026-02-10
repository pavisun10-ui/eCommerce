import { useEffect, useState } from "react";
import Loader from "./CommonUIElements/Loader";
import axios from "axios";

const FlashSaleItem = ({ productId = 1 }) => {
  const [itemData, setItemData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [seconds, setSeconds] = useState(5);

  useEffect(() => {
    const flashSaleData = async () => {
      const response = await axios.get(
        `https://fakestoreapi.com/products/${productId}`,
      );
      setItemData(response.data);
      setLoading(false);
    };

    flashSaleData();
    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsVisible(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [productId]);

  if (!isVisible) return null;

  return (
    <>
      {loading ? (
        <div className="loader-parent">
          <Loader />
        </div>
      ) : (
        <div
          style={{
            background: "#fff3cd",
            padding: "15px",
            border: "1px solid #ffeeba",
            marginBottom: "20px",
          }}
        >
          <h3 style={{ color: "red" }}>🔥 FLASH SALE!</h3>
          <h2>{itemData.title}</h2>
          <p>Price: ${itemData.price}</p>
          <small>Ends in {seconds} seconds...</small>
        </div>
      )}
    </>
  );
};

export default FlashSaleItem;
