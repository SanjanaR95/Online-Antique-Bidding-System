/* eslint-disable react/no-unescaped-entities */
const HeroHome = () => {
  return (
    <section className="bg-hero-img bg-cover bg-center">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="max-w-3xl">
          <p className="uppercase tracking-[5px] text-theme-color font-semibold">
            Live Bidding
          </p>

          {/* Make this exact line white */}
          <h1 className="mt-3 text-4xl md:text-5xl font-extrabold text-white">
            Discover Rare Products And
          </h1>

          {/* keep the rest as your current UI */}
          <p className="mt-3 text-body-text-color">
            Explore, bid, and win antique collectibles from verified sellers.
          </p>

          <div className="mt-6 flex gap-3">
            <a
              href="#live-auctions"
              className="rounded-xl bg-theme-color px-5 py-3 text-white no-underline hover:bg-color-danger transition"
            >
              Start Bidding
            </a>
            <a
              href="#create-earn"
              className="rounded-xl border border-border-info-color px-5 py-3 text-white no-underline hover:bg-theme-bg-light transition"
            >
              Sell an Item
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroHome;
