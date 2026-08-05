"use client";
import { Button } from "primereact/button";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import "./styles.css";
import "primeicons/primeicons.css";
import { Toast } from "primereact/toast";
import usePlacesTable from "./PlacesTable";
import { useState } from "react";
import { CreatePlaceModal } from "../modals/createPlace/CreatePlaceModal";
import { DeletePlaceDialog } from "../modals/deletePlace/DeletePlaceModal";
import { UpdatePlaceModal } from "../modals/updatePlace/UpdatePlaceModal";
import { WorldPlaceOutput } from "@/src/api/world-places/interfaces/worldPlaces.interfaces";
import { useCountryFlags } from "@/src/hooks/useCountryFlags";

export const PlacesTableView = ({}) => {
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

    toast,
    loading,
    error,
  } = usePlacesTable();

  const { countryFlags, loading: flagsLoading } = useCountryFlags();

  // Estado para filas expandidas
  const [expandedRows, setExpandedRows] = useState(null);

  // Template para la fila expandida
  const rowExpansionTemplate = (data) => {
    return (
      <div className="p-4 bg-pink-50/50">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-pink-700 font-bold">Detalles del Lugar</h4>
            <p className="text-pink-600">
              <textarea className="w-250">{data.description}</textarea>
            </p>
          </div>
        </div>
      </div>
    );
  };

  // Template para la columna de acciones
  const actionBodyTemplate = (rowData: WorldPlaceOutput) => {
    return (
      <div className="flex gap-2">
        <Button
          icon="pi pi-pencil"
          className="p-button-rounded p-button-text p-button-sm p-button-table"
          onClick={() => onOpenUpdatePlaceModal(rowData)}
          tooltip="Editar"
          tooltipOptions={{ position: "top" }}
        />
        <Button
          icon="pi pi-trash"
          className="p-button-rounded p-button-text p-button-danger p-button-sm p-button-table"
          onClick={() => onOpenDeleteModal(rowData)}
          tooltip="Eliminar"
          tooltipOptions={{ position: "top" }}
        />
        <Button
          icon="pi pi-check"
          className="p-button-rounded p-button-text p-button-sm p-button-table"
          onClick={() => handleUpdateVisitedPlace(rowData)}
          tooltip="Visitado"
          tooltipOptions={{ position: "top" }}
        />
      </div>
    );
  };

  // Template personalizado para el nombre del lugar
  const placeBodyTemplate = (rowData: WorldPlaceOutput) => {
    return (
      <div className="flex items-center gap-2">
        <span className="font-bold">{rowData.place}</span>
      </div>
    );
  };

  // Template para el país
  const countryBodyTemplate = (rowData: WorldPlaceOutput) => {
    const countryName = rowData.country || "";
    // Buscar la bandera en el mapa (por nombre exacto o en minúsculas)
    const flagEmoji =
      countryFlags[countryName] ||
      countryFlags[countryName.toLowerCase()] ||
      "🏳️";

    return (
      <div className="flex items-center gap-2">
        <span className="text-xl" style={{ fontSize: "1.5rem" }}>
          {flagEmoji}
        </span>
        <span className="text-pink-600">
          {countryName || "Sin país asignado"}
        </span>
      </div>
    );
  };

  return (
    <div className="p-10 glassmorphism-panel">
      <Toast ref={toast} position="bottom-right" className="custom-toast" />

      <div className="p-8 flex flex-col items-end">
        <Button
          aria-label="Nuevo Lugar"
          label="Nuevo Lugar"
          icon="pi pi-plus"
          size="large"
          className="p-button-create"
          onClick={onOpenCreatePlaceModal}
        />
      </div>

      <div className="border border-pink-300 glassmorphism-table ">
        <DataTable
          value={places}
          expandedRows={expandedRows}
          onRowToggle={(e) => setExpandedRows(e.data)}
          rowExpansionTemplate={rowExpansionTemplate}
          className="p-datatable-sm m-2"
          paginator
          rows={5}
          rowsPerPageOptions={[5, 10, 25, 50]}
          emptyMessage="No se encontraron lugares"
          loading={loading}
          sortMode="multiple"
          removableSort
          stripedRows
          showGridlines
          rowClassName={(data: WorldPlaceOutput) => {
            // Clase base siempre presente
            let className =
              "hover:bg-pink-100 transition-colors duration-200 h-15";

            // Si el lugar ha sido visitado, añadir clase rosa
            if (data.visited) {
              className += " visited-row";
            }

            return className;
          }}
          header={
            <div className="flex justify-between items-center p-2 bg-pink-300/20 ">
              <span className="text-pink-700 font-bold text-lg">
                Lista de Lugares
              </span>
              <span className="text-pink-600 text-sm ">
                Total: {places.length} lugares
              </span>
            </div>
          }
        >
          <Column
            expander
            style={{ width: "3rem" }}
            className="text-pink-500"
          />

          <Column
            field="place"
            header="Lugar"
            sortable
            filter
            filterPlaceholder="Buscar lugar..."
            body={placeBodyTemplate}
            style={{ minWidth: "300px" }}
          />

          <Column
            field="country"
            header="País"
            sortable
            filter
            filterPlaceholder="Buscar país..."
            body={countryBodyTemplate}
            style={{ minWidth: "250px" }}
          />

          <Column
            header="Acciones"
            body={actionBodyTemplate}
            style={{ width: "200px" }}
            className="text-center"
          />
        </DataTable>
      </div>

      {/* Modal de Creación */}
      {isCreateModalOpen && (
        <CreatePlaceModal
          onConfirm={handleCreatePlace}
          onClose={onCloseCreateModal}
          onCancel={onCloseCreateModal}
        />
      )}

      {/* Modal de Actualización */}
      {isUpdateModalOpen && (
        <UpdatePlaceModal
          placeToUpdate={placeToUpdate}
          onConfirm={handleUpdatePlace}
          onClose={onCloseUpdateModal}
          onCancel={onCloseUpdateModal}
        />
      )}

      {/* Modal de Eliminación */}
      {isDeleteModalOpen && (
        <DeletePlaceDialog
          onConfirm={handleDeletePlace}
          onCancel={onCloseDeleteModal}
          onClose={onCloseDeleteModal}
        />
      )}
    </div>
  );
};
