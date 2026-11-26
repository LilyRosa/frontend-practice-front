import { InputHTMLAttributes } from "react";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: string;
};

export function Checkbox({
  label,
  id,
  className = "",
  ...props
}: CheckboxProps) {
  return (
    <div className="flex items-center gap-2">
      <input
        id={id}
        type="checkbox"
        className={`w-5 h-5 rounded border border-outline bg-surface text-primary
          accent-primary cursor-pointer transition
          focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
          disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
        {...props}
      />
      {label && (
        <label
          htmlFor={id}
          className="text-body-medium text-on-surface cursor-pointer select-none"
        >
          {label}
        </label>
      )}
    </div>
  );
}
