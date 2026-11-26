"use client";

import { Modal } from "@/src/components/ui/Modal";
import { Input } from "@/src/components/ui/Input";
import { DailyRoutineOutput } from "@/src/api/daily-routine/interface/daily-routine.interfaces";
import useUpdateActivity from "./UpdateActivity";

interface UpdateActivityModalProps {
  activityToUpdate: DailyRoutineOutput | null;
  onConfirm: (activity: string) => void;
  onClose: () => void;
  onCancel: () => void;
}

export const UpdateActivityModal = ({
  activityToUpdate,
  onConfirm,
  onCancel,
  onClose,
}: UpdateActivityModalProps) => {
  const { handleConfirm, handleClose, activityName, setActivityName } =
    useUpdateActivity({ activityToUpdate, onConfirm, onCancel, onClose });

  return (
    <Modal
      isOpen={true}
      onClose={handleClose}
      title="Actualizar Actividad"
      onConfirm={handleConfirm}
      confirmLabel="Guardar"
      cancelLabel="Cancelar"
      size="sm"
    >
      <Input
        id="activity"
        label="Actividad"
        placeholder="Ej. Correr, Leer, Meditar..."
        value={activityName}
        onChange={(e) => setActivityName(e.target.value)}
        required
      />
    </Modal>
  );
};
