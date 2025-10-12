// src/auth/Protected.jsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

// Blocks guests. Requires any authenticated user.
const Protected = () => {
  const user = useSelector((s) => s.auth?.user);
  const location = useLocation();
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return <Outlet />;
};

// Blocks logged-in users from public pages (login/register/forgot).
export const PublicRoute = () => {
  const user = useSelector((s) => s.auth?.user);
  return user ? <Navigate to="/" replace /> : <Outlet />;
};

// Only sellers and admins can pass.
export const SellerRoutes = () => {
  const user = useSelector((s) => s.auth?.user);
  if (!user) return <Navigate to="/login" replace />;
  const allowed = user.userType === "seller" || user.userType === "admin";
  return allowed ? <Outlet /> : <Navigate to="/" replace />;
};

// Only admins can pass.
export const AdminRoutes = () => {
  const user = useSelector((s) => s.auth?.user);
  if (!user) return <Navigate to="/login" replace />;
  const allowed = user.userType === "admin";
  return allowed ? <Outlet /> : <Navigate to="/" replace />;
};

export default Protected;
