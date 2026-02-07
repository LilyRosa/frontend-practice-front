"use client";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import "./styles.css";
import useCreateProduct from "./CreateProduct";

interface UseCreateProductProps {
  onConfirm: (product: string) => void;
  onClose: () => void;
  onCancel: () => void;
  visible?: boolean;
}

export const CreateProductView = ({
  onConfirm,
  onCancel,
  onClose,
  visible = true,
}: UseCreateProductProps) => {
  const {
    handleConfirm,
    handleCancel,
    handleClose,
    productName,
    setProductName,
  } = useCreateProduct({
    onConfirm,
    onCancel,
    onClose,
  });
  return (
    <Dialog
      visible={visible}
      onHide={handleClose}
      header="Añadir Nuevo Producto"
    >
      <div className="panel">
        <div className="p-4 flex gap-4 pt-15 pb-10">
          <label className="text-xl text-pink-700 font-bold">
            Nombre del Producto
          </label>
          <input
            type="text"
            className="p-input"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />
        </div>
        <div className="flex justify-end items-end">
          <Button
            label="Cancelar"
            className="p-button-reject p-button-dialog"
            onClick={handleCancel}
          />
          <Button
            label="Aceptar"
            className="p-button-accept p-button-dialog"
            onClick={handleConfirm}
          />
        </div>
      </div>
    </Dialog>
  );
};
