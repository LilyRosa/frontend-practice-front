"use client";

import { Modal } from "@/src/components/ui/Modal";

interface DeletePlaceDialogProps {
  onConfirm: () => void;
  onCancel: () => void;
  onClose: () => void;
}

export const DeletePlaceDialog = ({
  onConfirm,
  onClose,
}: DeletePlaceDialogProps) => {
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
      <p>¿Desea eliminar este lugar permanentemente?</p>
    </Modal>
  );
};
