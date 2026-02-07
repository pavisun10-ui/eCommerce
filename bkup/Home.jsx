import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts } from "../Services/api";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";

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
  //   if (products.length > 0 && !isPaused) {
  //     const interval = setInterval(() => {
  //       nextSlide();
  //     }, 3500);
  //     return () => clearInterval(interval);
  //   }
  // }, [products, isPaused]);
if (products.length > 0 && !isPaused) {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev >= products.length - itemsVisible ? 0 : prev + 1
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
              // <div
              //   key={product.id}
              //   className="product-card"
              //   onClick={() =>
              //     navigate(`/Products/ProductDetail/${product.id}`)
              //   }
              // >
              //   <div className="img-container">
              //     <img src={product.image} alt={product.title} />
              //   </div>
              //   <div className="product-info">
              //     <h3>{product.title.substring(0, 25)}...</h3>
              //     <p className="price">${product.price}</p>
              //   </div>
              // </div>
              <Card sx={{ 
      minWidth: `calc(100% / ${itemsVisible} - 50px)`, 
      margin: "0 10px", 
      flexShrink: 0 
    }} key={product.id}>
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
                    sx={{ objectFit: "contain", p: 2 }}
                  />
                  <CardContent>
                    <Typography gutterBottom variant="h6" component="div" noWrap>
                      {product.title.length > 25 
      ? `${product.title.substring(0, 25)}...` 
      : product.title}
                    </Typography>
                    <Typography
                     variant="body1" color="primary.main" fontWeight="bold"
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
