"use client";

import { Modal } from "@/src/components/ui/Modal";

interface DeleteProductViewProps {
  onConfirm: () => void;
  onClose: () => void;
}

export const DeleteProductView = ({
  onConfirm,
  onClose,
}: DeleteProductViewProps) => {
  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title="Confirmación de Eliminación"
      onConfirm={onConfirm}
      confirmLabel="Aceptar"
      cancelLabel="Cancelar"
      size="sm"
      confirmVariant="danger"
    >
      <p>¿Desea eliminar este producto permanentemente?</p>
    </Modal>
  );
};
