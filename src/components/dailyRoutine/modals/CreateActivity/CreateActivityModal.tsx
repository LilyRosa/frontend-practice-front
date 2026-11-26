"use client";

import { Modal } from "@/src/components/ui/Modal";
import { Input } from "@/src/components/ui/Input";
import useCreateActivity from "./CreateActivity";

interface CreateActivityModalProps {
  onConfirm: (activity: string) => void;
  onClose: () => void;
  onCancel: () => void;
}

export const CreateActivityModal = ({
  onConfirm,
  onCancel,
  onClose,
}: CreateActivityModalProps) => {
  const { handleConfirm, handleClose, activity, setActivity } =
    useCreateActivity({ onConfirm, onCancel, onClose });

  return (
    <Modal
      isOpen={true}
      onClose={handleClose}
      title="Añadir Nueva Actividad"
      onConfirm={handleConfirm}
      confirmLabel="Aceptar"
      cancelLabel="Cancelar"
      size="sm"
    >
      <Input
        id="activity"
        label="Actividad"
        placeholder="Ej. Correr, Leer, Meditar..."
        value={activity}
        onChange={(e) => setActivity(e.target.value)}
        required
      />
    </Modal>
  );
};
