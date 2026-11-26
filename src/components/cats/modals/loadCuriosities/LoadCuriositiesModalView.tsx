"use client";

import { Modal } from "@/src/components/ui/Modal";
import { Button } from "@/src/components/ui/Button";
import { DataTable } from "@/src/components/ui/DataTable";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { type ColumnDef } from "@tanstack/react-table";
import useLoadCuriosities from "./LoadCuriosities";
import { CreateCuriosityModal } from "../createCuriosity/CreateCuriosityModal";
import { UpdateCuriosityModal } from "../updateCuriosity/UpdateCuriosityModal";
import { DeleteCuriosityModal } from "../deleteCuriosity/DeleteCuriosityModal";

interface LoadCuriositiesProps {
  onClose: () => void;
  onCancel: () => void;
  cat: CatOutput;
}

export const LoadCuriositiesModalView = ({
  onClose,
  onCancel,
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
  } = useLoadCuriosities({ cat });

  const columns: ColumnDef<CatCuriosities>[] = [
    {
      accessorKey: "description",
      header: "Curiosidad",
      cell: ({ row }) => (
        <span className="text-body-medium text-on-surface">
          {row.original.description}
        </span>
      ),
    },
    {
      id: "actions",
      header: "Acciones",
      enableColumnFilter: false,
      cell: ({ row }) => {
        const curiosity = row.original;
        return (
          <div className="flex gap-2">
            <Button
              variant="icon"
              onClick={() => onOpenUpdateCuriosityModal(curiosity)}
            >
              <Pencil size={16} />
            </Button>
            <Button
              variant="icon"
              onClick={() => onOpenDeleteCuriosityModal(curiosity)}
            >
              <Trash2 size={16} />
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <Modal isOpen={true} onClose={onClose} title="Curiosidades" size="lg">
      <div className="space-y-4">
        {/* Botón nueva curiosidad */}
        <div className="flex justify-end">
          <Button
            variant="primary"
            icon={Plus}
            onClick={onOpenCreateCuriosityModal}
          >
            Nueva Curiosidad
          </Button>
        </div>

        {/* Tabla con TanStack */}
        <DataTable data={curiosities} columns={columns} />

        {/* Botón cerrar */}
        <div className="flex justify-end pt-2">
          <Button variant="secondary" onClick={onCancel}>
            Cerrar
          </Button>
        </div>
      </div>

      {/* Modales anidados */}
      {isCreateCuriosityModalOpen && (
        <CreateCuriosityModal
          onConfirm={handleCreateCuriosity}
          onClose={onCloseCreateCuriosityModal}
          onCancel={onCloseCreateCuriosityModal}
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
    </Modal>
  );
};
