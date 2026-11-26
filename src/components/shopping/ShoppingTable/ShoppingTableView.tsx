"use client";

import { Button } from "@/src/components/ui/Button";
import { Checkbox } from "@/src/components/ui/Checkbox";
import { Tooltip } from "@/src/components/ui/Tooltip";
import { DataTable } from "@/src/components/ui/DataTable";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { type ColumnDef } from "@tanstack/react-table";
import useShoppingTable from "./ShoppingTable";
import { CreateProductView } from "../modals/CreateProduct/CreateProductView";
import { UpdateProductView } from "../modals/UpdateProduct/UpdateProductView";
import { DeleteProductView } from "../modals/DeleteProduct/DeleteProductView";
import { ProductShoppingOutput } from "@/src/api/shopping/interface/shopping-interfaces";

export const ShoppingTableView = () => {
  const {
    products,
    productToUpdate,
    confirmDelete,
    handleConfirmDelete,
    handleConfirmCreate,
    handleConfirmUpdate,
    onCloseDeleteModal,
    onCloseCreateModal,
    onCloseUpdateModal,
    createProductModal,
    updateProductModal,
    isCreateModalOpen,
    isDeleteModalOpen,
    isUpdateModalOpen,
    handleCheckboxChange,
    updatingCheckbox,
    loading,
    error,
  } = useShoppingTable();

  const columns: ColumnDef<ProductShoppingOutput>[] = [
    {
      accessorKey: "product",
      header: "Producto",
      cell: ({ row }) => {
        const p = row.original;
        return (
          <div className="flex items-center gap-3">
            <Checkbox
              id={`product-${p.id}`}
              checked={p.productGotten || false}
              onChange={(e) =>
                handleCheckboxChange(p.id!, p.product, e.target.checked)
              }
              disabled={updatingCheckbox === p.id}
            />
            <span
              className={`text-body-medium ${
                p.productGotten
                  ? "line-through text-on-surface/50"
                  : "text-on-surface"
              }`}
            >
              {p.product}
            </span>
          </div>
        );
      },
    },
    {
      id: "actions",
      header: "Acciones",
      cell: ({ row }) => {
        const p = row.original;
        return (
          <div className="flex gap-2">
            <Tooltip content="Editar" position="top">
              <Button
                variant="icon"
                onClick={() => updateProductModal(p)}
                disabled={p.productGotten}
              >
                <Pencil size={16} />
              </Button>
            </Tooltip>
            <Tooltip content="Eliminar" position="top">
              <Button variant="icon" onClick={() => confirmDelete(p)}>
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
        <Button variant="primary" icon={Plus} onClick={createProductModal}>
          Nuevo Producto
        </Button>
      </div>

      <DataTable data={products} columns={columns} />

      {isCreateModalOpen && (
        <CreateProductView
          onConfirm={handleConfirmCreate}
          onClose={onCloseCreateModal}
          onCancel={onCloseCreateModal}
        />
      )}

      {isUpdateModalOpen && (
        <UpdateProductView
          productToUpdate={productToUpdate}
          onConfirm={handleConfirmUpdate}
          onClose={onCloseUpdateModal}
          onCancel={onCloseUpdateModal}
        />
      )}

      {isDeleteModalOpen && (
        <DeleteProductView
          onConfirm={handleConfirmDelete}
          onClose={onCloseDeleteModal}
        />
      )}
    </div>
  );
};
