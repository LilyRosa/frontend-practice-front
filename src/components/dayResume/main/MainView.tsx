"use client";
import { useState } from "react";
import { CalendarComponentView } from "../calendar/CalendarComponentView";
import { MenuComponentView } from "../menu/MenuComponentView";
import "./styles.css";

export const MainView = () => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  return (
    <div>
      <div className="glassmorphism-panel flex flex-col justify-center items-center p-10 m-5">
        <MenuComponentView
          selectedMonth={selectedMonth}
          onMonthChange={setSelectedMonth}
        />
        <CalendarComponentView selectedMonth={selectedMonth} />
      </div>
    </div>
  );
};
