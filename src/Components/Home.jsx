import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts } from "../Services/api";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import FlashSaleItem from "./FlashSaleItem";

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
        setCurrentIndex((prev) =>
          prev >= products.length - itemsVisible ? 0 : prev + 1,
        );
      }, 3500);
      return () => clearInterval(interval);
    }
  }, [products.length, isPaused, itemsVisible]);

  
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
      <FlashSaleItem />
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
            }}>
            {products.map((product) => (
              <Card
                sx={{
                  minWidth: `calc(100% / ${itemsVisible})`,
                  // margin: "0 10px",
                  boxShadow: 'none',
                  p: 0.5,
                  flexShrink: 0,
                }}
                key={product.id}
              >
                <CardActionArea
                  onClick={() =>
                     navigate(`/Products/ProductDetail/${product.id}`)
                  }
                >
                  <CardMedia
                    component="img"
                    height="150"
                    image={product.image}
                    alt={product.title}
                    sx={{ objectFit: "contain", p: 1 }}
                  />
                  <CardContent>
                    <Typography
                      gutterBottom
                      variant="h6"
                      component="div"
                      noWrap
                    >
                      {product.title.length > 25
                        ? `${product.title.substring(0, 25)}...`
                        : product.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      color="primary.main"
                      fontWeight="bold"
                    >
                      ${product.price}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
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
