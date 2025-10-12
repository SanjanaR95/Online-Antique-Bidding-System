import { useNavigate } from "react-router-dom";

export default function BidCard({ item }) {
  const navigate = useNavigate();

  return (
    <div className="rounded-2xl overflow-hidden bg-[#0e2a3e] border border-white/10">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-5 space-y-2">
        <div className="text-lg font-semibold">{item.name}</div>
        <div className="text-slate-400 text-sm">{item.sellerName}</div>

        <div className="flex items-center justify-between pt-2">
          <div className="text-slate-300">
            <div className="text-xs">Current Bid</div>${item.currentBid || 0}
          </div>
          <button
            onClick={() => navigate(`/auction/${item._id}`)}
            className="rounded-lg bg-sky-500 hover:bg-sky-400 text-[#0c1b28] font-semibold px-4 py-2"
          >
            Place Bid
          </button>
        </div>
      </div>
    </div>
  );
}
