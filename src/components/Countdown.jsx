import { useState, useEffect } from 'react';

const VACATION_MONTH = 6; // Lipiec (miesiące liczone od 0)
const VACATION_DAY = 1;

function calculateTimeLeft() {
  const now = new Date();
  let target = new Date(now.getFullYear(), VACATION_MONTH, VACATION_DAY);

  if (target <= now) {
    target = new Date(now.getFullYear() + 1, VACATION_MONTH, VACATION_DAY);
  }

  const totalSeconds = Math.max(0, Math.floor((target - now) / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function pad(number) {
  return String(number).padStart(2, '0');
}

export default function Countdown({ heading }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="licznik" className="countdown">
      <h2>{heading}</h2>
      <div className="countdown-box">
        <div className="countdown-item">
          <span>{timeLeft.days}</span>
          <small>dni</small>
        </div>
        <div className="countdown-item">
          <span>{pad(timeLeft.hours)}</span>
          <small>godz.</small>
        </div>
        <div className="countdown-item">
          <span>{pad(timeLeft.minutes)}</span>
          <small>min</small>
        </div>
        <div className="countdown-item">
          <span>{pad(timeLeft.seconds)}</span>
          <small>sek</small>
        </div>
      </div>
    </section>
  );
}
