import { useEffect, useState } from "react";
import ProductCardProps from "./ProductCardProps";
import axios from "axios";

const ProductProps = () => {
  //   const products = [
  //     { id: 1, productName: "iphone15", price: 75000, isInStock: true },
  //     { id: 2, productName: "Samsung S23", price: 65000, isInStock: false },
  //     { id: 3, productName: "OnePlus 12", price: 55000, isInStock: true },
  //   ];

  const [products, setProducts] = useState([]);
  useEffect(() => {
    axios.get("https://fakestoreapi.com/products").then((response) => {
      setProducts(response.data);
    });
  }, []);

  return (
    <>
      <ProductCardProps products={products} />
    </>
  );
};

export default ProductProps;
