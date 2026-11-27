import { type LucideIcon } from "lucide-react";

type InitialCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export function InitialCard({
  title,
  description,
  icon: Icon,
}: InitialCardProps) {
  return (
    <div className="group text-left rounded-2xl bg-surface shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      <div className="h-1.5 w-full bg-gradient-to-r from-primary to-primary-container" />
      <div className="p-4 md:p-5">
        <div className="mb-3 w-12 h-12 flex items-center justify-center rounded-xl bg-primary-container">
          <Icon
            size={26}
            strokeWidth={2}
            className="text-on-primary-container"
          />
        </div>
        <h3 className="font-bold text-title-medium md:text-lg text-on-surface group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-body-medium text-on-surface/60 mt-1">
          {description}
        </p>
      </div>
    </div>
  );
}
