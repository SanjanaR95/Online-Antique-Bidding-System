import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import { ToastContainer } from "react-toastify";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetNewPassword from "./pages/auth/ResetNewPassword";
import UploadItem from "./pages/UploadItem";
import Dashboard from "./pages/Dashboard";
import SingleAuctionDetail from "./pages/SingleAuctionDetail";
import UserProfile from "./pages/UserProfile";
import EditAuction from "./pages/EditAuction";
import ErrorPage from "./pages/ErrorPage";
import Protected, { PublicRoute, SellerRoutes } from "./auth/Protected";
import PaymentSuccess from "./pages/PaymentSuccess";
import Admin from "./admin/Admin";
import { useSelector } from "react-redux";
import AdminFooter from "./admin/components/Footer";
import AdminHeader from "./admin/components/Header";

const AppShell = () => {
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <>
      {isAdminRoute ? <AdminHeader /> : <Header />}

      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/single-auction-detail/:id" element={<SingleAuctionDetail />} />
        <Route path="*" element={<ErrorPage />} />

        <Route element={<PublicRoute />}>
          <Route path="/reset-password/:id/:token" element={<ResetNewPassword />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Authenticated */}
        <Route element={<Protected />}>
          <Route path="/user-profile/*" element={<UserProfile />} />
          <Route path="/edit-auction/:id" element={<EditAuction />} />
          <Route path="/success/:id" element={<PaymentSuccess />} />
          <Route element={<SellerRoutes />}>
            <Route path="/create-auction" element={<UploadItem />} />
          </Route>
        </Route>

        {/* Admin */}
        <Route path="/admin/*" element={<Admin />} />
      </Routes>

      {isAdminRoute ? <AdminFooter /> : <Footer />}

      <ToastContainer />
    </>
  );
};

const App = () => (
  <BrowserRouter>
    <AppShell />
  </BrowserRouter>
);

export default App;
