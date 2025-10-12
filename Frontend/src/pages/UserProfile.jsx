import { useEffect } from "react";
import { Link, NavLink, Routes, Route, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/auth/authSlice";
import UploadItem from "./UploadItem";
import ChangePassword from "./auth/ChangePassword";
import ManageItems from "../components/ManageItems";
import { getBidsAuctionsByUser } from "../store/bid/bidSlice";
import { getNotificationForUser } from "../store/notification/notificationSlice";

const SidebarLink = ({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      "block rounded-xl px-4 py-2 text-sm no-underline " +
      (isActive
        ? "bg-theme-bg-light text-white"
        : "text-body-text-color hover:bg-theme-bg-light hover:text-white")
    }
    end
  >
    {children}
  </NavLink>
);

const ProfileOverview = () => {
  const user = useSelector((s) => s.auth?.user);
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border-info-color bg-theme-bg-light p-5">
        <h2 className="font-semibold mb-2 text-white">Account</h2>
        <p className="text-body-text-color text-sm">
          <span className="block">Name: {user?.fullName || "—"}</span>
          <span className="block">Email: {user?.email || "—"}</span>
          <span className="block">Role: {user?.userType || "—"}</span>
        </p>
      </div>
      <div className="rounded-2xl border border-border-info-color bg-theme-bg-light p-5">
        <h2 className="font-semibold mb-2 text-white">Info</h2>
        <p className="text-body-text-color text-sm">
          Manage your items, bids, and notifications from here.
        </p>
      </div>
    </div>
  );
};

const BidsItems = () => {
  const dispatch = useDispatch();
  const { bids, isLoading } = useSelector((s) => s.bid);
  useEffect(() => {
    dispatch(getBidsAuctionsByUser());
  }, [dispatch]);
  return (
    <div className="rounded-2xl border border-border-info-color bg-theme-bg-light p-5">
      <h2 className="font-semibold mb-4 text-white">My Bids</h2>
      {isLoading ? (
        <p className="text-body-text-color">Loading...</p>
      ) : Array.isArray(bids) && bids.length > 0 ? (
        <div className="space-y-3">
          {bids.map((b) => (
            <div
              key={b?._id}
              className="flex items-center justify-between rounded-xl border border-border-info-color p-3"
            >
              <div className="text-white">
                <div className="font-medium">{b?.auction?.name}</div>
                <div className="text-sm text-body-text-color">
                  Your bid: ${b?.bidAmount}
                </div>
              </div>
              <Link
                to={`/single-auction-detail/${b?.auction?._id}`}
                className="rounded-lg bg-theme-color px-3 py-2 text-white no-underline hover:bg-color-danger"
              >
                View
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-body-text-color">No bids yet.</p>
      )}
    </div>
  );
};

const NotificationsPanel = () => {
  const dispatch = useDispatch();
  const { notifications, isLoading } = useSelector((s) => s.notification);
  useEffect(() => {
    dispatch(getNotificationForUser());
  }, [dispatch]);
  return (
    <div className="rounded-2xl border border-border-info-color bg-theme-bg-light p-5">
      <h2 className="font-semibold mb-4 text-white">Notifications</h2>
      {isLoading ? (
        <p className="text-body-text-color">Loading...</p>
      ) : Array.isArray(notifications) && notifications.length > 0 ? (
        <ul className="space-y-3">
          {notifications.map((n) => (
            <li
              key={n?._id}
              className="rounded-xl border border-border-info-color p-3"
            >
              <div className="text-white font-medium">{n?.title || n?.type}</div>
              <div className="text-body-text-color text-sm">{n?.message}</div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-body-text-color">No notifications.</p>
      )}
    </div>
  );
};

const AccountSettings = () => (
  <div className="rounded-2xl border border-border-info-color bg-theme-bg-light p-5 text-white">
    <h2 className="font-semibold mb-2">Account Settings</h2>
    <p className="text-body-text-color">
      (You can add profile update fields here if needed.)
    </p>
  </div>
);

const PaymentMethod = () => (
  <div className="rounded-2xl border border-border-info-color bg-theme-bg-light p-5 text-white">
    <h2 className="font-semibold mb-2">Payment Method</h2>
    <p className="text-body-text-color">
      (Attach or verify your payment method here.)
    </p>
    <p className="text-body-text-color text-sm mt-2">
      This page is referenced when placing bids if not verified.
    </p>
  </div>
);

const LogoutPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return (
    <div className="rounded-2xl border border-border-info-color bg-theme-bg-light p-5 text-white">
      <h2 className="font-semibold mb-2">Logout</h2>
      <p className="text-body-text-color mb-4">Are you sure you want to logout?</p>
      <button
        onClick={async () => {
          await dispatch(logout());
          navigate("/");
        }}
        className="rounded-lg bg-color-danger px-4 py-2"
      >
        Logout
      </button>
    </div>
  );
};

const UserProfile = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-6">
      <h1 className="text-2xl font-bold text-heading-color mb-4">My Profile</h1>

      <div className="grid gap-4 md:grid-cols-[240px,1fr]">
        {/* Sidebar */}
        <aside className="rounded-2xl border border-border-info-color bg-theme-bg p-4 space-y-2">
          <SidebarLink to=".">Profile</SidebarLink>
          <SidebarLink to="manage-items">Manage Items</SidebarLink>
          <SidebarLink to="create-auction">Create Auction</SidebarLink>
          <SidebarLink to="bids">Bids Items</SidebarLink>
          <SidebarLink to="notifications">Notifications</SidebarLink>
          <SidebarLink to="account-settings">Account Settings</SidebarLink>
          <SidebarLink to="change-password">Change Password</SidebarLink>
          <SidebarLink to="payment-method">Payment Method</SidebarLink>
          <SidebarLink to="logout">Logout</SidebarLink>
        </aside>

        {/* Content */}
        <main className="min-h-[320px]">
          <Routes>
            <Route index element={<ProfileOverview />} />
            <Route path="manage-items" element={<ManageItems />} />
            <Route path="create-auction" element={<UploadItem />} />
            <Route path="bids" element={<BidsItems />} />
            <Route path="notifications" element={<NotificationsPanel />} />
            <Route path="account-settings" element={<AccountSettings />} />
            <Route path="change-password" element={<ChangePassword />} />
            <Route path="payment-method" element={<PaymentMethod />} />
            <Route path="logout" element={<LogoutPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default UserProfile;
