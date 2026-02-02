import "./App.css";
import { Route, Routes } from "react-router";
import Login from "./Components/Login.jsx";
import Layout from "./Components/Layout.jsx";
import Products from "./Components/Products/Products";
import ProductDetail from "./Components/Products/ProductDetail.jsx";
import Cart from "./Components/Cart.jsx";
import NotFoundPage from "./Components/NotFoundPage.jsx";
import ValidateUser from "./Components/ValidateUser.jsx";
import CartProvider from "./Components/Context/CartProvider.jsx";
import Home from "./Components/Home.jsx";

function App() {
  return (
    <>
 
       <CartProvider>
        <Routes>
            <Route path="/" element={<Login />}></Route>             
           <Route path="/Login" element={<Login />}></Route>           
          <Route path="/" element={<ValidateUser><Layout /></ValidateUser>} >
                  <Route path="/Home" element={<Home />}></Route>
                  <Route path="Products">
                     <Route index element={<Products />} />
                     <Route path="ProductDetail/:id" element={<ProductDetail />} />
                  </Route>
                  <Route path="Cart" element={<Cart />} />
                </Route>
          <Route
            path="*"element={<ValidateUser><NotFoundPage /></ValidateUser>}
          />  
        </Routes>
      </CartProvider> 
    </>
  );
}

export default App;
