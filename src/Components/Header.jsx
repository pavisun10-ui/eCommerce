import { useNavigate } from "react-router-dom";
import Logo from "../assets/logo.jpeg";
import { useContext } from "react";
import { CartContext } from "../Components/Context/CartContext";

import "./header.css";

const Header = () => {
  const navigate = useNavigate();
  const contextData = useContext(CartContext);

  const handleRedirect = () => {
    navigate("/Products");
  };

  return (
    <div className="headerDiv">
      <div className="startDiv">
        <img src={Logo} alt="logo" onClick={handleRedirect} />
      </div>
      <div className="endDiv">
        <p className="cart-icon" onClick={() => navigate("/Cart")}>
          &#128722;&#xFE0E;
        </p>
        <span className="cart-badge">
          {contextData?.cartState?.reduce(
            (total, item) => total + item.quantity,
            0,0 ) || 0}
        </span>
      </div>
    </div>
  );
};

export default Header;
