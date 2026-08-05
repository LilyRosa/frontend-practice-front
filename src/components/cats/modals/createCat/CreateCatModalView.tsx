"use client";

import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import "./styles.css";
import { Dialog } from "primereact/dialog";
import useCreateCat from "./CreateCat";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface CreateCatProps {
  onConfirm: (name: string, birth: Date, death: Date, photo: string) => void;
  onClose: () => void;
  onCancel: () => void;
  visible?: boolean;
}

export const CreateCatModalView = ({
  onConfirm,
  onClose,
  onCancel,
  visible = true,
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
    <Dialog visible={visible} onHide={onClose} header="Añadir Nuevo Gato">
      <div className=" flex items-center justify-center bg-pink-100 p-2 h-160">
        <div className="glassmorphism-panel w-100 h-140 p-5 border border-white/30 shadow-lg backdrop-blur-md space-y-6">
          <div className="flex flex-col">
            <label htmlFor="user" className="text-pink-600 font-semibold mb-2">
              Nombre del Gato
            </label>
            <InputText
              id="name"
              type="text"
              placeholder="Ingrese el nombre"
              className="glassmorphism-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="flex flex-col">
            <label
              htmlFor="password"
              className="text-pink-600 font-semibold mb-2"
            >
              Nacimiento del Gato
            </label>
            <DatePicker
              selected={birth}
              onChange={(date) => setBirth(date)}
              dateFormat="dd/MM/yyyy"
              placeholderText="Seleccione la fecha"
              className="glassmorphism-input w-full"
              showYearDropdown
              showMonthDropdown
              dropdownMode="select"
            />
          </div>
          <div className="flex flex-col">
            <label
              htmlFor="password"
              className="text-pink-600 font-semibold mb-2"
            >
              Fallecimiento del Gato
            </label>
            <DatePicker
              selected={death}
              onChange={(date) => setDeath(date)}
              dateFormat="dd/MM/yyyy"
              placeholderText="Seleccione la fecha"
              className="glassmorphism-input w-full"
              showYearDropdown
              showMonthDropdown
              dropdownMode="select"
            />
          </div>
          <div className="flex flex-col">
            <label
              htmlFor="password"
              className="text-pink-600 font-semibold mb-2"
            >
              Foto del Gato
            </label>
            <InputText
              id="photo"
              type="text"
              placeholder="Ingrese la foto"
              className="glassmorphism-input"
              value={photo}
              onChange={(e) => setPhoto(e.target.value)}
              required
            />
          </div>
          <div className="flex flex-col justify-end gap-4 sm:flex-row ">
            <Button
              label="Crear"
              className="p-button-accept"
              onClick={handleConfirm}
            />
            <Button
              label="Cancelar"
              className="p-button-reject"
              onClick={onCancel}
            />
          </div>
        </div>
      </div>
    </Dialog>
  );
};
