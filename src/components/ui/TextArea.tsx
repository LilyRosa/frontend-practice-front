import { TextareaHTMLAttributes } from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
};

export function Textarea({
  label,
  id,
  className = "",
  ...props
}: TextareaProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-label-large text-on-surface">
          {label}
        </label>
      )}
      <textarea
        id={id}
        className={`w-full rounded-xl border border-outline bg-surface px-4 py-2.5 text-body-large text-on-surface placeholder:text-on-surface/40 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition resize-y min-h-[100px] ${className}`}
        {...props}
      />
    </div>
  );
}
