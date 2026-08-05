"use client";

import { Button } from "primereact/button";
import "./styles.css";

interface MenuComponentViewProps {
  selectedMonth: number;
  onMonthChange: (month: number) => void;
}

export const MenuComponentView = ({
  selectedMonth,
  onMonthChange,
}: MenuComponentViewProps) => {
  const months = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];

  return (
    <div>
      <div>
        {months.map((b, index) => (
          <Button
            key={b}
            label={b}
            className={`buttonMenu ${
              selectedMonth === index ? "active-month" : ""
            }`}
            onClick={() => onMonthChange(index)}
          />
        ))}
      </div>
    </div>
  );
};
