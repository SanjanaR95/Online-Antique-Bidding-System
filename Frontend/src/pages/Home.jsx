import { NavLink, useNavigate } from "react-router-dom";
import hero from "../assets/heroimg.png";

export default function Home() {
  const navigate = useNavigate();

  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_600px_at_70%_30%,#1a3852_0%,#0f2233_60%)]" />
        <div className="mx-auto max-w-[1200px] px-4 py-24 md:py-28 grid md:grid-cols-2 gap-8 items-center">
          {/* Left copy */}
          <div>
            <p className="uppercase tracking-widest text-slate-300 mb-6">
              Discover, Collect and Sell
            </p>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
              Discover Rare Products And
              <br />
              <span className="text-sky-400">Bid in Real-Time</span>
            </h1>
            <p className="mt-6 text-slate-300 max-w-xl">
              Our real-time auctions let you join the thrill of selling, hunting
              and bidding live on rare Products. Explore our listings to start
              bidding or sell your own products!
            </p>

            <div className="mt-10 flex gap-4">
              <NavLink
                to="/explore"
                className="inline-flex items-center gap-2 rounded-lg bg-white/5 hover:bg-white/10 px-5 py-3"
              >
                <span>🔍</span> Explore More
              </NavLink>
              <button
                onClick={() => navigate("/user-profile/create-auction")}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-[#0c1b28] font-semibold px-6 py-3"
              >
                Create Now <span>➜</span>
              </button>
            </div>
          </div>

          {/* Right visual – FLOATING */}
          <div className="relative mx-auto">
            <img
              src={hero}
              alt="auction hero"
              className="w-[560px] max-w-[90vw] drop-shadow-[0_40px_60px_rgba(0,0,0,0.35)] animate-float"
            />
          </div>
        </div>
      </section>

      {/* Live + Upcoming */}
      <section className="mx-auto max-w-[1200px] px-4 mt-8 space-y-10">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            <span className="inline-block h-3 w-3 rounded-full bg-sky-400 mr-2 align-middle" />
            Live Auctions
          </h2>
          <NavLink to="/explore" className="text-sky-400 hover:underline">
            Explore More
          </NavLink>
        </div>

        <div className="h-40 grid place-items-center rounded-xl bg-white/5 text-slate-300">
          No live auctions right now.
        </div>

        <div className="flex items-center justify-between mt-8">
          <h2 className="text-2xl font-bold">Upcoming Auctions</h2>
          <NavLink to="/explore" className="text-sky-400 hover:underline">
            Explore More
          </NavLink>
        </div>
        <div className="h-40 grid place-items-center rounded-xl bg-white/5 text-slate-300">
          No upcoming auctions found.
        </div>
      </section>

      {/* Create & Earn panel */}
      <section className="mx-auto max-w-[1200px] px-4 mt-12">
        <div className="rounded-2xl bg-white/5 px-6 py-8 md:px-10 md:py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl font-bold">Create & Earn</h3>
            <p className="text-slate-300 mt-2 max-w-2xl">
              Upload your antique, set your starting bid and schedule — we’ll
              handle the rest.
            </p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => window.location.assign("/user-profile/create-auction")}
              className="rounded-lg bg-sky-500 hover:bg-sky-400 text-[#0c1b28] font-semibold px-6 py-3"
            >
              Create Now
            </button>
            <NavLink
              to="/explore"
              className="rounded-lg bg-white/5 hover:bg-white/10 px-6 py-3"
            >
              Explore More
            </NavLink>
          </div>
        </div>
      </section>

      {/* 4 Steps */}
      <section className="mx-auto max-w-[1200px] px-4 mt-16">
        <h3 className="text-4xl font-extrabold text-center">
          Create And Sell <span className="text-sky-400">Your Products</span>
        </h3>

        <div className="grid md:grid-cols-4 gap-6 mt-10">
          {[
            { n: "01", t: "Setup your Account", d: "Register for a free account and unlock the power to sell anything, anytime." },
            { n: "02", t: "Create Your Auction", d: "Create a compelling listing that showcases your item and attracts potential buyers." },
            { n: "03", t: "Add Starting Price for Bid", d: "Determine your starting bid and consider a reserve price for added control." },
            { n: "04", t: "List Product for Sale", d: "Publish your Product and watch the bids come in, turning your unused items into revenue." }
          ].map((c) => (
            <div
              key={c.n}
              className="rounded-2xl bg-[#0e2a3e] border border-white/10 px-6 py-8"
            >
              <div className="text-5xl font-extrabold text-sky-400">{c.n}</div>
              <div className="text-2xl font-bold mt-4">{c.t}</div>
              <p className="text-slate-300 mt-3">{c.d}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
