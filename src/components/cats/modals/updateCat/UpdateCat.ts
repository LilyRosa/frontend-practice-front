import { useEffect, useState } from "react";

interface UpdateCatProps {
  onConfirm: (cat: CatInput) => void;
  onClose: () => void;
  onCancel: () => void;
  cat: CatOutput;
}

const useUpdateCat = ({
  onConfirm,
  onClose,
  onCancel,
  cat,
}: UpdateCatProps) => {
  const createUTCDate = (date: Date | string | null): Date | null => {
    if (!date) return null;
    const d = new Date(date);
    if (isNaN(d.getTime())) return null;
    // Crear fecha en UTC con hora 00:00:00
    return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  };
  const [name, setName] = useState(cat.name || "");
  const [birth, setBirth] = useState<Date | null>(createUTCDate(cat.birth));
  const [death, setDeath] = useState<Date | null>(createUTCDate(cat.death));
  const [photo, setPhoto] = useState(cat.photo || "");

  const [error, setError] = useState("");

  useEffect(() => {
    if (cat) {
      setName(cat.name);
      setBirth(cat.birth);
      setDeath(cat.death);
      setPhoto(cat.photo);
    } else {
      setName("");
    }
  }, [cat]);

  //Funciones para update

  const handleConfirmUpdate = () => {
    if (!name.trim()) {
      setError("El nombre es un campo requerido");
      return;
    }
    console.log("Estoy en el ts de update cat");

    const newCat: CatInput = {
      name: name,
      birth: birth,
      death: death,
      photo: photo,
    };

    console.log("Nuevo gato ", newCat);
    onConfirm(newCat);
  };

  return {
    name,
    setName,
    birth,
    setBirth,
    death,
    setDeath,
    photo,
    setPhoto,
    handleConfirmUpdate,
  };
};

export default useUpdateCat;
