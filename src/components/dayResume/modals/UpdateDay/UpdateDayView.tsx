"use client";

import { Modal } from "@/src/components/ui/Modal";
import { Textarea } from "@/src/components/ui/TextArea";
import useUpdateDay from "./UpdateDay";
import { RadioButton } from "@/src/components/ui/RadioButton";

interface UseUpdateDayProps {
  onConfirm: (product: string) => void;
  onClose: () => void;
  onCancel: () => void;
  onUpdate: () => void;
  selectedDate: Date;
}

const states = [
  { name: "Muy Feliz", color: "#FFD700", value: "excited" },
  { name: "Feliz", color: "#FF1493", value: "happy" },
  { name: "Neutro", color: "#8b9b9b", value: "neutral" },
  { name: "Decepcionante", color: "#4CAF50", value: "disappointed" },
  { name: "Triste", color: "#2196F3", value: "sad" },
  { name: "Estresante", color: "#FF6600", value: "stressed" },
];

export const UpdateDayView = ({
  onConfirm,
  onCancel,
  onClose,
  selectedDate,
  onUpdate,
}: UseUpdateDayProps) => {
  const {
    handleClose,
    description,
    setDescription,
    selectedState,
    setSelectedState,
    handleSave,
  } = useUpdateDay({ onConfirm, onClose, onCancel, selectedDate, onUpdate });

  return (
    <Modal
      isOpen={true}
      onClose={handleClose}
      title="Actualizar día"
      onConfirm={handleSave}
      confirmLabel="Guardar"
      cancelLabel="Cancelar"
      size="md"
    >
      <div className="space-y-4">
        {/* Selección de sentimiento */}
        <div>
          <p className="text-title-medium text-on-surface mb-3">
            Selecciona el sentimiento del día
          </p>
          <div className="grid grid-cols-2 gap-2">
            {states.map((s) => (
              <label
                key={s.value}
                className="flex items-center gap-2 px-3 py-2 rounded-xl cursor-pointer transition-all border"
                style={{
                  borderColor:
                    selectedState === s.value ? s.color : "var(--outline)",
                  backgroundColor:
                    selectedState === s.value
                      ? `color-mix(in srgb, ${s.color} 20%, transparent)`
                      : "transparent",
                }}
              >
                <RadioButton
                  id={`state-${s.value}`}
                  name="dailyState"
                  value={s.value}
                  checked={selectedState === s.value}
                  onChange={(e) => setSelectedState(e.target.value)}
                  color={s.color}
                />
                <span className="text-body-medium text-on-surface">
                  {s.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Descripción */}
        <Textarea
          id="description"
          label="Descripción de tu día"
          placeholder="¿Cómo fue tu día?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
        />
      </div>
    </Modal>
  );
};
