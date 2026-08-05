import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import "./styles.css";
import useUpdateDay from "./UpdateDay";
import { useState } from "react";

interface UseUpdateDayProps {
  onConfirm: (product: string) => void;
  onClose: () => void;
  onCancel: () => void;
  onUpdate: () => void;
  visible?: boolean;
  selectedDate: Date;
}

export const UpdateDayView = ({
  onConfirm,
  onCancel,
  onClose,
  visible = true,
  selectedDate,
  onUpdate,
}: UseUpdateDayProps) => {
  const {
    handleCancel,
    handleClose,
    description,
    setDescription,
    selectedState,
    setSelectedState,
    handleSave,
  } = useUpdateDay({
    onConfirm,
    onClose,
    onCancel,
    selectedDate,
    onUpdate,
  });

  const states = [
    { name: "Muy Feliz", color: "#FFD700", value: "excited" },
    { name: "Feliz", color: "#FF1493", value: "happy" },
    { name: "Neutro", color: "#8b9b9b", value: "neutral" },
    { name: "Decepcionante", color: "#4CAF50", value: "disappointed" },
    { name: "Triste", color: "#2196F3", value: "sad" },
    { name: "Estresante", color: "#FF6600", value: "stressed" },
  ];

  return (
    <Dialog visible={visible} onHide={handleClose} header="Actualizar día">
      <div className="panel">
        <div>
          <p className="text-xl font-bold  text-pink-700">
            Selecciona el sentimiento del día
          </p>
          <div className="states-grid mt-3">
            {states.map((s) => (
              <label
                key={s.value}
                className="flex items-center gap-2"
                style={{
                  boxShadow: `0 0 15px ${s.color}`,
                  padding: "8px 12px",
                  borderRadius: "8px",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                  backgroundColor:
                    selectedState === s.value ? `${s.color}60` : "transparent",
                }}
              >
                <input
                  type="radio"
                  name="dailyState"
                  value={s.value}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-5 h-5 p-radio"
                  style={{
                    backgroundColor:
                      selectedState === s.value ? s.color : "white",
                    borderColor:
                      selectedState === s.value ? s.color : "rgb(68, 67, 67)",
                  }}
                />

                <span>{s.name}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="flex flex-col">
          <label
            htmlFor="description"
            className="text-pink-700 font-bold text-xl"
          >
            Descripción de tu día
          </label>
          <textarea
            className="p-text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="flex justify-end">
          <Button label="Guardar" className="button" onClick={handleSave} />
          <Button label="Cancelar" className="button" onClick={handleCancel} />
        </div>
      </div>
    </Dialog>
  );
};
