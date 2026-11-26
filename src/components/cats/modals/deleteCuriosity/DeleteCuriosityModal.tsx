"use client";

import { Modal } from "@/src/components/ui/Modal";

interface DeleteCuriosityModalProps {
  onConfirm: () => void;
  onCancel: () => void;
  onClose: () => void;
}

export const DeleteCuriosityModal = ({
  onConfirm,
  onClose,
}: DeleteCuriosityModalProps) => {
  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title="Confirmación de Eliminación"
      onConfirm={onConfirm}
      confirmLabel="Aceptar"
      cancelLabel="Cancelar"
      confirmVariant="danger"
      size="sm"
    >
      <p>¿Desea eliminar esta curiosidad permanentemente?</p>
    </Modal>
  );
};
