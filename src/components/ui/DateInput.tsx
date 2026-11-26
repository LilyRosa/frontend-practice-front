// components/ui/DateInput.tsx
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

type DateInputProps = {
  label?: string;
  id?: string;
  selected: Date | null;
  onChange: (date: Date | null) => void;
  placeholderText?: string;
};

export function DateInput({
  label,
  id,
  selected,
  onChange,
  placeholderText,
}: DateInputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-label-large text-on-surface">
          {label}
        </label>
      )}
      <DatePicker
        id={id}
        selected={selected}
        onChange={onChange}
        dateFormat="dd/MM/yyyy"
        placeholderText={placeholderText}
        className="w-full rounded-xl border border-outline bg-surface px-4 py-2.5 text-body-large text-on-surface placeholder:text-on-surface/40 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
        showYearDropdown
        showMonthDropdown
        dropdownMode="select"
      />
    </div>
  );
}
