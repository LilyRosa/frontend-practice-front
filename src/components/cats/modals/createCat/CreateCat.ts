import { useState } from "react";

interface UseCreateCatProps {
  onConfirm: (name: string, birth: Date, death: Date, photo: string) => void;
  onClose: () => void;
  onCancel: () => void;
}

export const useCreateCat = ({
  onConfirm,
  onCancel,
  onClose,
}: UseCreateCatProps) => {
  const [name, setName] = useState("");
  const [birth, setBirth] = useState<Date | null>(null);
  const [death, setDeath] = useState<Date | null>(null);
  const [photo, setPhoto] = useState("");
  const [error, setError] = useState("");

  //Handles
  const handleConfirm = () => {
    onConfirm(name, birth, death, photo);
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
    name,
    setName,
    birth,
    setBirth,
    death,
    setDeath,
    photo,
    setPhoto,
  };
};

export default useCreateCat;
