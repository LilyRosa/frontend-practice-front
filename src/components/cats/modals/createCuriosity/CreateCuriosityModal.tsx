"use client";

import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import "./styles.css";
import { Dialog } from "primereact/dialog";
import useCreateCuriosity from "./CreateCuriosity";

interface CreateCuriosityProps {
  onConfirm: (description: string, catId: number) => void;
  onClose: () => void;
  onCancel: () => void;
  visible?: boolean;
  cat: CatOutput;
}

export const CreateCuriosityModal = ({
  onConfirm,
  onClose,
  onCancel,
  visible = true,
  cat,
}: CreateCuriosityProps) => {
  const { handleConfirm, description, setDescription } = useCreateCuriosity({
    onConfirm,
    cat,
  });
  return (
    <Dialog
      visible={visible}
      onHide={onClose}
      header="Añadir Curiosidad del Gato"
    >
      <div className=" flex items-center justify-center bg-pink-200 p-2 h-80">
        <div className="glassmorphism-panel w-100 h-60 p-5 border border-white/30 shadow-lg backdrop-blur-md space-y-6">
          <div className="flex flex-col">
            <label htmlFor="" className="text-pink-600 font-semibold mb-2">
              Nueva Curiosidad
            </label>
            <textarea
              id="curiosity"
              placeholder="Ingrese la nueva curiosidad"
              className="glassmorphism-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col justify-end gap-4 sm:flex-row ">
            <Button
              label="Crear"
              className="p-button-accept"
              onClick={handleConfirm}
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
