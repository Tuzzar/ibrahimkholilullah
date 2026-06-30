import { useEffect, useState } from "react";

const LiveTimePill = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);

  return (
    <div className="fixed bottom-5 right-5 z-40 hidden md:flex items-center gap-2.5 px-4 py-2 rounded-full border border-border bg-background/70 backdrop-blur-md">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full rounded-full bg-[hsl(120_60%_55%)] opacity-75 animate-ping" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[hsl(120_60%_55%)]" />
      </span>
      <span className="text-[9px] tracking-[2.5px] uppercase text-txf">Dhaka</span>
      <span className="w-px h-3 bg-border" />
      <span className="font-serif-display text-[12px] text-gold tabular-nums">{time}</span>
    </div>
  );
};

export default LiveTimePill;