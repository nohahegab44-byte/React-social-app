// AuthContextProvider.jsx
import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AuthUserContext = createContext();

export default function AuthContextProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
      fetchUserData(token);
    } else {
      localStorage.removeItem("token");
      setUserData(null);
    }
  }, [token]);

  const fetchUserData = async (tokenValue) => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BASE_URL}users/profile-data`, {
        headers: { token: tokenValue }
      });
      setUserData(res.data.data.user);
      console.log(res.data.data.user)
    } catch (err) {
      console.error(err);
      setUserData(null);
    }
  };
    
  console.log(userData)
  const logout = () => {
    setToken(null);
    setUserData(null);
  };

  return (
    <AuthUserContext.Provider value={{ token, setToken, userData, setUserData, logout }}>
      {children}
    </AuthUserContext.Provider>
  );
}
