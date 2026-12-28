import React from "react";
import { IoMdReturnRight } from "react-icons/io";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import Loader from "./Loader";

function PrivateRoute({ children, allowedRole = [] }) {
  const { user, token, isAuthenticated, isLoading } = useSelector(
    (store) => store.auth
  );

  if (isLoading) {
    return <Loader />;
  }

  // user authenticated hai

  if (!isAuthenticated || !token) {
    return <Navigate to="/" replace />;
  }

  // user authenticated to hai but as a user but agr wo admin k route ko access krny ki try krta hai to
  if (allowedRole.length && !allowedRole.includes(user?.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

export default PrivateRoute;
