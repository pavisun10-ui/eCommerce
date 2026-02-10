import { useState, useContext } from "react";
import InputField from "../CommonUIElements/InputField";
import ButtonField from "../CommonUIElements/ButtonField";
import { useNavigate, Link } from "react-router-dom";
import { postLoginDetails } from "../../Services/api";
import "./Login.css";
import { AuthContext } from "../Context/AuthContext";

const Login = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleLoginClick = async () => {
    if (userName === "admin" && password === "password") {
      login({ userName: "admin", role: "admin" });
      navigate("/admin/products");
      return;
    }

    try {
      const data = await postLoginDetails(userName, password);

      if (data?.token) {
        console.log("Login successful, Token:", data.token);
        localStorage.setItem("Token", data.token);
        login({ userName: userName, role: "user" });
        navigate("/Home");
      }
    } catch (error) {
      console.error("Login failed", error);
    }
  };
  return (
    <div className="topdiv">
      <div className="loginDiv">
        <h2>Login</h2>
        <InputField
          style={{ marginRight: "15px", marginBottom: "25px" }}
          className="login_Input"
          type="text"
          onChange={(e) => setUserName(e.target.value)}
          placeholder="UserName"
          value={userName}
        />
        <InputField
          className="login_Input"
          style={{ marginRight: "15px" }}
          type="text"
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          value={password}
        />
        <ButtonField onClick={handleLoginClick} className="btn-login">
          Login
        </ButtonField>
         <h4>To Create an Account</h4>
        <Link className="navLink" to="/Register">Register</Link> 
      </div>
    </div>
  );
};

export default Login;
