"use client";
import { Button } from "primereact/button";
import "./styles.css";
import { DeleteCatDialog } from "../modals/deleteCat/DeleteCatDialog";
import useCatCard from "./CatCard";
import { UpdateCatModalView } from "../modals/updateCat/UpdateCatModalView";
import { DetailsCatModalView } from "../modals/detailsCat/DetailsCatModalView";
import { CreateCuriosityModal } from "../modals/createCuriosity/CreateCuriosityModal";
import { LoadCuriositiesModalView } from "../modals/loadCuriosities/LoadCuriositiesModalView";

interface CatCardViewProps {
  cat: CatOutput;
  updateCatCard: (updatedCat: CatInput, catId: number) => Promise<void>;
  deleteCatCard: (catId: number) => Promise<void>;
  cats?: CatOutput[];
}

export const CatCardView = ({
  cat,
  updateCatCard,
  deleteCatCard,
}: CatCardViewProps) => {
  const {
    isDeleteModalOpen,
    isUpdateModalOpen,
    isDetailsModalOpen,
    isLoadCuriosityModalOpen,
    onCloseDeleteModal,
    onCloseUpdateModal,
    onOpenUpdateModal,
    onOpenDetailsModal,
    onCloseDetailsModal,
    onOpenCreateCuriosityModal,
    onCloseCreateCuriosityModal,
    confirmDelete,
    handleDeleteCat,
    handleUpdateCat,
    curiosities,
    loading,
  } = useCatCard({ updateCatCard, deleteCatCard, cat });

  return (
    <div className="m-10">
      <div className="card flex flex-col justify-between p-2">
        {/*Imagen del gato */}
        <img alt="cat" src={cat.photo || "/images/foto_tigre.png"} />
        {/*Contenedor de cat name */}
        <div className="flex justify-center pb-2 pt-2">
          <span className="text-gray-600 text-xl">{cat.name}</span>
        </div>

        {/*Contenedor de botones */}
        <div className="flex flex-row justify-between mb-2">
          <Button
            icon="pi pi-pencil"
            tooltip="Editar"
            tooltipOptions={{ position: "bottom" }}
            className="btn-opt"
            onClick={() => onOpenUpdateModal(cat)}
          />
          <Button
            icon="pi pi-trash"
            tooltip="Eliminar"
            tooltipOptions={{ position: "bottom" }}
            className="btn-opt"
            onClick={() => {
              confirmDelete(cat);
            }}
          />
          <Button
            icon="pi pi-eye"
            tooltip="Ver Detalles"
            tooltipOptions={{ position: "bottom" }}
            className="btn-opt"
            onClick={onOpenDetailsModal}
          />
          <Button
            icon="pi pi-plus-circle"
            tooltip="Añadir Curiosidades"
            tooltipOptions={{ position: "bottom" }}
            className="btn-opt"
            onClick={onOpenCreateCuriosityModal}
          />
        </div>
      </div>

      {isLoadCuriosityModalOpen && (
        <LoadCuriositiesModalView
          onClose={onCloseCreateCuriosityModal}
          onCancel={onCloseCreateCuriosityModal}
          cat={cat}
        />
      )}

      {isDetailsModalOpen && (
        <DetailsCatModalView
          cat={cat}
          onClose={onCloseDetailsModal}
          onCancel={onCloseDetailsModal}
          curiosities={curiosities}
          loading={loading}
        />
      )}

      {isUpdateModalOpen && (
        <UpdateCatModalView
          cat={cat}
          onConfirm={handleUpdateCat}
          onClose={onCloseUpdateModal}
          onCancel={onCloseUpdateModal}
        />
      )}

      {isDeleteModalOpen && (
        <DeleteCatDialog
          onConfirm={handleDeleteCat}
          onCancel={onCloseDeleteModal}
          onClose={onCloseDeleteModal}
        />
      )}
    </div>
  );
};
