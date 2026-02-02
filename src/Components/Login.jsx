import {  useState } from "react";
import InputField from "./CommonUIElements/InputField";
import ButtonField from "./CommonUIElements/ButtonField";
import { useNavigate } from "react-router-dom";
import { postLoginDetails } from "../Services/api";
import "./Login.css";

const Login = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLoginClick = async () => {
    const data = await postLoginDetails(userName, password);
    console.log("Login successful, Token:", data.token);
    localStorage.setItem("Token", data.token);
    navigate("/Home");
  };

  return (
    <div className="topdiv">
      <div className="loginDiv">
        <h2>Login</h2>
        <InputField
          style={{ marginRight: "15px" }}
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
      </div>
    </div>
  );
};

export default Login;
