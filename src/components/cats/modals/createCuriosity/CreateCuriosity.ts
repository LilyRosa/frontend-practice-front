import { useState } from "react";

interface UseCreateCuriosityProps {
  onConfirm: (description: string, catId: number) => void;
  cat: CatOutput;
}

const useCreateCuriosity = ({ onConfirm, cat }: UseCreateCuriosityProps) => {
  const [description, setDescription] = useState("");

  const handleConfirm = () => {
    console.log("Primer arco de transferencia ", description, cat.id);
    onConfirm(description, cat.id);
  };

  return {
    description,
    setDescription,
    handleConfirm,
  };
};

export default useCreateCuriosity;
