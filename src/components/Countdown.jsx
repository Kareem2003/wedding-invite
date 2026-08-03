import { useEffect, useState } from "react";

function getRemaining(targetISO) {
  const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff / 3600000) % 24);
  const minutes = Math.floor((diff / 60000) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export default function Countdown({ targetISO, labels }) {
  const [t, setT] = useState(() => getRemaining(targetISO));

  useEffect(() => {
    const id = setInterval(() => setT(getRemaining(targetISO)), 1000);
    return () => clearInterval(id);
  }, [targetISO]);

  const units = [
    { value: t.days, label: labels.days },
    { value: t.hours, label: labels.hours },
    { value: t.minutes, label: labels.minutes },
    { value: t.seconds, label: labels.seconds },
  ];

  return (
    <div className="countdown">
      {units.map((u, i) => (
        <div className="countdown__unit" key={i}>
          <span className="countdown__value display">
            {String(u.value).padStart(2, "0")}
          </span>
          <span className="countdown__label">{u.label}</span>
        </div>
      ))}
    </div>
  );
}
