"use client";

import { Modal } from "@/src/components/ui/Modal";
import { Input } from "@/src/components/ui/Input";
import useUpdateProduct from "./UpdateProduct";
import { ProductShoppingOutput } from "@/src/api/shopping/interface/shopping-interfaces";

interface UpdateProductViewProps {
  productToUpdate: ProductShoppingOutput | null;
  onConfirm: (product: string) => void;
  onClose: () => void;
  onCancel: () => void;
}

export const UpdateProductView = ({
  productToUpdate,
  onConfirm,
  onCancel,
  onClose,
}: UpdateProductViewProps) => {
  const { handleConfirm, handleClose, productName, setProductName } =
    useUpdateProduct({
      productToUpdate,
      onConfirm,
      onCancel,
      onClose,
    });

  return (
    <Modal
      isOpen={true}
      onClose={handleClose}
      title="Actualizar producto"
      onConfirm={handleConfirm}
      confirmLabel="Guardar"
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
