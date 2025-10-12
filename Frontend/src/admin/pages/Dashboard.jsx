// src/admin/pages/Dashboard.jsx
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const user = useSelector((s) => s.auth?.user);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-body-text-color mt-1">
          Welcome{user?.fullName ? `, ${user.fullName}` : ""}! Manage BidFair data and monitor activity.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Link
          to="/dashboard"
          className="rounded-2xl border border-border-info-color bg-theme-bg-light p-5 hover:border-theme-color transition"
        >
          <h3 className="font-semibold mb-2">User Dashboard</h3>
          <p className="text-sm text-body-text-color">
            Jump to the user view to test flows quickly.
          </p>
        </Link>

        <Link
          to="/admin"
          className="rounded-2xl border border-border-info-color bg-theme-bg-light p-5 hover:border-theme-color transition"
        >
          <h3 className="font-semibold mb-2">Admin Home</h3>
          <p className="text-sm text-body-text-color">You’re here.</p>
        </Link>

        {/* Stubs for future admin pages (keep UI intact) */}
        <div className="rounded-2xl border border-border-info-color bg-theme-bg-light p-5 opacity-80">
          <h3 className="font-semibold mb-2">Auctions (coming)</h3>
          <p className="text-sm text-body-text-color">List / moderate auctions.</p>
        </div>
        <div className="rounded-2xl border border-border-info-color bg-theme-bg-light p-5 opacity-80">
          <h3 className="font-semibold mb-2">Users (coming)</h3>
          <p className="text-sm text-body-text-color">View / manage users.</p>
        </div>
        <div className="rounded-2xl border border-border-info-color bg-theme-bg-light p-5 opacity-80">
          <h3 className="font-semibold mb-2">Categories (coming)</h3>
          <p className="text-sm text-body-text-color">Manage product categories.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
