import { useEffect, useMemo, useState } from "react";

const CountDownTimer = ({ startTime, endTime, onEnd, className = "" }) => {
  const startMs = useMemo(
    () => (startTime ? new Date(startTime).getTime() : null),
    [startTime]
  );
  const endMs = useMemo(() => new Date(endTime).getTime(), [endTime]);

  const [now, setNow] = useState(Date.now());
  const remaining = Math.max(0, endMs - now);

  const hasStarted = startMs ? now >= startMs : true;
  const hasEnded = now >= endMs;

  useEffect(() => {
    if (hasEnded) {
      onEnd?.();
      return;
    }
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [hasEnded, onEnd]);

  const { d, h, m, s } = toDHMS(remaining);
  const status = hasEnded ? "Ended" : hasStarted ? "Live" : "Upcoming";

  return (
    <div
      className={[
        "flex items-center gap-3 rounded-xl border border-border-info-color px-4 py-3",
        "text-slate-200 bg-theme-bg/50",
        className,
      ].join(" ")}
    >
      <span
        className={[
          "px-2 py-1 rounded-lg text-xs font-semibold",
          status === "Live"
            ? "bg-color-success/20 text-color-success"
            : status === "Upcoming"
            ? "bg-color-warning/20 text-color-warning"
            : "bg-color-danger/20 text-color-danger",
        ].join(" ")}
      >
        {status}
      </span>

      {hasEnded ? (
        <span className="text-body-text-color">Auction has ended</span>
      ) : (
        <div className="flex items-center gap-2 text-sm">
          <TimeBox label="D" value={pad2(d)} />
          <Colon />
          <TimeBox label="H" value={pad2(h)} />
          <Colon />
          <TimeBox label="M" value={pad2(m)} />
          <Colon />
          <TimeBox label="S" value={pad2(s)} />
        </div>
      )}
    </div>
  );
};

const TimeBox = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <span className="text-lg font-semibold text-heading-color">{value}</span>
    <span className="text-[10px] text-body-text-color">{label}</span>
  </div>
);

const Colon = () => <span className="text-heading-color/60">:</span>;

function toDHMS(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const d = Math.floor(totalSeconds / 86400);
  const h = Math.floor((totalSeconds % 86400) / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return { d, h, m, s };
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

export default CountDownTimer;
