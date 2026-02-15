import "./App.css";
import { Route, Routes, Navigate } from "react-router";
import Login from "./Components/Login/Login.jsx";
import UserLayout from "./Components/Layout/UserLayout.jsx";
import ProductDetail from "./Components/Products/ProductDetail.jsx";
import Cart from "./Components/Cart.jsx";
import NotFoundPage from "./Components/NotFoundPage.jsx";
import ValidateUser from "./Components/ValidateUser.jsx";
import Home from "./Components/Home.jsx";
import Invoice from "./Components/Invoice.jsx";
import AdminLayout from "./Components/Layout/AdminLayout.jsx";
import { lazy, Suspense, useContext } from "react";
import { AuthContext } from "./Components/Context/AuthContext";
import AdminProducts from "./Components/AdminProducts.jsx";
import Register from "./Components/Login/Register.jsx";
import ErrorBoundary from "./Components/ErrorBoundary.jsx";

export function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
const Products = lazy(() =>
  delay(2000).then(() => import("./Components/Products/Products")),
);

function App() {
  const { user } = useContext(AuthContext);

  const renderRoutes = () => {
    if (!user) {
      return (
        <Routes>
          <Route path="*" element={<Login />} />
          <Route path="/Register" element={<Register />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      );
    } else if (user.role === "admin") {
      return (
        <Routes>
          <Route path="/" element={<Navigate to="/admin/products" replace />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="products" element={<AdminProducts />} />
          </Route>
          {/* <Route path="AdminProducts" element={<AdminProducts />} /> */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      );
    }

    // Default User Routes
    return (
      <Routes>
        <Route
          path="/"
          element={
            <ErrorBoundary>
              <ValidateUser>
                <UserLayout />
              </ValidateUser>
            </ErrorBoundary>
          } >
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
    <ErrorBoundary>
      <Suspense fallback={<h3>Loading Page...</h3>}>{renderRoutes()}</Suspense>
    </ErrorBoundary>
  );
}

export default App;
