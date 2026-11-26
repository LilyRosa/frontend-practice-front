import { useEffect, useState } from "react";
import { DailyRoutineOutput } from "@/src/api/daily-routine/interface/daily-routine.interfaces";

interface UseUpdateActivityProps {
  activityToUpdate: DailyRoutineOutput | null;
  onConfirm: (activity: string) => void;
  onClose: () => void;
  onCancel: () => void;
}

export const useUpdateActivity = ({
  activityToUpdate,
  onConfirm,
  onCancel,
  onClose,
}: UseUpdateActivityProps) => {
  const [activityName, setActivityName] = useState(
    activityToUpdate?.activity || ""
  );

  const [error, setError] = useState("");

  //Efecto para cargar el nombre de la actividad en el modal de actualizar
  useEffect(() => {
    if (activityName) {
      setActivityName(activityToUpdate?.activity);
    } else {
      setActivityName(""); // Resetear si se cierra el modal
    }
  }, [activityToUpdate]);

  //Handles
  const handleConfirm = () => {
    if (!activityName.trim()) {
      setError("El nombre es un campo requerido");
      return;
    }
    onConfirm(activityName);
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
    activityName,
    setActivityName,
  };
};

export default useUpdateActivity;
