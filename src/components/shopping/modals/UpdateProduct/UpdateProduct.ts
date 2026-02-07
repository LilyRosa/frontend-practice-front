import { useEffect, useState } from "react";
import ProductShoppingOutput from "../../../../api/shopping/interface/shopping-interfaces";

interface UseUpdateProductProps {
  productToUpdate: ProductShoppingOutput | null;
  onConfirm: (product: string) => void;
  onClose: () => void;
  onCancel: () => void;
}

export const useUpdateProduct = ({
  productToUpdate,
  onConfirm,
  onCancel,
  onClose,
}: UseUpdateProductProps) => {
  const [productName, setProductName] = useState(
    productToUpdate?.product || ""
  );

  const [error, setError] = useState("");

  //Efecto para cargar el nombre del producto en el modal de actualizar
  useEffect(() => {
    if (productToUpdate) {
      setProductName(productToUpdate.product);
    } else {
      setProductName(""); // Resetear si se cierra el modal
    }
  }, [productToUpdate]);

  //Handles
  const handleConfirm = () => {
    if (!productName.trim()) {
      setError("El nombre es un campo requerido");
      return;
    }
    onConfirm(productName);
  };

  const handleCancel = () => {
    onCancel();
  };

  const handleClose = () => {
    onClose();
  };

  return {
    handleConfirm,
    handleCancel,
    handleClose,
    productName,
    setProductName,
  };
};

export default useUpdateProduct;
