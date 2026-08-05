import { useEffect, useState } from "react";
import { WorldPlaceOutput } from "@/src/api/world-places/interfaces/worldPlaces.interfaces";
interface UseUpdatePlaceProps {
  placeToUpdate: WorldPlaceOutput | null;
  onConfirm: (place: string, description: string, country: string) => void;
  onClose: () => void;
  onCancel: () => void;
}

export const useUpdatePlace = ({
  placeToUpdate,
  onConfirm,
  onCancel,
  onClose,
}: UseUpdatePlaceProps) => {
  const [place, setPlace] = useState(placeToUpdate?.place || "");
  const [description, setDescription] = useState(
    placeToUpdate?.description || ""
  );
  const [country, setCountry] = useState(placeToUpdate?.country || "");

  const [error, setError] = useState("");

  //Efecto para cargar el nombre del producto en el modal de actualizar
  useEffect(() => {
    if (placeToUpdate) {
      setPlace(placeToUpdate.place);
      setDescription(placeToUpdate.description),
        setCountry(placeToUpdate.country);
    } else {
      setPlace("");
      setDescription("");
      setCountry("");
    }
  }, [placeToUpdate]);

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

export default useUpdatePlace;
