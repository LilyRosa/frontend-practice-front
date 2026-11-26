"use client";

import { useState } from "react";
import { CalendarComponentView } from "../calendar/CalendarComponentView";
import { MenuComponentView } from "../menu/MenuComponentView";

export const MainView = () => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  return (
    <div className="flex flex-col items-center p-5 m-5">
      <MenuComponentView
        selectedMonth={selectedMonth}
        onMonthChange={setSelectedMonth}
      />
      <CalendarComponentView selectedMonth={selectedMonth} />
    </div>
  );
};
