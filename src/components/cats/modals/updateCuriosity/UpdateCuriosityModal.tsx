"use client";

import { Modal } from "@/src/components/ui/Modal";
import { Textarea } from "@/src/components/ui/TextArea";
import useUpdateCuriosity from "./UpdateCuriosity";

interface UpdateCuriosityProps {
  onConfirm: (curiosity: CatCuriosities) => void;
  onClose: () => void;
  onCancel: () => void;
  curiosity: CatCuriosities | null;
}

export const UpdateCuriosityModal = ({
  onConfirm,
  onClose,
  curiosity,
}: UpdateCuriosityProps) => {
  const { description, setDescription, handleConfirmUpdate } =
    useUpdateCuriosity({
      onConfirm,
      curiosity,
    });

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title="Editar Curiosidad del Gato"
      onConfirm={handleConfirmUpdate}
      confirmLabel="Editar"
      cancelLabel="Cancelar"
      size="md"
    >
      <Textarea
        id="curiosity"
        label="Curiosidad"
        placeholder="Ingrese la curiosidad"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={4}
        required
      />
    </Modal>
  );
};
