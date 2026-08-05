import { ConfirmDialog } from "primereact/confirmdialog";
import "./styles.css";

interface DeletePlaceDialogProps {
  onConfirm: () => void;
  onCancel: () => void;
  onClose: () => void;
  visible?: boolean;
}

export const DeletePlaceDialog = ({
  onConfirm,
  onCancel,
  onClose,
  visible = true,
}: DeletePlaceDialogProps) => {
  return (
    <>
      <ConfirmDialog
        visible={visible}
        header="Confirmación de Eliminación"
        message="¿Desea eliminar este lugar permanentemente?"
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
