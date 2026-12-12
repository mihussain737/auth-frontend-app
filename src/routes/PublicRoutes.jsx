import React from "react";
import { Navigate ,Outlet} from "react-router-dom";

const PublicRoutes = () => {
  const jwtToken = localStorage.getItem("jwtToken");
  if (jwtToken) {
    return <Navigate to="/dashboard" replace />;
  }
  return <div><Outlet></Outlet></div>;
};

export default PublicRoutes;
