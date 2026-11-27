"use client";

import { useRouter } from "next/navigation";
import {
  ShoppingCart,
  CalendarDays,
  Drama,
  Cat,
  Clock,
  Globe,
  Palette,
} from "lucide-react";
import { Navbar } from "../components/layout/Navbar";
import { InitialCard } from "../components/ui/InitialCard";

const proyectos = [
  {
    titulo: "Lista de Shopping",
    descripcion: "Crea tu lista, marca o elimina productos.",
    icono: ShoppingCart,
    ruta: "/shopping",
  },
  {
    titulo: "Planificación diaria",
    descripcion: "Organiza tus tareas del día y márcalas.",
    icono: CalendarDays,
    ruta: "/planificacion",
  },
  {
    titulo: "Resumen del día",
    descripcion: "Registra tu emoción y una nota del día.",
    icono: Drama,
    ruta: "/resumen",
  },
  {
    titulo: "Mis gatos",
    descripcion: "Registra tus gatos y sus datos.",
    icono: Cat,
    ruta: "/gatos",
  },
  {
    titulo: "Reloj Digital",
    descripcion: "Ve la hora en tiempo real.",
    icono: Clock,
    ruta: "/reloj",
  },
  {
    titulo: "Formación de colores",
    descripcion: "Crea colores y obtén su código RGB.",
    icono: Palette,
    ruta: "/colores",
  },
  {
    titulo: "Lugares del mundo",
    descripcion: "Registra los lugares que quieres conocer.",
    icono: Globe,
    ruta: "/lugares",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-5xl mx-auto p-4 md:p-8">
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-headline-large text-on-background mb-2">
            Miniproyectos
          </h1>
          <p className="text-body-medium text-on-background/60 max-w-2xl mx-auto">
            Miniproyectos interactivos para practicar React y Next.js.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {proyectos.map((p) => (
            <InitialCard
              key={p.titulo}
              title={p.titulo}
              description={p.descripcion}
              icon={p.icono}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
