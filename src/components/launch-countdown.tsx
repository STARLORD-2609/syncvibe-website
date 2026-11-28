"use client";

import { useEffect, useState } from "react";

const TARGET_TIME = new Date(
  "2026-12-31T23:59:59+05:30"
).getTime();

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function calculateTimeLeft(): TimeLeft {
  const difference = Math.max(0, TARGET_TIME - Date.now());

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export default function LaunchCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const updateCountdown = () => {
      setTimeLeft(calculateTimeLeft());
    };

    updateCountdown();

    const interval = window.setInterval(() => {
      const remaining = calculateTimeLeft();
      setTimeLeft(remaining);

      if (
        remaining.days === 0 &&
        remaining.hours === 0 &&
        remaining.minutes === 0 &&
        remaining.seconds === 0
      ) {
        window.clearInterval(interval);
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: "DAYS", value: timeLeft?.days },
    { label: "HOURS", value: timeLeft?.hours },
    { label: "MINUTES", value: timeLeft?.minutes },
    { label: "SECONDS", value: timeLeft?.seconds },
  ];

  return (
    <div className="countdown-wrap">
      <p className="countdown-heading">THE COUNTDOWN BEGINS</p>

      <div className="countdown-grid">
        {units.map((unit) => (
          <div className="countdown-unit" key={unit.label}>
            <span className="countdown-number">
              {unit.value === undefined
                ? "--"
                : String(unit.value).padStart(2, "0")}
            </span>
            <span className="countdown-label">{unit.label}</span>
          </div>
        ))}
      </div>

      <p className="countdown-date">
        31 DECEMBER 2026 · 11:59 PM IST
      </p>
    </div>
  );
}