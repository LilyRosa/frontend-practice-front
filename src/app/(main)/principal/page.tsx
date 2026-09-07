"use client";
import { LeftMenu } from "@/src/components/principal/LeftMenu/LeftMenuView";
import { TopMenu } from "@/src/components/principal/topMenu/TopMenuView";
import { useState } from "react";
import ShoppingPage from "../shopping/page";
import ColorsPage from "../colors/page";
import WatchPage from "../watch/page";
import DayResumePage from "../dayResume/page";
import CatsPage from "../cats/page";
import WorldPlacesPage from "../worldPlaces/page";
import DailyRoutinePage from "../dailyRoutine/page";

export default function PrincipalPage() {
  const [isLeftMenuOpen, setIsLeftMenuOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState("shopping");

  const toggleLeftMenu = () => {
    setIsLeftMenuOpen(!isLeftMenuOpen);
  };

  const openSection = (section: string) => {
    console.log("Cambiando a sección: " + section);
    setCurrentPage(section); // Solo cambia el estado, NO recarga la página
  };

  const renderPage = () => {
    switch (currentPage) {
      case "shopping":
        return <ShoppingPage />;
      case "cats":
        return <CatsPage />;
      case "colors":
        return <ColorsPage />;
      case "dayResume":
        return <DayResumePage />;
      case "prosContras":
        return <div>Pros y Contras</div>;
      case "watch":
        return <WatchPage />;
      case "worldPlaces":
        return <WorldPlacesPage />;
      case "dailyRoutine":
        return <DailyRoutinePage />;
      default:
        return <div>Crea la pagina</div>;
    }
  };

  return (
    <div>
      <div>
        <TopMenu onToggleMenu={toggleLeftMenu} />
      </div>
      <div className="flex flex-row relative">
        <div
          className={`flex flex-col transition-all duration-300 overflow-hidden ${
            isLeftMenuOpen ? "max-w-100" : "max-w-0"
          }`}
        >
          <LeftMenu onSectionChange={openSection} />
        </div>
        <div className="h-screen w-300">{renderPage()}</div>
      </div>
    </div>
  );
}
