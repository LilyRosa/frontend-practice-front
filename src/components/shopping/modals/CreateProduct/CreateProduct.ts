import { useState } from "react";

interface UseCreateProductProps {
  onConfirm: (product: string) => void;
  onClose: () => void;
  onCancel: () => void;
}

export const useCreateProduct = ({
  onConfirm,
  onCancel,
  onClose,
}: UseCreateProductProps) => {
  const [productName, setProductName] = useState("");
  const [error, setError] = useState("");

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

export default useCreateProduct;
