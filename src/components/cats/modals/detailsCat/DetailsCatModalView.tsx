"use client";

import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import "./styles.css";
import { Dialog } from "primereact/dialog";

interface DetailsCatProps {
  onClose: () => void;
  onCancel: () => void;
  visible?: boolean;
  cat: CatOutput;
  curiosities: CatCuriosities[];
  loading: boolean;
}

export const DetailsCatModalView = ({
  onClose,
  onCancel,
  visible = true,
  cat,
  curiosities,
  loading,
}: DetailsCatProps) => {
  const formatDate = (date: Date) => {
    if (!date) return "Fecha no disponible";

    try {
      const d = new Date(date);
      console.log("Fecha del gato tipo date ", d);
      console.log("Día date: ", d.getDate());
      const day = d.getDate().toString().padStart(2, "0");
      console.log("Día formateado: ", day);
      const month = (d.getMonth() + 1).toString().padStart(2, "0");
      const year = d.getFullYear();
      console.log(`Fecha formateada: ${day}/${month}/${year}`);
      return `${day}/${month}/${year}`;
    } catch (error) {
      console.error("Error formateando fecha:", error);
      return "Fecha inválida";
    }
  };

  return (
    <Dialog visible={visible} onHide={onClose} header="Detalles del Gato">
      <div className=" flex items-start justify-center bg-pink-100 p-2 h-160">
        <div className="glassmorphism-panel w-100 h-155 p-5 border border-white/30 shadow-lg backdrop-blur-md">
          <div className="flex flex-col items-center mb-10">
            <img
              alt="cat"
              src={cat.photo || "/images/foto_tigre.png"}
              className="w-60 h-60"
            />
          </div>
          <div className="flex flex-row">
            <label
              htmlFor="user"
              className="text-pink-600 font-semibold mb-2 pr-2"
            >
              Nombre del Gato:
            </label>
            <label htmlFor="" className="text-gray-700 font-semibold">
              {cat.name}
            </label>
          </div>
          <div className="flex flex-row">
            <label
              htmlFor="user"
              className="text-pink-600 font-semibold mb-2 pr-2"
            >
              Nacimiento:
            </label>
            <label htmlFor="" className="text-gray-700 font-semibold">
              {formatDate(cat.birth)}
            </label>
          </div>
          <div className="flex flex-row">
            <label
              htmlFor="user"
              className="text-pink-600 font-semibold mb-2 pr-2"
            >
              Fallecimiento:
            </label>
            <label htmlFor="" className="text-gray-700 font-semibold">
              {cat.death ? formatDate(cat.death) : "---"}
            </label>
          </div>

          <div className="flex flex-col mb-5">
            <label className="text-pink-600 font-semibold mb-2 pr-2">
              Curiosidades
            </label>

            {loading ? (
              <div className="glassmorphism-input p-3 text-gray-500">
                Cargando curiosidades...
              </div>
            ) : curiosities && curiosities.length > 0 ? (
              <div className="glassmorphism-input p-3 min-h-[80px] max-h-[150px] overflow-y-auto">
                {curiosities.map((c) => (
                  <div key={c.id} className="mb-2 last:mb-0">
                    <span className="text-gray-700">• {c.description}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="glassmorphism-input p-3 text-gray-400 italic">
                No hay curiosidades disponibles para este gato
              </div>
            )}
          </div>

          <div className="flex flex-col justify-end gap-4 sm:flex-row ">
            <Button
              label="Cerrar"
              className="p-button-reject"
              onClick={onCancel}
            />
          </div>
        </div>
      </div>
    </Dialog>
  );
};
