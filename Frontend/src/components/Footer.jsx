import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-16">
      <div className="border-t border-white/10" />
      <div className="mx-auto max-w-[1200px] px-4 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="text-2xl font-black">
            <span className="text-white">Bid</span>
            <span className="text-sky-400">Fair</span>
          </div>

          <nav className="flex items-center gap-8 text-slate-300">
            <NavLink to="/about" className="hover:text-white">
              About Us
            </NavLink>
            <NavLink to="/privacy" className="hover:text-white">
              Privacy Policy
            </NavLink>
            <NavLink to="/contact" className="hover:text-white">
              Contact Us
            </NavLink>
          </nav>
        </div>

        <p className="text-center text-slate-400 mt-8">
          © 2025 <span className="text-sky-400">BidFair</span>. All Rights
          Reserved.
        </p>
      </div>
    </footer>
  );
}
