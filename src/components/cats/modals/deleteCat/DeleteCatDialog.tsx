"use client";

import { Modal } from "@/src/components/ui/Modal";

interface DeleteCatDialogProps {
  onConfirm: () => void;
  onCancel: () => void;
  onClose: () => void;
}

export const DeleteCatDialog = ({
  onConfirm,
  onClose,
}: DeleteCatDialogProps) => {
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
      <p>¿Desea eliminar este gato permanentemente?</p>
    </Modal>
  );
};
