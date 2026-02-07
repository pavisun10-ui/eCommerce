import "./App.css";
import { Route, Routes } from "react-router";
import Login from "./Components/Login.jsx";
import UserLayout from "./Components/UserLayout.jsx"; 
import ProductDetail from "./Components/Products/ProductDetail.jsx";
import Cart from "./Components/Cart.jsx";
import NotFoundPage from "./Components/NotFoundPage.jsx";
import ValidateUser from "./Components/ValidateUser.jsx";
import Home from "./Components/Home.jsx";
import Invoice from "./Components/Invoice.jsx";
import AdminLayout from "./Components/AdminLayout.jsx"
import { lazy, Suspense,useContext } from "react";
import { AuthContext } from "./Components/Context/AuthContext";

export function delay(ms){
  return new Promise((resolve)=>setTimeout(resolve,ms))
}
const Products = lazy(() => delay(2000).then(()=>import("./Components/Products/Products")));

function App() {
  const { user } = useContext(AuthContext);

  const renderRoutes = () => {
    if (!user) {
      return (
        <Routes>
          <Route path="*" element={<Login />} />
        </Routes>
      );
    }

    else if (user.role === 'admin') {
      return (
        <Routes>
          <Route path="/*" element={<AdminLayout />} />
        </Routes>
      );
    }

    // Default User Routes
    return (
      <Routes>
        <Route path="/" element={<ValidateUser><UserLayout /></ValidateUser>}>
          <Route path="Home" element={<Home />} />
          <Route path="Products">
            <Route index element={<Products />} />
            <Route path="ProductDetail/:id" element={<ProductDetail />} />
          </Route>
          <Route path="Cart" element={<Cart />} />
          <Route path="Invoice" element={<Invoice />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    );
  };

  return (
    <Suspense fallback={<h3>Loading Page...</h3>}>
      {renderRoutes()}
    </Suspense>
  );
 
}

export default App;
