"use client";

import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import "./styles.css";
import { Dialog } from "primereact/dialog";
import { WorldPlaceOutput } from "@/src/api/world-places/interfaces/worldPlaces.interfaces";
import useUpdatePlace from "./UpdatePlace";

interface UpdatePlaceProps {
  onConfirm: (place: string, description: string, country: string) => void;
  onClose: () => void;
  onCancel: () => void;
  placeToUpdate: WorldPlaceOutput;
  visible?: boolean;
}

export const UpdatePlaceModal = ({
  onConfirm,
  onClose,
  onCancel,
  placeToUpdate,
  visible = true,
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
    <Dialog visible={visible} onHide={onClose} header="Añadir Nuevo Gato">
      <div className=" flex items-center justify-center bg-pink-100 p-2 h-140">
        <div className="glassmorphism-panel w-100 h-130 p-5 border border-white/30 shadow-lg backdrop-blur-md space-y-6">
          <div className="flex flex-col">
            <label htmlFor="user" className="text-pink-600 font-semibold mb-2">
              Lugar
            </label>
            <InputText
              id="place"
              type="text"
              placeholder="Ingrese el lugar"
              className="glassmorphism-input"
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="country"
              className="text-pink-600 font-semibold mb-2"
            >
              País
            </label>
            <InputText
              id="country"
              type="text"
              placeholder="Ingrese el país"
              className="glassmorphism-input"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              required
            />
          </div>
          <div className="flex flex-col">
            <label
              htmlFor="password"
              className="text-pink-600 font-semibold mb-2"
            >
              Detalles del Lugar
            </label>
            <InputText
              id="description"
              type="text"
              placeholder="Ingrese los detalles del lugar"
              className="glassmorphism-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          <div className="flex flex-col justify-end gap-4 sm:flex-row  pt-20">
            <Button
              label="Editar"
              className="p-button-accept"
              onClick={handleConfirm}
            />
            <Button
              label="Cancelar"
              className="p-button-reject"
              onClick={handleCancel}
            />
          </div>
        </div>
      </div>
    </Dialog>
  );
};
