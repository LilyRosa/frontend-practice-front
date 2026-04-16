interface UseUpdateDayProps {
  onConfirm: (dayColor: string, dayDescription: string) => void;
  onClose: () => void;
  onCancel: () => void;
}

const useUpdateDay = ({ onConfirm, onClose, onCancel }: UseUpdateDayProps) => {
  //Handlers
  const handleCancel = () => {
    onCancel();
  };

  const handleClose = () => {
    onClose();
  };

  const handleConfirm = (dayColor: string, dayDescription: string) => {
    onConfirm(dayColor, dayDescription);
  };

  return {
    handleCancel,
    handleClose,
    handleConfirm,
  };
};

export default useUpdateDay;
