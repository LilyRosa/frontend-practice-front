import { useEffect, useState } from "react";

interface UpdateCuriosityProps {
  onConfirm: (curiosity: CatCuriosities) => void;
  curiosity: CatCuriosities | null;
}

const useUpdateCuriosity = ({ onConfirm, curiosity }: UpdateCuriosityProps) => {
  const [description, setDescription] = useState(curiosity?.description || "");
  const [error, setError] = useState("");

  useEffect(() => {
    if (curiosity) {
      setDescription(curiosity.description);
    } else {
      setDescription("");
    }
  }, [curiosity]);

  const handleConfirmUpdate = () => {
    if (!description.trim()) {
      setError("El nombre es un campo requerido");
      return;
    }

    if (curiosity) {
      const newCuriosity: CatCuriosities = {
        id: curiosity.id,
        description: description,
        cat: curiosity.cat,
      };

      onConfirm(newCuriosity);
      console.log("Primera barrera de transferencia ", newCuriosity);
    }
  };

  return {
    description,
    setDescription,
    handleConfirmUpdate,
  };
};

export default useUpdateCuriosity;
