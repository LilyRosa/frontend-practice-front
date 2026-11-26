"use client";

import { InputHTMLAttributes } from "react";

type RadioButtonProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: string;
  color?: string; // color del círculo cuando está seleccionado
};

export function RadioButton({
  label,
  id,
  color = "var(--primary)",
  className = "",
  ...props
}: RadioButtonProps) {
  return (
    <label
      htmlFor={id}
      className={`flex items-center gap-2 cursor-pointer select-none ${className}`}
    >
      <span className="relative inline-flex items-center justify-center">
        <input id={id} type="radio" className="peer sr-only" {...props} />
        {/* Círculo exterior */}
        <span
          className="w-5 h-5 rounded-full border-2 border-outline transition-colors
                     peer-checked:border-[var(--radio-color)]
                     peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2"
          style={{ "--radio-color": color } as React.CSSProperties}
        />
        {/* Punto interior */}
        <span
          className="absolute w-2.5 h-2.5 rounded-full scale-0 transition-transform
                     peer-checked:scale-100"
          style={{ backgroundColor: color }}
        />
      </span>
      {label && (
        <span className="text-body-medium text-on-surface">{label}</span>
      )}
    </label>
  );
}
