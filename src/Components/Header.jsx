import { useNavigate } from "react-router-dom";
import Logo from "../assets/logo.jpeg";
import { useContext } from "react";
import { CartContext } from "../Components/Context/CartContext";
import Badge from "@mui/material/Badge";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import IconButton from "@mui/material/IconButton";
import LogoutIcon from '@mui/icons-material/Logout';

import "./header.css";
import { AuthContext } from "./Context/AuthContext";

const Header = () => {
  const navigate = useNavigate();
  const contextData = useContext(CartContext);
   const { logout } = useContext(AuthContext);

  const handleRedirect = () => {
    navigate("/Products");
  };

  const handleLogout = () => {
    if (logout) logout();
    //   localStorage.removeItem("token");
    // localStorage.removeItem("userRole");
     navigate("/login", { replace: true });
  };

  return (
    <div className="headerDiv">
      <div className="startDiv">
        <img src={Logo} alt="logo" onClick={handleRedirect} />
      </div>
      <div className="endDiv">
        <IconButton onClick={() => navigate("/Cart")}>
          <Badge
            badgeContent={
              contextData?.cartState?.reduce(
                (total, item) => total + item.quantity,
                0,
                0,
              ) || 0
            }
            sx={{
              "& .MuiBadge-badge": {
                color: "black",  
                backgroundColor: "white",  
              },
            }}
          >
            <ShoppingCartIcon sx={{ color: "white" }} />
          </Badge>
        </IconButton>
        <IconButton onClick={handleLogout}><LogoutIcon/></IconButton>  
      </div>
    </div>
  );
};

export default Header;
