const ProductCardProps = ({ products }) => {
  const cardStyle = {
    border: "2px solid #a5a2a2",
    borderRadius: "5px",
    boxShadow: "-2px 2px 5px 0px rgba(0, 0, 0, 0.3)",
  };

  const displayStar = (count) => {
   const numericRating = Math.round(Number(count)) || 0; 
  const filledStars = '★'.repeat(numericRating);
  const emptyStars = '☆'.repeat(5 - numericRating); 
  return filledStars + emptyStars;
  };

  return (
    <>
    <h1>Products</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "1rem",
          marginBottom: "30px",
        }}
      >
        {products.map((product) => (
          <div style={cardStyle} key={product.id}>
            <p>{product.title}</p>
            <img
              style={{ width: "100px", height: "100px", objectFit: "contain" }}
              src={product.image}
              alt=" "
            />
            <p>{product.productName}</p>
            <p
              style={{
                color: product.isInStock ? "Green" : "Red",
              }}
            >
              Price: &#8377;{product.price}
            </p>
            <p>
              {" "}
              Rating:
              <span style={{ color: 'gold', fontSize: '20px' }}>
                {displayStar(product.rating.rate)}
              </span>
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductCardProps;
