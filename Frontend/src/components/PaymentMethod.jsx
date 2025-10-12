import { useState } from "react";

export default function PaymentMethod() {
  const [busy, setBusy] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    setBusy(true);
    setTimeout(()=> setBusy(false), 800); // stub—no gateway in spec
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <h2 className="text-2xl font-semibold mb-6">Payment Method</h2>
      <input className="ip" placeholder="Full Name on card" />
      <input className="ip" placeholder="Email" />
      <input className="ip" placeholder="Address" />
      <input className="ip" placeholder="Card number   MM / YY   CVC" />
      <button disabled={busy} className="w-full rounded-lg bg-rose-400/90 py-3 hover:opacity-90 disabled:opacity-50">
        {busy ? "Saving…" : "Add Payment Method"}
      </button>
    </form>
  );
}

const ip = "w-full rounded-lg bg-[#0d2a44] border border-white/10 px-4 py-3";
