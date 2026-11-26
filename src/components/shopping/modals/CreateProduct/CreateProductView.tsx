"use client";

import { Modal } from "@/src/components/ui/Modal";
import useCreateProduct from "./CreateProduct";
import { Input } from "@/src/components/ui/Input";

interface CreateProductViewProps {
  onConfirm: (product: string) => void;
  onClose: () => void;
  onCancel: () => void;
}

export const CreateProductView = ({
  onConfirm,
  onCancel,
  onClose,
}: CreateProductViewProps) => {
  const { handleConfirm, handleClose, productName, setProductName } =
    useCreateProduct({ onConfirm, onCancel, onClose });

  return (
    <Modal
      isOpen={true}
      onClose={handleClose}
      title="Añadir Nuevo Producto"
      onConfirm={handleConfirm}
      confirmLabel="Aceptar"
      cancelLabel="Cancelar"
      size="sm"
    >
      <Input
        id="product-name"
        label="Nombre del Producto"
        placeholder="Ej. Leche, Pan, Huevos..."
        value={productName}
        onChange={(e) => setProductName(e.target.value)}
        required
      />
    </Modal>
  );
};
