"use client";

import { Modal } from "@/src/components/ui/Modal";
import { Input } from "@/src/components/ui/Input";
import { Textarea } from "@/src/components/ui/TextArea";
import { WorldPlaceOutput } from "@/src/api/world-places/interfaces/worldPlaces.interfaces";
import useUpdatePlace from "./UpdatePlace";

interface UpdatePlaceProps {
  onConfirm: (place: string, description: string, country: string) => void;
  onClose: () => void;
  onCancel: () => void;
  placeToUpdate: WorldPlaceOutput;
}

export const UpdatePlaceModal = ({
  onConfirm,
  onClose,
  onCancel,
  placeToUpdate,
}: UpdatePlaceProps) => {
  const {
    handleConfirm,
    handleCancel,
    handleClose,
    place,
    setPlace,
    description,
    setDescription,
    country,
    setCountry,
  } = useUpdatePlace({ placeToUpdate, onConfirm, onCancel, onClose });

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title="Editar Lugar"
      onConfirm={handleConfirm}
      confirmLabel="Editar"
      cancelLabel="Cancelar"
      size="md"
    >
      <div className="space-y-4">
        <Input
          id="place"
          label="Lugar"
          placeholder="Ingrese el lugar"
          value={place}
          onChange={(e) => setPlace(e.target.value)}
          required
        />

        <Input
          id="country"
          label="País"
          placeholder="Ingrese el país"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          required
        />

        <Textarea
          id="description"
          label="Detalles del Lugar"
          placeholder="Ingrese los detalles del lugar"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          required
        />
      </div>
    </Modal>
  );
};
