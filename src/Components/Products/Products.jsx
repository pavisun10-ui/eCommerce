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
  const [searchTerm, setSearchTerm] = useState("");

  const sortOptions = ["low to high", "high to low", "rating", "popularity"];

  useEffect(() => {
    const fetchProduct = async () => {
      const data = await getProducts();
      setProducts(data || []);
      const uniqueCategory = [...new Set(data.map((p) => p.category))];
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

      const query = searchTerm.toLowerCase();
      const matchesSearch =
        prod.title.toLowerCase().includes(query) ||
        prod.category.toLowerCase().includes(query);

      return matchesCategory && matchesPrice && matchesSearch;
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
      <div>
        <SelectField
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          items={categories}
          defaultVal="all"
          label="All Categories"
        />

        <InputField
          type="number"
          onChange={(e) => setMinPrice(e.target.value)}
          placeholder="Min Price"
          value={minPrice}
        />

        <InputField
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          placeholder="Max Price"
        />

        <SelectField
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          items={sortOptions}
          label="Sort By"
          defaultVal="default"
        />

        <InputField
          type="text"
          placeholder="Search by title or category"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="loader-parent">
          <Loader />
        </div>
      ) : (
        <ProductList products={filteredProducts} />
      )}
    </>
  );
};

export default Products;
