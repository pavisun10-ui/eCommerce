import ButtonField from "../CommonUIElements/ButtonField";
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActions from "@mui/material/CardActions";

import "./Product.css";

const ProductList = ({ products = [] }) => {
  const navigate = useNavigate();

  const displayStar = (count) => {
    const numericRating = Math.round(Number(count)) || 0;
    const filledStars = "★".repeat(numericRating);
    const emptyStars = "☆".repeat(5 - numericRating);
    return filledStars + emptyStars;
  };

  // const handleProductNavigation = (id) => {
  //   navigate(`ProductDetail/${id}`);
  // };

  // const { cartState, setCartState } = useContext(CartContext);
  // const { dispatch } = useContext(CartContext);
  const { cartState, dispatch } = useContext(CartContext);

  // const handleIncrease = () => {
  //   if (product) dispatch({ type: "ADD_ITEM", payload: product });
  // };

  // const handleDecrease = () => {
  //   if (product) dispatch({ type: "REMOVE_ITEM", payload: product.id });
  // };

  return (
    <>
      <Grid container spacing={3}>
        {products.map((product) => {
          // FIX: Define cartItem inside the loop so 'product' is available
          const cartItem = cartState.find((item) => item.id === product.id);
          return (
            <Grid key={product.id} size={4}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  borderRadius: 0,
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxSizing: "border-box",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                }}
              >
                <CardMedia
                  component="img"
                  height="150"
                  image={product.image}
                  alt={product.title}
                  sx={{ objectFit: "contain", p: 2, cursor: "pointer" }}
                  onClick={() =>
                    navigate(`/Products/ProductDetail/${product.id}`)
                  }
                />
                <CardContent>
                  <Typography
                    gutterBottom
                    variant="subtitle2"
                    component="div"
                    sx={{
                      fontWeight: "bold",
                      height: "2em",
                      overflow: "hidden",
                      mb: 1,
                    }}
                  >
                    {product.title.length > 40
                      ? `${product.title.substring(0, 40)}...`
                      : product.title}
                  </Typography>
                  <Typography
                    variant="body1"
                    component="div"
                    sx={{ color: "text.secondary", mb: 1 }}
                  >
                    <strong>Category:</strong> {product.category}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="primary.main"
                    fontWeight="bold"
                  >
                    ${product.price}
                  </Typography>
                  <Typography variant="body3">
                    Rating:
                    <span style={{ color: "gold", fontSize: "18px" }}>
                      {displayStar(product.rating.rate)}
                    </span>
                  </Typography>
                </CardContent>
                <CardActions sx={{ justifyContent: "center", mb: 3 }}>
              
                  <ButtonField
                    onClick={() =>
                      dispatch({ type: "REMOVE_ITEM", payload: product.id })
                    }
                  >
                    -
                  </ButtonField>

                  <span style={{ margin: "0 15px", fontWeight: "bold" }}>
                    {cartItem ? cartItem.quantity : 0}
                  </span>

                   
                  <ButtonField
                    onClick={() =>
                      dispatch({ type: "ADD_ITEM", payload: product })
                    }
                  >
                    +
                  </ButtonField>
                </CardActions>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </>
  );
};

export default ProductList;
