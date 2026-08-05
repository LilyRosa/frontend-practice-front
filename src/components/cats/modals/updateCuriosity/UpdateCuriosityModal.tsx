"use client";

import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import "./styles.css";
import { Dialog } from "primereact/dialog";
import useUpdateCuriosity from "./UpdateCuriosity";

interface UpdateCuriosityProps {
  onConfirm: (curiosity: CatCuriosities) => void;
  onClose: () => void;
  onCancel: () => void;
  visible?: boolean;
  curiosity: CatCuriosities | null;
}

export const UpdateCuriosityModal = ({
  onConfirm,
  onClose,
  onCancel,
  visible = true,
  curiosity,
}: UpdateCuriosityProps) => {
  const { description, setDescription, handleConfirmUpdate } =
    useUpdateCuriosity({
      onConfirm,
      curiosity,
    });

  return (
    <Dialog
      visible={visible}
      onHide={onClose}
      header="Editar Curiosidad del Gato"
    >
      <div className=" flex items-center justify-center bg-pink-200 p-2 h-80">
        <div className="glassmorphism-panel w-100 h-60 p-5 border border-white/30 shadow-lg backdrop-blur-md space-y-6">
          <div className="flex flex-col">
            <label htmlFor="" className="text-pink-600 font-semibold mb-2">
              Curiosidad
            </label>
            <textarea
              className="glassmorphism-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="flex flex-col justify-end gap-4 sm:flex-row ">
            <Button
              label="Editar"
              className="p-button-accept"
              onClick={handleConfirmUpdate}
            />
            <Button
              label="Cancelar"
              className="p-button-reject"
              onClick={onCancel}
            />
          </div>
        </div>
      </div>
    </Dialog>
  );
};
