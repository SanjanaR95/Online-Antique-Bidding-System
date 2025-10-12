import { Link, NavLink, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
// ✅ correct relative path back to /src/store
import { logout } from "../../store/auth/authSlice";

const AdminHeader = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const user = useSelector((s) => s.auth?.user);

  // Only render on /admin routes
  if (!pathname.startsWith("/admin")) return null;

  const navLink =
    "px-3 py-2 rounded-lg text-body-text-color hover:text-white hover:bg-theme-bg-light transition-colors";
  const navActive =
    "px-3 py-2 rounded-lg text-white bg-theme-bg-light transition-colors";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-info-color bg-theme-bg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Brand */}
        <Link to="/admin" className="flex items-center gap-2 no-underline">
          <span className="text-2xl font-bold">
            <span className="text-theme-color">Bid</span>
            <span className="text-white">Fair</span>
            <span className="ml-2 text-sm text-body-text-color">Admin</span>
          </span>
        </Link>

        {/* Admin Nav (adjust to your admin routes) */}
        <nav className="hidden items-center gap-2 md:flex">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) => (isActive ? navActive : navLink)}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/admin/users"
            className={({ isActive }) => (isActive ? navActive : navLink)}
          >
            Users
          </NavLink>
          <NavLink
            to="/admin/auctions"
            className={({ isActive }) => (isActive ? navActive : navLink)}
          >
            Auctions
          </NavLink>
          <NavLink
            to="/admin/categories"
            className={({ isActive }) => (isActive ? navActive : navLink)}
          >
            Categories
          </NavLink>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden text-sm text-white md:inline">
                {user.fullName || user.email}
              </span>
              <button
                onClick={() => dispatch(logout())}
                className="rounded-lg bg-color-danger px-3 py-2 text-white hover:opacity-90"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-lg bg-theme-color px-3 py-2 text-white no-underline hover:bg-color-danger"
            >
              Login
            </Link>
          )}
        </div>
      </div>

      {/* Mobile quick links */}
      <div className="md:hidden border-t border-border-info-color bg-theme-bg-light">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-3 py-2 no-scrollbar">
          <Link to="/admin" className={navLink}>
            Dashboard
          </Link>
          <Link to="/admin/users" className={navLink}>
            Users
          </Link>
          <Link to="/admin/auctions" className={navLink}>
            Auctions
          </Link>
          <Link to="/admin/categories" className={navLink}>
            Categories
          </Link>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
