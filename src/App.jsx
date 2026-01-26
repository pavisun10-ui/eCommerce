import "./App.css";
import { Route, Routes } from "react-router";
import  Layout  from "./Components/Layout.jsx";
import Products from "./Components/Products/Products";
import ProductDetail from "./Components/Products/ProductDetail.jsx";

function App() {
  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Products />}></Route>
          <Route path="/ProductDetail/:id" element={<ProductDetail />}></Route>
        </Routes>
      </Layout>
    </>
  );
}

export default App;
