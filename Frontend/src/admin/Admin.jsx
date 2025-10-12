// src/admin/Admin.jsx
import { Routes, Route, NavLink } from "react-router-dom";

const AdminHome = () => (
  <div className="rounded-2xl border border-border-info-color bg-theme-bg-light p-5 text-white">
    <h2 className="text-xl font-semibold mb-3">Admin Dashboard</h2>
    <p className="text-body-text-color">Welcome to the admin panel.</p>
  </div>
);

const AdminUserDashboard = () => (
  <div className="rounded-2xl border border-border-info-color bg-theme-bg-light p-5 text-white">
    <h2 className="text-xl font-semibold mb-3">User Dashboard</h2>
    <p className="text-body-text-color">Manage users, roles, and permissions here.</p>
  </div>
);

const AdminAuctions = () => (
  <div className="rounded-2xl border border-border-info-color bg-theme-bg-light p-5 text-white">
    <h2 className="text-xl font-semibold mb-3">Auctions</h2>
    <p className="text-body-text-color">Review and moderate auctions.</p>
  </div>
);

const Admin = () => {
  const link =
    "px-3 py-2 rounded-lg no-underline text-body-text-color hover:text-white hover:bg-theme-bg-light";
  const active =
    "px-3 py-2 rounded-lg no-underline text-white bg-theme-bg-light";

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-6 text-white">
      <h1 className="text-2xl font-bold text-heading-color mb-4">Admin</h1>

      <nav className="mb-4 flex gap-2">
        <NavLink to="/admin" end className={({ isActive }) => (isActive ? active : link)}>
          Dashboard
        </NavLink>
        <NavLink
          to="/admin/user-dashboard"
          className={({ isActive }) => (isActive ? active : link)}
        >
          User Dashboard
        </NavLink>
        <NavLink
          to="/admin/auctions"
          className={({ isActive }) => (isActive ? active : link)}
        >
          Auctions
        </NavLink>
      </nav>

      <Routes>
        <Route index element={<AdminHome />} />
        <Route path="user-dashboard" element={<AdminUserDashboard />} />
        <Route path="auctions" element={<AdminAuctions />} />
        <Route path="*" element={<AdminHome />} />
      </Routes>
    </div>
  );
};

export default Admin;
