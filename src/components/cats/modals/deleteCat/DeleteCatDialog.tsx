import { ConfirmDialog } from "primereact/confirmdialog";
import "./styles.css";

interface DeleteCatDialogProps {
  onConfirm: () => void;
  onCancel: () => void;
  onClose: () => void;
  visible?: boolean;
}

export const DeleteCatDialog = ({
  onConfirm,
  onCancel,
  onClose,
  visible = true,
}: DeleteCatDialogProps) => {
  return (
    <>
      <ConfirmDialog
        visible={visible}
        header="Confirmación de Eliminación"
        message="¿Desea eliminar este gato permanentemente?"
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
