"use client";

import { ReactNode } from "react";

type TooltipProps = {
  content: string;
  children: ReactNode;
  position?: "top" | "bottom" | "left" | "right";
};

const positionClasses = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
};

export function Tooltip({ content, children, position = "top" }: TooltipProps) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span
        className={`absolute z-50 whitespace-nowrap rounded-full bg-secondary px-3 py-1.5 text-label-small text-on-secondary
          opacity-0 pointer-events-none transition-opacity duration-150
          group-hover:opacity-100 ${positionClasses[position]}`}
        role="tooltip"
      >
        {content}
      </span>
    </span>
  );
}
