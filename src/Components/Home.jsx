import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts } from "../Services/api";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const navigate = useNavigate();

  const itemsVisible = 4;

  useEffect(() => {
    const fetchProduct = async () => {
      const data = await getProducts();
      setProducts(data || []);
    };
    fetchProduct();
  }, []);

  useEffect(() => {
    if (products.length > 0 && !isPaused) {
      const interval = setInterval(() => {
        nextSlide();
      }, 3500);
      return () => clearInterval(interval);
    }
  }, [products, isPaused, currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev >= products.length - itemsVisible ? 0 : prev + 1,
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? products.length - itemsVisible : prev - 1,
    );
  };

  return (
    <div className="home-container">
      <h2 className="section-title">Featured Products</h2>

      <div
        className="carousel-wrapper"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <button className="arrow left" onClick={prevSlide}>
          &#10094;
        </button>

        <div className="carousel-content">
          <div
            className="product-track"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsVisible)}%)`,
            }}
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="product-card"
                onClick={() =>
                  navigate(`/Products/ProductDetail/${product.id}`)
                }
              >
                <div className="img-container">
                  <img src={product.image} alt={product.title} />
                </div>
                <div className="product-info">
                  <h3>{product.title.substring(0, 25)}...</h3>
                  <p className="price">${product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="arrow right" onClick={nextSlide}>
          &#10095;
        </button>
      </div>
    </div>
  );
};

export default Home;
