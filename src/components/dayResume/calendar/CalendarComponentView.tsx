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
  const {
    isUpdateDayModalOpen,
    updateDayModal,
    onCloseUpdateModal,
    refreshDayResumes,
    getDayState,
    getStateColor,
    currentMonth,
    setCurrentMonth,
    currentYear,
    setCurrentYear,
  } = useCalendarComponent();

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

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

  const getWeekdayName = (weekday: number) => {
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

  const getDayNumber = (index: number) => {
    const startWeekday = monthInfo.startWeekday;
    const daysInMonth = monthInfo.days;

    const adjustedStartWeekday = startWeekday === 0 ? 6 : startWeekday - 1;

    // Calcular el día del mes para esta posición
    const dayNumber = index - adjustedStartWeekday + 1;
    console.log(dayNumber);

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

  const handleDayClick = (dayNumber: number) => {
    // Crear la fecha seleccionada
    const date = new Date(currentYear, currentMonth, dayNumber);
    setSelectedDate(date);
    updateDayModal(); // Abrir el modal
  };

  const handleDaySaved = async () => {
    await refreshDayResumes(); // Recargar los datos
    onCloseUpdateModal(); // Cerrar el modal
  };

  const isDateFuture = (year: number, month: number, day: number) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dateToCheck = new Date(year, month, day);
    dateToCheck.setHours(0, 0, 0, 0);

    return dateToCheck > today;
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
            const isFuture =
              hasNumber && isDateFuture(currentYear, currentMonth, dayNumber!);
            const dayState = hasNumber
              ? getDayState(currentYear, currentMonth, dayNumber!)
              : null;
            const stateColor = getStateColor(dayState);
            return (
              <Button
                key={buttonNum}
                className="button-calendar"
                label={dayNumber !== null ? dayNumber : ""}
                onClick={() =>
                  hasNumber && !isFuture && handleDayClick(dayNumber!)
                }
                disabled={!hasNumber || isFuture}
                style={{
                  backgroundColor: stateColor ? `${stateColor}30` : undefined,
                  border: stateColor ? `2px solid ${stateColor}` : undefined,
                  transition: "all 0.3s ease",
                }}
              />
            );
          }
        )}
      </div>
      {isUpdateDayModalOpen && selectedDate && (
        <UpdateDayView
          selectedDate={selectedDate}
          onConfirm={() => {}}
          onCancel={onCloseUpdateModal}
          onClose={onCloseUpdateModal}
          onUpdate={handleDaySaved}
        />
      )}
    </div>
  );
};
