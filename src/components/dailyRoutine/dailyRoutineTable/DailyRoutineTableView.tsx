"use client";
import { Button } from "primereact/button";
import "./styles.css";
import useShoppingTable from "./ShoppingTable";
import "primeicons/primeicons.css";
import { DeleteProductView } from "../modals/DeleteProduct/DeleteProductView";
import { CreateProductView } from "../modals/CreateProduct/CreateProductView";
import { UpdateProductView } from "../modals/UpdateProduct/UpdateProductView";
import { Toast } from "primereact/toast";
import useDailyRoutineTable from "./DailyRoutineTable";

export const DailyRoutineTableView = ({}) => {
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
    toast,
    loading,
    error,
  } = useDailyRoutineTable();

  return (
    <div className="p-10 glassmorphism-panel">
      <Toast ref={toast} position="bottom-right" className="custom-toast" />
      <div className="p-8 flex flex-col items-end">
        <Button
          aria-label="Nueva Actividad"
          label="Nueva Actividad"
          icon="pi pi-plus"
          size="large"
          className="p-button-create"
          onClick={createProductModal}
        />
      </div>
      <div className="border border-pink-300 glassmorphism-table">
        <table className="divide-y divide-pink-300 min-w-full items-start">
          <thead className="bg-pink-300/50">
            <tr>
              <th className="text-xl text-pink-700 text-left px-6 py-2">
                Actividades
              </th>
              <th className="text-xl text-pink-700 text-left px-6 py-2">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="text-lg text-pink-500 font-bold divide-y divide-pink-300">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-pink-100">
                <td className="px-6 py-3">
                  <div className="flex gap-3">
                    <input
                      type="checkbox"
                      className="p-check"
                      checked={p.productGotten || false}
                      onChange={(e) =>
                        handleCheckboxChange(p.id!, p.product, e.target.checked)
                      }
                      disabled={updatingCheckbox === p.id}
                    />
                    <span
                      className={p.productGotten ? "product-completed" : ""}
                    >
                      {p.product}
                    </span>
                  </div>
                </td>
                <td className="button-group flex gap-4 pt-2 pb-2">
                  <Button
                    icon="pi pi-pencil"
                    className="p-button-table"
                    onClick={() => {
                      updateProductModal(p);
                    }}
                    disabled={p.productGotten}
                  />
                  <Button
                    icon="pi pi-trash"
                    className="p-button-table"
                    onClick={() => {
                      confirmDelete(p);
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {
        isCreateModalOpen /* && (
        <CreateProductView
          onConfirm={handleConfirmCreate}
          onClose={onCloseCreateModal}
          onCancel={onCloseCreateModal}
        />
      )*/
      }

      {
        isUpdateModalOpen /*&& (
        <UpdateProductView
          productToUpdate={productToUpdate}
          onConfirm={handleConfirmUpdate}
          onClose={onCloseUpdateModal}
          onCancel={onCloseUpdateModal}
        />
      )*/
      }

      {
        isDeleteModalOpen /*&& (
        <DeleteProductView
          onConfirm={handleConfirmDelete}
          onCancel={onCloseDeleteModal}
          onClose={onCloseDeleteModal}
        />
      )*/
      }
    </div>
  );
};
