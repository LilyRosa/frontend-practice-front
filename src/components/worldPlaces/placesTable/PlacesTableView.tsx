"use client";

import { Button } from "@/src/components/ui/Button";
import { Tooltip } from "@/src/components/ui/Tooltip";
import { DataTable } from "@/src/components/ui/DataTable";
import { Plus, Pencil, Trash2, Check } from "lucide-react";
import { type ColumnDef } from "@tanstack/react-table";
import usePlacesTable from "./PlacesTable";
import { CreatePlaceModal } from "../modals/createPlace/CreatePlaceModal";
import { DeletePlaceDialog } from "../modals/deletePlace/DeletePlaceModal";
import { UpdatePlaceModal } from "../modals/updatePlace/UpdatePlaceModal";
import { WorldPlaceOutput } from "@/src/api/world-places/interfaces/worldPlaces.interfaces";
import { getCountryFlag } from "@/src/utils/countryFlags";

export const PlacesTableView = () => {
  const {
    places,
    placeToUpdate,
    onCloseDeleteModal,
    onOpenDeleteModal,
    onCloseCreateModal,
    onOpenCreatePlaceModal,
    onCloseUpdateModal,
    onOpenUpdatePlaceModal,
    handleCreatePlace,
    handleDeletePlace,
    handleUpdatePlace,
    handleUpdateVisitedPlace,
    isCreateModalOpen,
    isDeleteModalOpen,
    isUpdateModalOpen,
    loading,
    error,
  } = usePlacesTable();

  // Columnas para TanStack
  const columns: ColumnDef<WorldPlaceOutput>[] = [
    {
      accessorKey: "place",
      header: "Lugar",
      cell: ({ row }) => (
        <span className="font-bold text-on-surface">{row.original.place}</span>
      ),
    },
    {
      accessorKey: "country",
      header: "País",
      cell: ({ row }) => {
        const countryName = row.original.country || "";
        const flagEmoji = getCountryFlag(countryName);
        return (
          <div className="flex items-center gap-2">
            <span className="text-xl">{flagEmoji}</span>
            <span className="text-on-surface">
              {countryName || "Sin país asignado"}
            </span>
          </div>
        );
      },
    },
    {
      id: "actions",
      header: "Acciones",
      enableColumnFilter: false,
      cell: ({ row }) => {
        const place = row.original;
        return (
          <div className="flex gap-2">
            <Tooltip content="Editar" position="top">
              <Button
                variant="icon"
                onClick={() => onOpenUpdatePlaceModal(place)}
              >
                <Pencil size={16} />
              </Button>
            </Tooltip>
            <Tooltip content="Eliminar" position="top">
              <Button variant="icon" onClick={() => onOpenDeleteModal(place)}>
                <Trash2 size={16} />
              </Button>
            </Tooltip>
            <Tooltip
              content={place.visited ? "Ya visitado" : "Marcar como visitado"}
              position="top"
            >
              <Button
                variant="icon"
                onClick={() => handleUpdateVisitedPlace(place)}
              >
                <Check size={16} />
              </Button>
            </Tooltip>
          </div>
        );
      },
    },
  ];

  return (
    <div className="p-10">
      {/* Botón nuevo lugar */}
      <div className="flex flex-col items-end mb-6">
        <Button variant="primary" icon={Plus} onClick={onOpenCreatePlaceModal}>
          Nuevo Lugar
        </Button>
      </div>

      {/* Tabla con expansión y filtros por columna */}
      <DataTable
        data={places}
        columns={columns}
        renderExpandedRow={(row) => (
          <div className="p-4 bg-surface/50">
            <h4 className="text-title-medium text-primary mb-2">
              Detalles del Lugar
            </h4>
            <p className="text-body-medium text-on-surface/80">
              {row.original.description || "Sin descripción"}
            </p>
          </div>
        )}
        getRowCanExpand={(row) => !!row.original.description}
        rowClassName={(row) =>
          row.original.visited ? "bg-primary/20" : "hover:bg-primary/5"
        }
      />

      {/* Modales */}
      {isCreateModalOpen && (
        <CreatePlaceModal
          onConfirm={handleCreatePlace}
          onClose={onCloseCreateModal}
          onCancel={onCloseCreateModal}
        />
      )}

      {isUpdateModalOpen && (
        <UpdatePlaceModal
          placeToUpdate={placeToUpdate}
          onConfirm={handleUpdatePlace}
          onClose={onCloseUpdateModal}
          onCancel={onCloseUpdateModal}
        />
      )}

      {isDeleteModalOpen && (
        <DeletePlaceDialog
          onConfirm={handleDeletePlace}
          onClose={onCloseDeleteModal}
          onCancel={onCloseDeleteModal}
        />
      )}
    </div>
  );
};
