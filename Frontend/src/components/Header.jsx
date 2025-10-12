import { Link, NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/auth/authSlice";

const Header = () => {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth?.user);

  const navLinkClass =
    "px-3 py-2 rounded-lg text-body-text-color hover:text-white hover:bg-theme-bg-light transition-colors";
  const activeClass =
    "px-3 py-2 rounded-lg text-white bg-theme-bg-light transition-colors";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-info-color bg-theme-bg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Logo / Brand */}
        <Link to="/" className="flex items-center gap-2 no-underline">
          <span className="text-2xl font-bold text-white">
            <span className="text-theme-color">B</span>id
            <span className="text-theme-color">F</span>air
          </span>
        </Link>

        {/* Nav */}
        <nav className="hidden items-center gap-2 md:flex">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? activeClass : navLinkClass)}
          >
            Home
          </NavLink>
          <NavLink
            to="/about-us"
            className={({ isActive }) => (isActive ? activeClass : navLinkClass)}
          >
            About
          </NavLink>
          <NavLink
            to="/contact-us"
            className={({ isActive }) => (isActive ? activeClass : navLinkClass)}
          >
            Contact
          </NavLink>
          <NavLink
            to="/dashboard"
            className={({ isActive }) => (isActive ? activeClass : navLinkClass)}
          >
            Dashboard
          </NavLink>
          {user?.userType === "seller" || user?.userType === "admin" ? (
            <NavLink
              to="/create-auction"
              className={({ isActive }) =>
                (isActive ? activeClass : navLinkClass) + " text-theme-color"
              }
            >
              Create Auction
            </NavLink>
          ) : null}
        </nav>

        {/* Right side: auth */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link
                to="/user-profile"
                className="flex items-center gap-2 no-underline"
                title="My Profile"
              >
                {user.profilePicture ? (
                  <img
                    src={user.profilePicture}
                    alt={user.fullName || "User"}
                    className="h-9 w-9 rounded-full object-cover border border-border-info-color"
                  />
                ) : (
                  <div className="h-9 w-9 rounded-full bg-theme-bg2 text-white flex items-center justify-center border border-border-info-color">
                    {(user.fullName || "U").slice(0, 1).toUpperCase()}
                  </div>
                )}
                <span className="hidden text-sm text-white md:inline">
                  {user.fullName || user.email}
                </span>
              </Link>
              <button
                onClick={() => dispatch(logout())}
                className="rounded-lg bg-color-danger px-3 py-2 text-white hover:opacity-90"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg bg-theme-color px-3 py-2 text-white no-underline hover:bg-color-danger"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg border border-border-info-color px-3 py-2 text-white no-underline hover:bg-theme-bg-light"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile secondary row (simple quick links) */}
      <div className="md:hidden border-t border-border-info-color bg-theme-bg-light">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-3 py-2 no-scrollbar">
          <Link to="/" className={navLinkClass}>
            Home
          </Link>
          <Link to="/about-us" className={navLinkClass}>
            About
          </Link>
          <Link to="/contact-us" className={navLinkClass}>
            Contact
          </Link>
          <Link to="/dashboard" className={navLinkClass}>
            Dashboard
          </Link>
          {(user?.userType === "seller" || user?.userType === "admin") && (
            <Link to="/create-auction" className={navLinkClass}>
              Create
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
