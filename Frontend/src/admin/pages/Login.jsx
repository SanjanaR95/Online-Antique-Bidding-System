// src/admin/pages/Login.jsx
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { login } from "../../store/auth/authSlice";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    const res = await dispatch(login(form));
    if (res?.payload?.data?.user?.userType === "admin") {
      navigate("/admin");
    }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <form
        onSubmit={submit}
        className="w-full max-w-md rounded-2xl border border-border-info-color bg-theme-bg p-6"
      >
        <h1 className="text-xl font-semibold mb-4">Admin Login</h1>

        <label className="block text-sm mb-1 text-body-text-color">Email</label>
        <input
          type="email"
          className="w-full rounded-xl bg-theme-bg-light border border-border-info-color px-3 py-2 mb-3 outline-none focus:border-theme-color"
          value={form.email}
          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
          required
        />

        <label className="block text-sm mb-1 text-body-text-color">Password</label>
        <input
          type="password"
          className="w-full rounded-xl bg-theme-bg-light border border-border-info-color px-3 py-2 mb-5 outline-none focus:border-theme-color"
          value={form.password}
          onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
          required
        />

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-xl bg-theme-color hover:bg-color-danger text-white font-semibold py-2 transition"
        >
          {isLoading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
