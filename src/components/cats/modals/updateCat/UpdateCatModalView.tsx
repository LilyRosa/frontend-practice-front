"use client";

import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import "./styles.css";
import { Dialog } from "primereact/dialog";
import useUpdateCat from "./UpdateCat";
import DatePicker from "react-datepicker";

interface UpdateCatProps {
  onConfirm: (cat: CatInput) => void;
  onClose: () => void;
  onCancel: () => void;
  visible?: boolean;
  cat: CatOutput;
}

export const UpdateCatModalView = ({
  onConfirm,
  onClose,
  onCancel,
  visible = true,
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
    <Dialog visible={visible} onHide={onClose} header="Editar Gato">
      <div className=" flex items-center justify-center bg-pink-100 p-2 h-160">
        <div className="glassmorphism-panel w-100 h-140 p-5 border border-white/30 shadow-lg backdrop-blur-md space-y-6">
          <div className="flex flex-col">
            <label htmlFor="" className="text-pink-600 font-semibold mb-2">
              Nombre del Gato
            </label>
            <InputText
              type="text"
              className="glassmorphism-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="" className="text-pink-600 font-semibold mb-2">
              Nacimiento del Gato
            </label>
            <DatePicker
              selected={birth}
              onChange={(date) => {
                if (date) {
                  setBirth(date);
                } else {
                  setBirth(null);
                }
              }}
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
              onChange={(date) => {
                if (date) {
                  setDeath(date);
                } else {
                  setDeath(null);
                }
              }}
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
              className="glassmorphism-input"
              value={photo}
              onChange={(e) => setPhoto(e.target.value)}
            />
          </div>
          <div className="flex flex-col justify-end gap-4 sm:flex-row ">
            <Button
              label="Editar"
              className="p-button-accept"
              onClick={handleConfirmUpdate}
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
