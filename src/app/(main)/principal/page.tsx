"use client";

import { Sidebar } from "@/src/components/layout/Sidebar";
import { useState } from "react";
import { Menu } from "lucide-react";
import ShoppingPage from "../shopping/page";
import ColorsPage from "../colors/page";
import WatchPage from "../watch/page";
import DayResumePage from "../dayResume/page";
import CatsPage from "../cats/page";
import WorldPlacesPage from "../worldPlaces/page";
import DailyRoutinePage from "../dailyRoutine/page";

export default function PrincipalPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState("shopping");

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const openSection = (section: string) => setCurrentPage(section);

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
      case "watch":
        return <WatchPage />;
      case "worldPlaces":
        return <WorldPlacesPage />;
      case "dailyRoutine":
        return <DailyRoutinePage />;
      default:
        return <div>Crea la página</div>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        onSectionChange={openSection}
        activeSection={currentPage}
        isOpen={isSidebarOpen}
        onToggle={toggleSidebar}
      />

      {/* Contenido: se desplaza a la derecha cuando el sidebar está abierto */}
      <main
        className={`transition-all duration-300 ease-in-out p-8
          ${isSidebarOpen ? "ml-64" : "ml-0"}`}
      >
        {/* Botón hamburguesa flotante solo cuando el sidebar está cerrado */}
        {!isSidebarOpen && (
          <button
            onClick={toggleSidebar}
            className="fixed top-4 left-4 z-20 p-2.5 rounded-xl bg-surface shadow-md text-on-surface/70 hover:text-primary hover:bg-primary/10 transition-colors"
            aria-label="Abrir menú"
          >
            <Menu size={22} />
          </button>
        )}

        <div className="max-w-6xl mx-auto">{renderPage()}</div>
      </main>
    </div>
  );
}
