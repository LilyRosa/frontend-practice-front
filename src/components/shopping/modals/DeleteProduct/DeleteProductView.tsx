import { ConfirmDialog } from "primereact/confirmdialog";
import "./styles.css";

interface DeleteProductViewProps {
  onConfirm: () => void;
  onCancel: () => void;
  onClose: () => void;
}

export const DeleteProductView = ({
  onConfirm,
  onCancel,
  onClose,
}: DeleteProductViewProps) => {
  return (
    <>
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
