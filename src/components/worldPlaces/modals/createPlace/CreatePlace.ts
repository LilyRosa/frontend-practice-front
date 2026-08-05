import { useState } from "react";

interface UseCreatePlaceProps {
  onConfirm: (place: string, description: string, country: string) => void;
  onClose: () => void;
  onCancel: () => void;
}

export const useCreatePlace = ({
  onConfirm,
  onCancel,
  onClose,
}: UseCreatePlaceProps) => {
  const [place, setPlace] = useState("");
  const [description, setDescription] = useState("");
  const [country, setCountry] = useState("");
  const [error, setError] = useState("");

  //Handles
  const handleConfirm = () => {
    if (!place.trim()) {
      setError("El lugar es un campo requerido");
      return;
    }
    onConfirm(place, description, country);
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
    place,
    setPlace,
    description,
    setDescription,
    country,
    setCountry,
  };
};

export default useCreatePlace;
