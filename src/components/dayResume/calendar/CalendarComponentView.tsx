"use client";
import { useEffect, useState } from "react";
import "./styles.css";
import Calendar from "react-calendar";
import { DayPicker } from "react-day-picker";
import { Button } from "primereact/button";
import { UpdateDayView } from "../modals/UpdateDay/UpdateDayView";
import useCalendarComponent from "./CalendarComponent";

interface CalendarComponentViewProps {
  selectedMonth: number;
}

export const CalendarComponentView = ({
  selectedMonth,
}: CalendarComponentViewProps) => {
  const { isUpdateDayModalOpen, updateDayModal, onCloseUpdateModal } =
    useCalendarComponent();

  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  //Actuaizar el mes
  useEffect(() => {
    setCurrentMonth(selectedMonth);
  }, [selectedMonth]);

  const daysOfWeek = [
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
    "Domingo",
  ];

  const getWeekdayName = (weekday) => {
    const weekdays = [
      "Domingo",
      "Lunes",
      "Martes",
      "Miércoles",
      "Jueves",
      "Viernes",
      "Sábado",
    ];
    return weekdays[weekday];
  };

  const getMonthDays = (month: number, year: number) => {
    const firstDayMonth = new Date(year, month, 1);
    const dayOfWeek = firstDayMonth.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    return {
      days: daysInMonth,
      startWeekday: dayOfWeek,
      startWeekdayName: getWeekdayName(dayOfWeek),
    };
  };

  const monthInfo = getMonthDays(currentMonth, currentYear);

  const getDayNumber = (index) => {
    const startWeekday = monthInfo.startWeekday;
    const daysInMonth = monthInfo.days;

    const adjustedStartWeekday = startWeekday === 0 ? 6 : startWeekday - 1;

    // Calcular el día del mes para esta posición
    const dayNumber = index - adjustedStartWeekday + 1;

    // Si el día está dentro del rango del mes, mostrar el número, sino mostrar vacío
    if (dayNumber >= 1 && dayNumber <= daysInMonth) {
      return dayNumber;
    }
    return null;
  };

  const getRealTotal = () => {
    let sum = 0;
    let result = 0;
    const realTotal = 42;

    if (monthInfo.startWeekday === 0) {
      sum = monthInfo.days + 6;
    } else {
      sum = monthInfo.days + monthInfo.startWeekday - 1;
    }

    result = realTotal - sum;

    return result >= 7 ? realTotal - 7 : realTotal;
  };

  return (
    <div className="p-10">
      <div className="grid grid-cols-7 gap-3">
        {daysOfWeek.map((d) => (
          <div
            key={d}
            className="flex justify-center items-center font-semibold text-xl text-gray-500 bg-pink-200/50"
          >
            {d}
          </div>
        ))}
        {Array.from(
          {
            length: getRealTotal(),
          },
          (_, i) => {
            const buttonNum = i + 1;
            const dayNumber = getDayNumber(i);
            const hasNumber = dayNumber !== null;
            return (
              <Button
                key={buttonNum}
                className="button-calendar"
                label={dayNumber !== null ? dayNumber : ""}
                onClick={updateDayModal}
                disabled={!hasNumber}
              />
            );
          }
        )}
      </div>
      {isUpdateDayModalOpen && (
        <UpdateDayView
          onConfirm={() => {}}
          onCancel={onCloseUpdateModal}
          onClose={onCloseUpdateModal}
        />
      )}
    </div>
  );
};
