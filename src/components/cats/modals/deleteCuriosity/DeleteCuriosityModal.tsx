import { ConfirmDialog } from "primereact/confirmdialog";
import "./styles.css";

interface DeleteCuriosityModalProps {
  onConfirm: () => void;
  onCancel: () => void;
  onClose: () => void;
  visible?: boolean;
}

export const DeleteCuriosityModal = ({
  onConfirm,
  onCancel,
  onClose,
  visible = true,
}: DeleteCuriosityModalProps) => {
  return (
    <>
      <ConfirmDialog
        visible={visible}
        header="Confirmación de Eliminación"
        message="¿Desea eliminar esta curiosidad permanentemente?"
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
