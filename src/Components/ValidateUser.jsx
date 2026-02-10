import Login from "./Login/Login.jsx";
import Register from "./Login/Register.jsx";

const ValidateUser = ({ children }) => {
  const token = localStorage.getItem("Token");

  return (
    <>
      {token ? (
        children
      ) : (
        <>
          <Login />
          <Register />
        </>
      )}
    </>
  );
};

export default ValidateUser;
