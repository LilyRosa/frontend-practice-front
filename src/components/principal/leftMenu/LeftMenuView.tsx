import { Button } from "primereact/button";
import "./styles.css";

interface LeftMenuProps {
  onSectionChange: (section: string) => void;
}

export const LeftMenu = ({ onSectionChange }: LeftMenuProps) => {
  console.log("LeftMenu montado, onSectionChange es:", onSectionChange); // Debug
  const sections = [
    { name: "Lista de Shopping", page: "shopping" },
    { name: "Planificación Diaria", page: "dailyRoutine" },
    { name: "Resumen del Día", page: "dayResume" },
    { name: "Mis Gatos", page: "cats" },
    { name: "Pros y Contras", page: "prosContras" },
    { name: "Reloj Digital", page: "watch" },
    { name: "Lugares del Mundo", page: "worldPlaces" },
    { name: "Formación de Colores", page: "colors" },
  ];

  const handleClick = (page: string) => {
    console.log("Botón clickeado:", page); // Debug
    onSectionChange(page);
  };

  return (
    <div className="flex flex-col w-100 h-screen container">
      {sections.map((s) => (
        <Button
          key={s.name}
          className="btnMenu w-100"
          label={s.name}
          onClick={() => handleClick(s.page)}
        />
      ))}
    </div>
  );
};
