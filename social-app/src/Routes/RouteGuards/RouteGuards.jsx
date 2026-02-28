import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthUserContext } from "../../Context/AuthContextProvider/AuthContextProvider";


export const PublicRoute = ({ children }) => {
  const { token } = useContext(AuthUserContext);

  if (token) {
    return <Navigate to="/posts" replace />; 
  }

  return children;
};


export const ProtectedRoute = ({ children }) => {
  const { token } = useContext(AuthUserContext);

  if (!token) {
    return <Navigate to="/login" replace />; 
  }

  return children;
};