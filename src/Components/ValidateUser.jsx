import Login from "./Login";

const ValidateUser = ({ children }) => {
   const token = localStorage.getItem("Token");

  return (
    <>
      {token ? children : <Login />}
    </>
  );
};

export default ValidateUser;