"use client";

import {
  ShoppingCart,
  CalendarDays,
  Drama,
  Cat,
  Clock,
  Globe,
  Palette,
  X,
  Moon,
  Sun,
  type LucideIcon,
} from "lucide-react";
import { useTheme } from "../ui/ThemeContext";
import { Button } from "../ui/Button";

interface SidebarProps {
  onSectionChange: (section: string) => void;
  activeSection?: string;
  isOpen: boolean;
  onToggle: () => void;
}

const sections: { name: string; page: string; icon: LucideIcon }[] = [
  { name: "Lista de Shopping", page: "shopping", icon: ShoppingCart },
  { name: "Planificación Diaria", page: "dailyRoutine", icon: CalendarDays },
  { name: "Resumen del Día", page: "dayResume", icon: Drama },
  { name: "Mis Gatos", page: "cats", icon: Cat },
  { name: "Reloj Digital", page: "watch", icon: Clock },
  { name: "Lugares del Mundo", page: "worldPlaces", icon: Globe },
  { name: "Formación de Colores", page: "colors", icon: Palette },
];

export const Sidebar = ({
  onSectionChange,
  activeSection,
  isOpen,
  onToggle,
}: SidebarProps) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <aside
      className={`fixed top-0 left-0 h-screen w-64 bg-surface shadow-lg z-30 flex flex-col
        transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
    >
      {/* Cabecera con hamburguesa */}
      <div className="flex items-center justify-between p-4">
        <h2 className="text-lg font-bold text-primary">Miniproyectos</h2>
        <div className="flex items-center gap-2">
          <Button
            variant="icon"
            icon={theme === "light" ? Moon : Sun}
            iconSize={20}
            onClick={toggleTheme}
          />
          <button
            onClick={onToggle}
            className="p-2 rounded-xl text-on-surface/60 hover:text-primary hover:bg-primary/10 transition-colors"
            aria-label="Cerrar menú"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Items */}
      <nav className="flex-1 px-3 pb-4 flex flex-col gap-1 overflow-y-auto">
        {sections.map((s) => {
          const Icon = s.icon;
          const isActive = activeSection === s.page;
          return (
            <button
              key={s.page}
              onClick={() => onSectionChange(s.page)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-left w-full ${
                isActive
                  ? "bg-primary text-on-primary shadow-sm"
                  : "text-on-surface/70 hover:bg-primary/10 hover:text-primary"
              }`}
            >
              <Icon size={20} strokeWidth={2} />
              <span>{s.name}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};
