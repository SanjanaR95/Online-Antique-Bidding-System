import { useEffect, useState } from "react";
import axios from "../utils/axios";
import { getSocket } from "../utils/socket";

export default function BidsItem() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/bids/my");
      setRows(data || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    const s = getSocket();
    s.on("bid:updated", load);
    s.on("auction:ended", load);
    return () => {
      s.off("bid:updated", load);
      s.off("auction:ended", load);
    };
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Bids Items</h2>

      <div className="rounded-xl overflow-hidden border border-white/10">
        <div className="grid grid-cols-6 bg-[#10a3ff] text-white font-semibold px-4 py-3">
          <div>Product</div>
          <div>Category</div>
          <div>Status</div>
          <div>Bid</div>
          <div>Your Bid</div>
          <div>Action</div>
        </div>

        <div>
          {loading ? (
            <div className="px-4 py-10 text-center text-white/60">Loading…</div>
          ) : rows.length === 0 ? (
            <div className="px-4 py-20 text-center text-white/60">
              No Bids Made Yet.
            </div>
          ) : (
            rows.map((r) => (
              <div key={r._id} className="grid grid-cols-6 px-4 py-4 border-t border-white/5 items-center">
                <div className="truncate">{r.productName}</div>
                <div>{r.category}</div>
                <div>
                  {r.status === "active" ? (
                    <span className="bg-green-600/20 text-green-400 px-2 py-1 rounded-lg text-sm">Active</span>
                  ) : (
                    <span className="bg-white/10 px-2 py-1 rounded-lg text-sm">Over</span>
                  )}
                </div>
                <div>${r.currentBid}</div>
                <div>${r.myBid ?? "-"}</div>
                <div>
                  <button
                    onClick={() => window.open(`/auction/${r.auctionId}`, "_self")}
                    className="rounded-lg bg-[#0d8de7] px-3 py-2 text-sm hover:opacity-90"
                  >
                    View
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
