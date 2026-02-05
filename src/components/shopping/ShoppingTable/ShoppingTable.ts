import ProductShopping from "@/src/api/shopping/interface/shopping-interfaces";
import {
  deleteProduct,
  getAllProducts,
} from "@/src/api/shopping/service/shopping.service";
import { useCallback, useEffect, useRef, useState } from "react";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import ProductShoppingOutput from "../../../api/shopping/interface/shopping-interfaces";
import { Toast } from "primereact/toast";

const useShoppingTable = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [products, setProducts] = useState<ProductShopping[]>([]);
  const [productToDelete, setProductToDelete] =
    useState<ProductShoppingOutput | null>(null);

  //Estados de los modales
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const toast = useRef(null);

  //Cargar todos los productos
  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getAllProducts();
      setProducts(response);
    } catch (err) {
      console.log("Error al cargar los productos", err);
      setError("Error al cargar los productos");
    } finally {
      setLoading(false);
    }
  }, []);

  //Efecto de carga de productos
  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  //Close Modals
  const onCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setProductToDelete(null);
  };

  const onCloseUpdateModal = () => {
    setIsUpdateModalOpen(false);
    // setProductToUpdate(null);
  };

  //Función para eliminar el producto
  const deleteProductShopping = (productId: number) => {
    deleteProduct(productId);
    setProducts(products.filter((p) => p.id != productId));
    if (toast.current) {
      toast.current.show({
        severity: "success",
        summary: "Eliminado",
        detail: "Producto eliminado correctamente",
        life: 3000,
      });
    }
  };

  const confirmDelete = (product: ProductShoppingOutput) => {
    setProductToDelete(product);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (productToDelete) {
      deleteProductShopping(productToDelete.id);
      onCloseDeleteModal();
    }
  };

  return {
    products,
    confirmDelete,
    handleConfirmDelete,
    onCloseDeleteModal,
    isCreateModalOpen,
    isDeleteModalOpen,
    isUpdateModalOpen,
    toast,
    loading,
    error,
  };
};

export default useShoppingTable;
