"use client";
import { useEffect, useState } from "react";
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

    const dayNumber = index - adjustedStartWeekday + 1;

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
    const date = new Date(currentYear, currentMonth, dayNumber);
    setSelectedDate(date);
    updateDayModal();
  };

  const handleDaySaved = async () => {
    await refreshDayResumes();
    onCloseUpdateModal();
  };

  const isDateFuture = (year: number, month: number, day: number) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dateToCheck = new Date(year, month, day);
    dateToCheck.setHours(0, 0, 0, 0);

    return dateToCheck > today;
  };

  return (
    <div className="w-full p-4 md:p-8 flex justify-center">
      {/* En móvil: ancho completo. En escritorio: max-w-3xl como antes */}
      <div className="w-full md:max-w-2xl bg-surface rounded-3xl shadow-lg p-4 md:p-8">
        {/* Días de la semana */}
        <div className="grid grid-cols-7 gap-1 md:gap-2 mb-2">
          {daysOfWeek.map((d) => (
            <div
              key={d}
              className="flex justify-center items-center py-2 md:py-2 rounded-lg bg-secondary/20 text-secondary font-semibold text-xs md:text-sm"
            >
              <span className="hidden md:inline">{d}</span>
              <span className="md:hidden">{d.charAt(0)}</span>
            </div>
          ))}
        </div>

        {/* Celdas de los días */}
        <div className="grid grid-cols-7 gap-1 md:gap-2">
          {Array.from({ length: getRealTotal() }, (_, i) => {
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
              <button
                key={buttonNum}
                onClick={() =>
                  hasNumber && !isFuture && handleDayClick(dayNumber!)
                }
                disabled={!hasNumber || isFuture}
                className={`aspect-square flex items-center justify-center rounded-lg md:rounded-xl text-sm md:text-base font-medium transition-all
                  ${!hasNumber ? "invisible" : ""}
                  ${
                    isFuture
                      ? "text-on-surface/30 cursor-not-allowed"
                      : "text-on-surface hover:bg-primary/10 hover:text-primary cursor-pointer"
                  }
                `}
                style={{
                  backgroundColor: stateColor ? `${stateColor}30` : undefined,
                  border: stateColor ? `2px solid ${stateColor}` : undefined,
                  transition: "all 0.3s ease",
                }}
              >
                {dayNumber}
              </button>
            );
          })}
        </div>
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
