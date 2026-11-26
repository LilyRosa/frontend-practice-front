"use client";

import { Button } from "@/src/components/ui/Button";
import { Checkbox } from "@/src/components/ui/Checkbox";
import { Tooltip } from "@/src/components/ui/Tooltip";
import { DataTable } from "@/src/components/ui/DataTable";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { type ColumnDef } from "@tanstack/react-table";
import useDailyRoutineTable from "./DailyRoutineTable";
import { CreateActivityModal } from "../modals/CreateActivity/CreateActivityModal";
import { UpdateActivityModal } from "../modals/UpdateActivity/UpdateActivityModal";
import { DeleteActivityModal } from "../modals/DeleteActivity/DeleteActivityModal";
import { DailyRoutineOutput } from "@/src/api/daily-routine/interface/daily-routine.interfaces";

export const DailyRoutineTableView = () => {
  const {
    activities,
    activityToUpdate,
    confirmDelete,
    handleConfirmDelete,
    handleConfirmCreate,
    handleConfirmUpdate,
    onCloseDeleteModal,
    onCloseCreateModal,
    onCloseUpdateModal,
    createActModal,
    updateActModal,
    isCreateModalOpen,
    isDeleteModalOpen,
    isUpdateModalOpen,
    handleCheckboxChange,
    updatingCheckbox,
    loading,
    error,
  } = useDailyRoutineTable();

  const columns: ColumnDef<DailyRoutineOutput>[] = [
    {
      accessorKey: "activity",
      header: "Actividades",
      cell: ({ row }) => {
        const a = row.original;
        return (
          <div className="flex items-center gap-3">
            <Checkbox
              id={`activity-${a.id}`}
              checked={a.activityDone || false}
              onChange={(e) =>
                handleCheckboxChange(a.id!, a.activity, e.target.checked)
              }
              disabled={updatingCheckbox === a.id}
            />
            <span
              className={`text-body-medium ${
                a.activityDone
                  ? "line-through text-on-surface/50"
                  : "text-on-surface"
              }`}
            >
              {a.activity}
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
        const a = row.original;
        return (
          <div className="flex gap-2">
            <Tooltip content="Editar" position="top">
              <Button
                variant="icon"
                onClick={() => updateActModal(a)}
                disabled={a.activityDone}
              >
                <Pencil size={16} />
              </Button>
            </Tooltip>
            <Tooltip content="Eliminar" position="top">
              <Button variant="icon" onClick={() => confirmDelete(a)}>
                <Trash2 size={16} />
              </Button>
            </Tooltip>
          </div>
        );
      },
    },
  ];

  return (
    <div className="p-10">
      <div className="flex flex-col items-end mb-6">
        <Button variant="primary" icon={Plus} onClick={createActModal}>
          Nueva Actividad
        </Button>
      </div>

      <DataTable data={activities} columns={columns} />

      {isCreateModalOpen && (
        <CreateActivityModal
          onConfirm={handleConfirmCreate}
          onClose={onCloseCreateModal}
          onCancel={onCloseCreateModal}
        />
      )}

      {isUpdateModalOpen && (
        <UpdateActivityModal
          activityToUpdate={activityToUpdate}
          onConfirm={handleConfirmUpdate}
          onClose={onCloseUpdateModal}
          onCancel={onCloseUpdateModal}
        />
      )}

      {isDeleteModalOpen && (
        <DeleteActivityModal
          onConfirm={handleConfirmDelete}
          onClose={onCloseDeleteModal}
        />
      )}
    </div>
  );
};
