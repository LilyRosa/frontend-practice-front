import { LucideIcon } from "lucide-react";

type ButtonProps = {
  variant?: "primary" | "secondary" | "icon" | "danger";
  children?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  iconSize?: number;
};

export function Button({
  variant = "primary",
  children,
  onClick,
  disabled,
  icon: Icon,
  iconPosition = "left",
  iconSize = 18,
}: ButtonProps) {
  const base =
    variant === "icon"
      ? "w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200"
      : "flex items-center justify-center gap-2 rounded-xl px-8 py-2 text-label-large font-medium transition-colors";

  const styles = {
    primary:
      "bg-primary text-on-primary hover:bg-primary-hover focus:bg-primary-focus",
    secondary:
      "border border-outline text-on-surface hover:bg-primary/10 hover:border-primary/30 focus:bg-primary/15 transition-colors",
    icon: "bg-tertiary text-accent-pink shadow-icon hover:shadow-icon-hover hover:-translate-y-0.5 hover:bg-tertiary/80",
    danger: "bg-error text-on-error hover:bg-error/90 focus:bg-error/80",
  };

  return (
    <button
      className={`${base} ${styles[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
      onClick={onClick}
      disabled={disabled}
    >
      {Icon && iconPosition === "left" && <Icon size={iconSize} />}
      {children}
      {Icon && iconPosition === "right" && <Icon size={iconSize} />}
    </button>
  );
}
