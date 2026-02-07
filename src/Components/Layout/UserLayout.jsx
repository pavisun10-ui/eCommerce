import { Outlet,Link } from "react-router-dom";
import Header from "../Header"; 

const UserLayout = () => {
  return (
    <div className="layoutDiv">      
        <Header /> 
        <main>
          <nav>
            <Link className="navLink" to="/Home">Home</Link>
            <Link className="navLink" to="Products">Products</Link>
            <Link className="navLink" to="Cart">Cart</Link>
            <Link className="navLink" to="Invoice">Invoice</Link>
          </nav>
          <Outlet />
        </main>      
    </div>
  );
};

export default UserLayout;
