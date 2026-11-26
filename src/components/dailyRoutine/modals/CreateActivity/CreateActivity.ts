import { useState } from "react";

interface UseCreateActivityProps {
  onConfirm: (activity: string) => void;
  onClose: () => void;
  onCancel: () => void;
}

export const useCreateActivity = ({
  onConfirm,
  onCancel,
  onClose,
}: UseCreateActivityProps) => {
  const [activity, setActivity] = useState("");
  const [error, setError] = useState("");

  //Handles
  const handleConfirm = () => {
    if (!activity.trim()) {
      setError("El nombre es un campo requerido");
      return;
    }
    onConfirm(activity);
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
    activity,
    setActivity,
  };
};

export default useCreateActivity;
