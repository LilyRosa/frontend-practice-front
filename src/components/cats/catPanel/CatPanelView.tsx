"use client";
import { Button } from "primereact/button";
import "./styles.css";
import { CatCardView } from "../catCard/CatCardView";
import useCatPanel from "./CatPanel";
import { CreateCatModalView } from "../modals/createCat/CreateCatModalView";
import { Toast } from "primereact/toast";

export const CatPanelView = ({}) => {
  const {
    cats,
    isCreateModalOpen,
    onOpenCreateModal,
    onCloseCreateModal,
    handleCreateCat,
    updateCatCard,
    deleteCatCard,
    toast,
  } = useCatPanel();

  return (
    <div className=" flex flex-col">
      <Toast ref={toast} position="bottom-right" className="custom-toast" />
      <div className="flex flex-col items-end">
        <Button
          className="p-button-create"
          aria-label="Nuevo Gato"
          label="Nuevo Gato"
          icon="pi pi-plus"
          size="large"
          onClick={onOpenCreateModal}
        />
      </div>
      <div className="grid grid-cols-4 gap-4 m-10 mt-10">
        {cats.map((c: CatOutput) => (
          <CatCardView
            key={c.id}
            cat={c}
            updateCatCard={updateCatCard}
            deleteCatCard={deleteCatCard}
          />
        ))}
      </div>

      {isCreateModalOpen && (
        <CreateCatModalView
          onConfirm={handleCreateCat}
          onClose={onCloseCreateModal}
          onCancel={onCloseCreateModal}
        />
      )}
    </div>
  );
};
