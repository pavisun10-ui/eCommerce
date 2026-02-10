import { Outlet,Link } from "react-router-dom";
import Header from "../Header"; 

const AdminLayout = () => {
  return (
    <div className="layoutDiv">      
        <Header /> 
        <main>
          <nav>
            <Link className="navLink" to="/admin/products">Home</Link>          
          </nav>
          <Outlet />
        </main> 
         <footer>Admin Footer</footer>     
    </div>
  );
};

export default AdminLayout;
