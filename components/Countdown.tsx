import React, { useState, useEffect } from 'react';
import { useLanguage } from '../hooks/useLanguage';

interface CountdownProps {
  targetDate: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const Countdown: React.FC<CountdownProps> = ({ targetDate }) => {
  const { content } = useLanguage();

  const calculateTimeLeft = (): TimeLeft | {} => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft: TimeLeft | {} = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft | {}>(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearTimeout(timer);
  });

  // Fix: Use React.ReactElement instead of JSX.Element to resolve "Cannot find namespace 'JSX'" error.
  const timerComponents: React.ReactElement[] = [];

  Object.keys(timeLeft).forEach((interval) => {
    if (!timeLeft[interval as keyof TimeLeft] && timeLeft[interval as keyof TimeLeft] !== 0) {
      return;
    }
    
    timerComponents.push(
      <div key={interval} className="flex flex-col items-center justify-center bg-white/20 p-4 rounded-lg w-24 h-24">
        <span className="text-4xl font-bold text-secondary">
          {String(timeLeft[interval as keyof TimeLeft]).padStart(2, '0')}
        </span>
        <span className="text-sm uppercase text-white">{content[interval as keyof typeof content]}</span>
      </div>
    );
  });

  return (
    <div className="flex justify-center space-x-4">
      {timerComponents.length ? timerComponents : <span>Event has started!</span>}
    </div>
  );
};

export default Countdown;