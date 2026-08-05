"use client";

import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import "./styles.css";
import { Dialog } from "primereact/dialog";
import useLoadCuriosities from "./LoadCuriosities";
import { CreateCuriosityModal } from "../createCuriosity/CreateCuriosityModal";
import { UpdateCuriosityModal } from "../updateCuriosity/UpdateCuriosityModal";
import { DeleteCuriosityModal } from "../deleteCuriosity/DeleteCuriosityModal";
import { Toast } from "primereact/toast";

interface LoadCuriositiesProps {
  onClose: () => void;
  onCancel: () => void;
  visible?: boolean;
  cat: CatOutput;
}

export const LoadCuriositiesModalView = ({
  onClose,
  onCancel,
  visible = true,
  cat,
}: LoadCuriositiesProps) => {
  const {
    isCreateCuriosityModalOpen,
    isUpdateCuriosityModalOpen,
    isDeleteCuriosityModalOpen,
    onOpenCreateCuriosityModal,
    onCloseCreateCuriosityModal,
    onOpenUpdateCuriosityModal,
    onCloseUpdateCuriosityModal,
    onOpenDeleteCuriosityModal,
    onCLoseDeleteCuriosityModal,
    curiosities,
    handleCreateCuriosity,
    handleDeleteCuriosity,
    handleUpdateCuriosity,
    curiosityToUpdate,
    toast,
  } = useLoadCuriosities({ cat });

  return (
    <Dialog visible={visible} onHide={onClose} header="Curiosidades">
      <Toast ref={toast} position="bottom-right" className="custom-toast" />

      <div className=" flex flex-col  bg-pink-100 p-2 h-160 w-200">
        <div className="flex flex-col items-end p-5">
          <Button
            className="p-button-create"
            aria-label="Nueva Curiosidad"
            label="Nueva Curiosidad"
            icon="pi pi-plus"
            size="large"
            onClick={onOpenCreateCuriosityModal}
          />
        </div>
        <div className="glassmorphism-panel w-190 h-140 p-5 border border-white/30 shadow-lg backdrop-blur-md space-y-6">
          <table className="divide-y divide-pink-300 min-w-full items-start">
            <thead className="bg-pink-300/50">
              <tr>
                <th className="text-xl text-pink-700 text-left px-6 py-2">
                  Curiosidades
                </th>
                <th className="text-xl text-pink-700 text-left px-6 py-2">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="text-lg text-pink-500 font-bold divide-y divide-pink-300">
              {curiosities.map((c) => (
                <tr key={c.id} className="hover:bg-pink-100">
                  <td className="px-6 py-3">
                    <div className="flex gap-3">
                      <span>{c.description}</span>
                    </div>
                  </td>
                  <td className="button-group flex gap-4 pt-2 pb-2">
                    <Button
                      icon="pi pi-pencil"
                      className="p-button-table"
                      onClick={() => onOpenUpdateCuriosityModal(c)}
                    />
                    <Button
                      icon="pi pi-trash"
                      className="p-button-table"
                      onClick={() => onOpenDeleteCuriosityModal(c)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col justify-end gap-4 sm:flex-row p-5 ">
          <Button
            label="Cerrar"
            className="p-button-reject"
            onClick={onCancel}
          />
        </div>
        {isCreateCuriosityModalOpen && (
          <CreateCuriosityModal
            onConfirm={handleCreateCuriosity}
            onCancel={onCloseCreateCuriosityModal}
            onClose={onCloseCreateCuriosityModal}
            cat={cat}
          />
        )}

        {isUpdateCuriosityModalOpen && (
          <UpdateCuriosityModal
            onConfirm={handleUpdateCuriosity}
            onClose={onCloseUpdateCuriosityModal}
            onCancel={onCloseUpdateCuriosityModal}
            curiosity={curiosityToUpdate}
          />
        )}

        {isDeleteCuriosityModalOpen && (
          <DeleteCuriosityModal
            onConfirm={handleDeleteCuriosity}
            onClose={onCLoseDeleteCuriosityModal}
            onCancel={onCLoseDeleteCuriosityModal}
          />
        )}
      </div>
    </Dialog>
  );
};
