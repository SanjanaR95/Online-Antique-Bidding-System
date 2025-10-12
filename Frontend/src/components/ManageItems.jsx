import { useEffect, useState } from "react";
import axios from "../utils/axios";

export default function ManageItems() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/auctions/my");
      setRows(data || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Manage Items</h2>

      <div className="rounded-xl overflow-hidden border border-white/10">
        <div className="grid grid-cols-7 bg-[#10a3ff] text-white font-semibold px-4 py-3">
          <div>Product</div>
          <div>Category</div>
          <div>Bids</div>
          <div>Status</div>
          <div>Your Bid</div>
          <div>Winner</div>
          <div>Action</div>
        </div>

        {loading ? (
          <div className="px-4 py-10 text-center text-white/60">Loading…</div>
        ) : rows.length === 0 ? (
          <div className="px-4 py-20 text-center text-white/60">No Item</div>
        ) : (
          rows.map((r) => (
            <div key={r._id} className="grid grid-cols-7 px-4 py-4 border-t border-white/5 items-center">
              <div className="truncate">{r.name}</div>
              <div>{r.category}</div>
              <div>{r.bidCount || 0}</div>
              <div>{r.status}</div>
              <div>{r.myBid ?? "-"}</div>
              <div>{r.winnerName ?? "-"}</div>
              <div className="flex gap-2">
                <button
                  onClick={() => window.open(`/auction/${r._id}`, "_self")}
                  className="rounded-lg bg-[#0d8de7] px-3 py-2 text-sm hover:opacity-90"
                >
                  View
                </button>
                {/* You can add edit/delete here if your API allows */}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
