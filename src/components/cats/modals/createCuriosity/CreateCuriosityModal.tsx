"use client";

import { Modal } from "@/src/components/ui/Modal";
import { Textarea } from "@/src/components/ui/TextArea";
import useCreateCuriosity from "./CreateCuriosity";

interface CreateCuriosityProps {
  onConfirm: (description: string, catId: number) => void;
  onClose: () => void;
  onCancel: () => void;
  cat: CatOutput;
}

export const CreateCuriosityModal = ({
  onConfirm,
  onClose,
  cat,
}: CreateCuriosityProps) => {
  const { handleConfirm, description, setDescription } = useCreateCuriosity({
    onConfirm,
    cat,
  });

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title="Añadir Curiosidad del Gato"
      onConfirm={handleConfirm}
      confirmLabel="Crear"
      cancelLabel="Cancelar"
      size="md"
    >
      <Textarea
        id="curiosity"
        label="Nueva Curiosidad"
        placeholder="Ingrese la nueva curiosidad"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={4}
        required
      />
    </Modal>
  );
};
