"use client";

import { Modal } from "@/src/components/ui/Modal";
import { Input } from "@/src/components/ui/Input";
import { DateInput } from "@/src/components/ui/DateInput";
import useUpdateCat from "./UpdateCat";

interface UpdateCatProps {
  onConfirm: (cat: CatInput) => void;
  onClose: () => void;
  onCancel: () => void;
  cat: CatOutput;
}

export const UpdateCatModalView = ({
  onConfirm,
  onClose,
  onCancel,
  cat,
}: UpdateCatProps) => {
  const {
    name,
    setName,
    birth,
    setBirth,
    death,
    setDeath,
    photo,
    setPhoto,
    handleConfirmUpdate,
  } = useUpdateCat({ onConfirm, onClose, onCancel, cat });

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title="Editar Gato"
      onConfirm={handleConfirmUpdate}
      confirmLabel="Editar"
      cancelLabel="Cancelar"
      size="md"
    >
      <div className="space-y-4">
        <Input
          id="name"
          label="Nombre del Gato"
          placeholder="Ingrese el nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <DateInput
          id="birth"
          label="Nacimiento del Gato"
          selected={birth}
          onChange={(date) => setBirth(date ?? null)}
          placeholderText="Seleccione la fecha"
        />

        <DateInput
          id="death"
          label="Fallecimiento del Gato"
          selected={death}
          onChange={(date) => setDeath(date ?? null)}
          placeholderText="Seleccione la fecha"
        />

        <Input
          id="photo"
          label="Foto del Gato"
          placeholder="Ingrese la URL de la foto"
          value={photo}
          onChange={(e) => setPhoto(e.target.value)}
          required
        />
      </div>
    </Modal>
  );
};
