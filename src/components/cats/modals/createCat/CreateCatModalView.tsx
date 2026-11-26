"use client";

import { Modal } from "@/src/components/ui/Modal";
import { Input } from "@/src/components/ui/Input";
import { DateInput } from "@/src/components/ui/DateInput";
import useCreateCat from "./CreateCat";

interface CreateCatProps {
  onConfirm: (name: string, birth: Date, death: Date, photo: string) => void;
  onClose: () => void;
  onCancel: () => void;
}

export const CreateCatModalView = ({
  onConfirm,
  onClose,
  onCancel,
}: CreateCatProps) => {
  const {
    name,
    setName,
    birth,
    setBirth,
    death,
    setDeath,
    photo,
    setPhoto,
    handleConfirm,
  } = useCreateCat({ onConfirm, onClose, onCancel });

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title="Añadir Nuevo Gato"
      onConfirm={handleConfirm}
      confirmLabel="Crear"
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
          onChange={setBirth}
          placeholderText="Seleccione la fecha"
        />

        <DateInput
          id="death"
          label="Fallecimiento del Gato"
          selected={death}
          onChange={setDeath}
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
