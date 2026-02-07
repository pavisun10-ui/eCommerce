import { AuthContext } from "./AuthContext"
import { useState } from "react";

const AuthProvider = ({children}) => {

const [user, setUser] = useState(null);

const login = (userData) => {
    setUser(userData);  
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
  };

  return (
    <>
    <AuthContext.Provider value={{user, login, logout}}>
        {children}
    </AuthContext.Provider>
    </>
    
  )
}

export default AuthProvider