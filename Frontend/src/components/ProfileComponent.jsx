import { useEffect, useState } from "react";
import axios from "../utils/axios";

export default function ProfileComponent() {
  const [me, setMe] = useState(null);

  useEffect(() => {
    axios.get("/api/users/me").then(({data})=> setMe(data)).catch(()=>{});
  }, []);

  if (!me) {
    return <div className="text-white/60">Loading…</div>;
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="rounded-2xl bg-[#0d2a44] p-6 border border-white/10">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">Personal Info</h3>
          <span className="rounded-lg bg-[#10a3ff] px-4 py-2 text-sm">Edit</span>
        </div>

        <div className="mt-6 space-y-3 text-white/80">
          <Row label="Name" value={me.name} />
          <Row label="Email" value={me.email} />
          <Row label="Phone" value={me.phone || "--"} />
          <Row label="Gender" value={me.gender || "--"} />
          <Row label="Location" value={me.city || "--"} />
          <Row label="User Type" value={me.role || "user"} />
          <Row label="Join Date" value={new Date(me.createdAt).toLocaleDateString()} />
        </div>
      </div>

      <div className="rounded-2xl bg-[#0d2a44] p-6 border border-white/10">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">Your Bio</h3>
          <span className="rounded-lg bg-[#10a3ff] px-4 py-2 text-sm">Edit</span>
        </div>
        <p className="mt-6 text-white/80 whitespace-pre-wrap">
          {me.bio || "No bio available"}
        </p>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="grid grid-cols-[140px,1fr]">
      <p className="text-white/50">{label}:</p>
      <p>{value}</p>
    </div>
  );
}
