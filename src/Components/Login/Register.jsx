import { useState } from "react";
import InputField from "../CommonUIElements/InputField";
import ButtonField from "../CommonUIElements/ButtonField";
import { useNavigate,Link } from "react-router-dom"; 
import "./Login.css"; 

const Register = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState(""); 
  const [newpassword, setNewPassword] = useState(""); 

  const navigate = useNavigate();

  const handleRegisterClick =  () => {
    
      navigate("/admin/products");
   };
  return (
    <div className="topdiv">
      <div className="loginDiv">
        <h2>Register</h2>
        <InputField
          style={{ marginRight: "15px", marginBottom: "25px" }}
          className="login_Input"
          type="text"
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="FirstName"
          value={firstName}
        />
         <InputField
          style={{ marginRight: "15px", marginBottom: "25px" }}
          className="login_Input"
          type="text"
          onChange={(e) => setLastName(e.target.value)}
          placeholder="LastName"
          value={lastName}
        />
        <InputField
          className="login_Input"
          style={{ marginRight: "15px" ,marginBottom: "25px"}}
          type="text"
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          value={password}
        />
         <InputField
          className="login_Input"
          style={{ marginRight: "15px",marginBottom: "25px" }}
          type="text"
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="New Password"
          value={newpassword}
        />
         
        <ButtonField onClick={handleRegisterClick} className="btn-login">
          Register
        </ButtonField>
        <h4>Already have an account?</h4>
        <Link className="navLink" to="/Login">Login</Link> 
      </div>
    </div>
  );
};

export default Register;
