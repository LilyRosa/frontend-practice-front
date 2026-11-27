"use client";

import { Button } from "@/src/components/ui/Button";
import { Plus } from "lucide-react";
import { CatCardView } from "../catCard/CatCardView";
import useCatPanel from "./CatPanel";
import { CreateCatModalView } from "../modals/createCat/CreateCatModalView";

export const CatPanelView = () => {
  const {
    cats,
    isCreateModalOpen,
    onOpenCreateModal,
    onCloseCreateModal,
    handleCreateCat,
    updateCatCard,
    deleteCatCard,
  } = useCatPanel();

  return (
    <div className="flex flex-col">
      <div className="flex flex-col items-end">
        <Button variant="primary" icon={Plus} onClick={onOpenCreateModal}>
          Nuevo Gato
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 m-4 md:m-10 mt-6 md:mt-10">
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
