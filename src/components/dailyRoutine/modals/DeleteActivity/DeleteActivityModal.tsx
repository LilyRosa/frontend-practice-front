import { ConfirmDialog } from "primereact/confirmdialog";
import "./styles.css";
import { Modal } from "@/src/components/ui/Modal";

interface DeleteActivityModalProps {
  onConfirm: () => void;
  onClose: () => void;
}

export const DeleteActivityModal = ({
  onConfirm,
  onClose,
}: DeleteActivityModalProps) => {
  return (
    <>
      <Modal
        isOpen={true}
        onClose={onClose}
        title="Confirmación de Eliminación"
        onConfirm={onConfirm}
        confirmLabel="Aceptar"
        cancelLabel="Cancelar"
        size="sm"
        confirmVariant="danger"
      >
        <p>¿Desea eliminar esta actividad permanentemente?</p>
      </Modal>
    </>
  );
};
