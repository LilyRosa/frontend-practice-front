import { ConfirmDialog } from "primereact/confirmdialog";
import "./styles.css";
import { Toast } from "primereact/toast";

interface DeleteProductViewProps {
  onConfirm: () => void;
  onCancel: () => void;
  onClose: () => void;
  toastRef;
}

export const DeleteProductView = ({
  onConfirm,
  onCancel,
  onClose,
  toastRef,
}: DeleteProductViewProps) => {
  return (
    <>
      <Toast ref={toastRef} />
      <ConfirmDialog
        visible={true}
        header="Confirmación de Eliminación"
        message="¿Desea eliminar este producto permanentemente?"
        acceptLabel="Aceptar"
        rejectLabel="Cancelar"
        accept={onConfirm}
        reject={onCancel}
        onHide={onClose}
        acceptClassName="p-button-accept p-button-dialog"
        rejectClassName="p-button-reject p-button-dialog"
        className="dialog"
      />
    </>
  );
};
