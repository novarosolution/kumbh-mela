"use client";

import { useEffect, useState } from "react";

const TARGET = new Date("2027-08-02T04:00:00+05:30").getTime();

function parts(ms: number) {
  const total = Math.max(0, ms);
  const days = Math.floor(total / 86400000);
  const hours = Math.floor((total % 86400000) / 3600000);
  const minutes = Math.floor((total % 3600000) / 60000);
  const seconds = Math.floor((total % 60000) / 1000);
  return { days, hours, minutes, seconds };
}

export function Countdown({ onDark = false }: { onDark?: boolean }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const time = parts(now === null ? TARGET - TARGET : TARGET - now);
  const cells = [
    ["Days", time.days],
    ["Hours", time.hours],
    ["Minutes", time.minutes],
    ["Seconds", time.seconds],
  ] as const;

  return (
    <div className="grid grid-cols-4 gap-2">
      {cells.map(([label, value]) => (
        <div
          key={label}
          className={`rounded-2xl px-2 py-3 text-center ${onDark ? "bg-white/15" : "bg-white/90 shadow-sm"}`}
        >
          <p className={`text-2xl font-bold md:text-3xl ${onDark ? "text-white" : "text-[var(--saffron-dark)]"}`}>
            {now === null ? "--" : String(value).padStart(2, "0")}
          </p>
          <p className={`text-xs ${onDark ? "text-white/80" : "text-[var(--muted)]"}`}>{label}</p>
        </div>
      ))}
    </div>
  );
}
