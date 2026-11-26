"use client";

import { Modal } from "@/src/components/ui/Modal";

interface DetailsCatProps {
  onClose: () => void;
  onCancel: () => void;
  cat: CatOutput;
  curiosities: CatCuriosities[];
  loading: boolean;
}

export const DetailsCatModalView = ({
  onClose,
  cat,
  curiosities,
  loading,
}: DetailsCatProps) => {
  const formatDate = (date: Date) => {
    if (!date) return "Fecha no disponible";
    try {
      const d = new Date(date);
      const day = d.getDate().toString().padStart(2, "0");
      const month = (d.getMonth() + 1).toString().padStart(2, "0");
      const year = d.getFullYear();
      return `${day}/${month}/${year}`;
    } catch (error) {
      console.error("Error formateando fecha:", error);
      return "Fecha inválida";
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Detalles del Gato" size="md">
      <div className="space-y-4">
        {/* Foto */}
        <div className="flex justify-center">
          <img
            alt={cat.name}
            src={cat.photo || "/images/foto_tigre.png"}
            className="w-60 h-60 object-cover rounded-xl"
          />
        </div>

        {/* Datos */}
        <div className="space-y-2">
          <div className="flex gap-2">
            <span className="text-label-large text-primary">Nombre:</span>
            <span className="text-body-medium text-on-surface">{cat.name}</span>
          </div>
          <div className="flex gap-2">
            <span className="text-label-large text-primary">Nacimiento:</span>
            <span className="text-body-medium text-on-surface">
              {formatDate(cat.birth)}
            </span>
          </div>
          <div className="flex gap-2">
            <span className="text-label-large text-primary">
              Fallecimiento:
            </span>
            <span className="text-body-medium text-on-surface">
              {cat.death ? formatDate(cat.death) : "---"}
            </span>
          </div>
        </div>

        {/* Curiosidades */}
        <div>
          <h3 className="text-title-medium text-primary mb-2">Curiosidades</h3>
          {loading ? (
            <p className="text-body-medium text-on-surface/60">
              Cargando curiosidades...
            </p>
          ) : curiosities && curiosities.length > 0 ? (
            <ul className="list-disc pl-5 space-y-1 max-h-[150px] overflow-y-auto">
              {curiosities.map((c) => (
                <li key={c.id} className="text-body-medium text-on-surface">
                  {c.description}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-body-medium text-on-surface/60 italic">
              No hay curiosidades disponibles para este gato
            </p>
          )}
        </div>
      </div>
    </Modal>
  );
};
