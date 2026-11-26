"use client";

interface MenuComponentViewProps {
  selectedMonth: number;
  onMonthChange: (month: number) => void;
}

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

export const MenuComponentView = ({
  selectedMonth,
  onMonthChange,
}: MenuComponentViewProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {months.map((month, index) => {
        const isActive = selectedMonth === index;
        return (
          <button
            key={month}
            onClick={() => onMonthChange(index)}
            className={`px-4 py-2 rounded-xl text-label-large transition-colors ${
              isActive
                ? "bg-primary text-on-primary shadow-sm"
                : "text-on-surface/70 hover:bg-primary/10 hover:text-primary"
            }`}
          >
            {month}
          </button>
        );
      })}
    </div>
  );
};
