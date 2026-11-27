"use client";

import { useEffect, useState } from "react";

export const WatchComponentView = () => {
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
    <div className="flex flex-row gap-1 justify-center items-center p-4 md:p-10 mt-10 md:mt-20 mx-4 md:mx-10 rounded-3xl bg-surface/10 border border-primary/35 shadow-[0_0_24px_rgba(244,114,182,0.25)] backdrop-blur-md">
      {/* Horas */}
      <div className="flex justify-center items-center w-[28vw] max-w-[300px] aspect-[3/5] rounded-[10px] bg-tertiary/40 border border-primary/35 shadow-[0_0_24px_rgba(244,114,182,0.3)] backdrop-blur-md font-bold text-[clamp(2rem,14vw,250px)] text-primary">
        {String(hour).padStart(2, "0")}
      </div>

      {/* Puntos */}
      <div className="flex flex-col justify-between items-center w-[9vw] max-w-[100px] aspect-[1/5] rounded-[10px] bg-surface/40 py-[18%]">
        <div className="w-[3vw] max-w-[30px] aspect-square rounded-full bg-primary opacity-60" />
        <div className="w-[3vw] max-w-[30px] aspect-square rounded-full bg-primary opacity-60" />
      </div>

      {/* Minutos */}
      <div className="flex justify-center items-center w-[28vw] max-w-[300px] aspect-[3/5] rounded-[10px] bg-tertiary/40 border border-primary/35 shadow-[0_0_24px_rgba(244,114,182,0.3)] backdrop-blur-md font-bold text-[clamp(2rem,14vw,250px)] text-primary">
        {String(minutes).padStart(2, "0")}
      </div>

      {/* Puntos */}
      <div className="flex flex-col justify-between items-center w-[9vw] max-w-[100px] aspect-[1/5] rounded-[10px] bg-surface/40 py-[18%]">
        <div className="w-[3vw] max-w-[30px] aspect-square rounded-full bg-primary opacity-60" />
        <div className="w-[3vw] max-w-[30px] aspect-square rounded-full bg-primary opacity-60" />
      </div>

      {/* Segundos */}
      <div className="flex justify-center items-center w-[28vw] max-w-[300px] aspect-[3/5] rounded-[10px] bg-tertiary/40 border border-primary/35 shadow-[0_0_24px_rgba(244,114,182,0.3)] backdrop-blur-md font-bold text-[clamp(2rem,14vw,250px)] text-primary">
        {String(seconds).padStart(2, "0")}
      </div>
    </div>
  );
};
