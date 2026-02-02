import { useEffect, useState } from "react";
import { getProducts } from "../../Services/api";
import ProductList from "./ProductList";
import SelectField from "../CommonUIElements/SelectField";
import InputField from "../CommonUIElements/InputField";
import Loader from "../CommonUIElements/Loader";


const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [loading, setLoading] = useState(true);

  const sortOptions = ["low to high", "high to low", "rating", "popularity"];

  useEffect(() => {   
    const fetchProduct = async () => {  
      const data = await getProducts( );
        setProducts(data || []);
        const uniqueCategory = [
          ...new Set( data.map((p) => p.category))];
        setCategories(uniqueCategory);
        setLoading(false);     
    };
    fetchProduct();
  }, []);

  const filteredProducts = products
    .filter((prod) => {
      const matchesCategory =
        selectedCategory === "all" || prod.category === selectedCategory;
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

  return (
    <>
      <h1 style={{ margin: "10px 10px 20px 10px" }}>Product Filter & Sort</h1>
      <div>
        <SelectField
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          options={categories}
          label="All Categories"
        />

        <InputField
          style={{ marginRight: "15px" }}
          type="number"
          onChange={(e) => setMinPrice(e.target.value)}
          placeholder="Min Price"
          value={minPrice}
        />

        <InputField
          style={{ marginRight: "15px" }}
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          placeholder="Max Price"
        />

        <SelectField
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          options={sortOptions}
          label="Sort By"
        />
      </div>

      {loading ? (
        <div  className="loader-parent">
       <Loader/>
        </div>) : (  
        <ProductList products={filteredProducts} />
      )}
    </>
  );
};

export default Products;
