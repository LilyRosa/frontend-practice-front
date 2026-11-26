"use client";
import "./styles.css";
import { DeleteCatDialog } from "../modals/deleteCat/DeleteCatDialog";
import useCatCard from "./CatCard";
import { UpdateCatModalView } from "../modals/updateCat/UpdateCatModalView";
import { DetailsCatModalView } from "../modals/detailsCat/DetailsCatModalView";
import { CreateCuriosityModal } from "../modals/createCuriosity/CreateCuriosityModal";
import { LoadCuriositiesModalView } from "../modals/loadCuriosities/LoadCuriositiesModalView";
import { Button } from "../../ui/Button";
import { Pencil, Trash2, Eye, PlusCircle } from "lucide-react";
import { Tooltip } from "../../ui/Tooltip";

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
      <div
        className="flex flex-col justify-between p-2 rounded-2xl w-48 h-70 bg-surface
                  shadow-[0_2px_8px_rgba(142,73,89,0.08),0_8px_24px_rgba(142,73,89,0.12)]
                  hover:shadow-[0_4px_12px_rgba(142,73,89,0.10),0_12px_32px_rgba(142,73,89,0.18)]
                  hover:-translate-y-1 transition-all duration-300"
      >
        {/*Imagen del gato */}
        <img
          alt="cat"
          src={cat.photo || "/images/foto_tigre.png"}
          className="rounded-t-xl object-cover"
        />
        {/*Contenedor de cat name */}
        <div className="flex justify-center pb-2 pt-2">
          <span className="text-on-surface text-xl">{cat.name}</span>
        </div>
        <div className="flex flex-row justify-between mb-2">
          <Tooltip content="Editar" position="bottom">
            <Button variant="icon" onClick={() => onOpenUpdateModal(cat)}>
              <Pencil size={18} />
            </Button>
          </Tooltip>
          <Tooltip content="Eliminar" position="bottom">
            <Button variant="icon" onClick={() => confirmDelete(cat)}>
              <Trash2 size={18} />
            </Button>
          </Tooltip>
          <Tooltip content="Ver Detalles" position="bottom">
            <Button variant="icon" onClick={onOpenDetailsModal}>
              <Eye size={18} />
            </Button>
          </Tooltip>
          <Tooltip content="Agregar Curiosidad" position="bottom">
            <Button variant="icon" onClick={onOpenCreateCuriosityModal}>
              <PlusCircle size={18} />
            </Button>
          </Tooltip>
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
