import { useEffect, useState } from "react";
import axios from "axios";
import './Product.css';

const ProductFilter = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("all");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [sortBy, setSortBy] = useState("default");


  useEffect(() => {
    axios.get("https://fakestoreapi.com/products").then((response) => {
      setProducts(response.data);
    });
  }, []);

  const displayProducts = products
    .filter((prod) => {
      const matchesCategory = category === "all" || prod.category === category;
      const actualMin = minPrice === "" ? 0 : Number(minPrice);
      const actualMax = maxPrice === "" ? Infinity : Number(maxPrice);
      const matchesPrice = prod.price >= actualMin && prod.price <= actualMax;
      return matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      if (sortBy === "low to high") return a.price - b.price;
      if (sortBy === "high to low") return b.price - a.price;
      if (sortBy === "rating") return b.rating.rate - a.rating.rate;
      if (sortBy === "popularity") return b.rating.count - a.rating.count;
      return 0;
    });

  const displayStar = (count) => {
    const numericRating = Math.round(Number(count)) || 0;
    const filledStars = "★".repeat(numericRating);
    const emptyStars = "☆".repeat(5 - numericRating);
    return filledStars + emptyStars;
  };

  return (
    <>
      <h1>Product Filter & Sort</h1>
      <div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="men's clothing">Men's Clothing</option>
          <option value="jewelery">Jewelery</option>
          <option value="electronics">Electronics</option>
          <option value="women's clothing">Women's Clothing</option>
        </select>

        <input
          style={{ marginRight: "15px" }}
          type="number"
          onChange={(e) => setMinPrice(e.target.value)}
          placeholder="Min Price"
        />

        <input
          style={{ marginRight: "15px" }}
          type="number"
          onChange={(e) => setMaxPrice(e.target.value)}
          placeholder="Max Price"
        />

        <select
           value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Sort By</option>
          <option value="low to high">Price Low to High</option>
          <option value="high to low">Price High to Low</option>
          <option value="rating">Rating</option>
          <option value="popularity">Popularity</option>
        </select>
      </div>

      <div className="productGrid">
        {displayProducts.map((product) => (
          <div className="cardStyle" key={product.id}>
            <p>{product.title}</p>
            <p>Category: {product.category}</p>
            <p>&#8377;{product.price}</p>
            <p>
              Rating:
              <span style={{ color: "gold", fontSize: "20px" }}>
                {displayStar(product.rating.rate)}
              </span>
            </p>
            <p>Popularity: {product.rating.count}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductFilter;
