import { useEffect, useState } from "react";
import axios from "../utils/axios"; // <-- correct relative path
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

export default function AccountSetting() {
  const { user } = useSelector((s) => s.auth);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    bio: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        fullName: user.fullName || "",
        email: user.email || "",
        bio: user.bio || "",
      });
    }
  }, [user]);

  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.put("/users/update-user-profile", form);
      if (res?.data?.message) toast.success(res.data.message);
    } catch (err) {
      const msg =
        err?.response?.data?.message || err.message || "Update failed";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="block text-sm mb-1">Full Name</label>
        <input
          name="fullName"
          value={form.fullName}
          onChange={onChange}
          className="w-full bg-theme-bg2 border border-border-info-color rounded-lg px-3 py-2 outline-none focus:border-theme-color"
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Email</label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={onChange}
          className="w-full bg-theme-bg2 border border-border-info-color rounded-lg px-3 py-2 outline-none focus:border-theme-color"
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Bio</label>
        <textarea
          name="bio"
          rows="4"
          value={form.bio}
          onChange={onChange}
          className="w-full bg-theme-bg2 border border-border-info-color rounded-lg px-3 py-2 outline-none focus:border-theme-color"
        />
      </div>

      <button
        disabled={loading}
        className="px-4 py-2 rounded-lg bg-theme-color text-white hover:bg-color-danger transition disabled:opacity-60"
      >
        {loading ? "Updating..." : "Update"}
      </button>
    </form>
  );
}
