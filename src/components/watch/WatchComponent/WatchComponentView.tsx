"use client";

import { useEffect, useState } from "react";
import "./styles.css";

export const WatchComponentView = ({}) => {
  const [date, setDate] = useState(new Date());
  const [hour, setHour] = useState(date.getHours());
  const [minutes, setMinutes] = useState(date.getMinutes());
  const [seconds, setSeconds] = useState(date.getSeconds());

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setHour(now.getHours());
      setMinutes(now.getMinutes());
      setSeconds(now.getSeconds());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-row gap-1 justify-center items-center glassmorphism-panel p-10 mt-20 ml-10 mr-10">
      <div className="number-container flex justify-center items-center">
        {String(hour).padStart(2, "0")}
      </div>
      <div className="dots-container flex flex-col justify-between items-center ">
        <div className="dot"></div>
        <div className="dot"></div>
      </div>
      <div className="number-container flex justify-center items-center">
        {String(minutes).padStart(2, "0")}
      </div>
      <div className="dots-container flex flex-col justify-between items-center">
        <div className="dot"></div>
        <div className="dot"></div>
      </div>
      <div className="number-container flex justify-center items-center">
        {String(seconds).padStart(2, "0")}
      </div>
    </div>
  );
};
