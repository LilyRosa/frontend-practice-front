import ProductShopping from "@/src/api/shopping/interface/shopping-interfaces";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  updateProduct,
} from "@/src/api/shopping/service/shopping.service";
import { useCallback, useEffect, useRef, useState } from "react";
import ProductShoppingOutput from "../../../api/shopping/interface/shopping-interfaces";
import { Toast } from "primereact/toast";
import ProductShoppingCreate from "../../../api/shopping/interface/shopping-interfaces";

const useShoppingTable = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [products, setProducts] = useState<ProductShopping[]>([]);
  const [productToDelete, setProductToDelete] =
    useState<ProductShoppingOutput | null>(null);

  const [productToUpdate, setProductToUpdate] =
    useState<ProductShoppingOutput | null>(null);

  //Estados de los modales
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const toast = useRef<Toast>(null);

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
  }, [loadProducts, products]);

  //Close Modals
  const onCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setProductToDelete(null);
  };

  const onCloseCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  const onCloseUpdateModal = () => {
    setIsUpdateModalOpen(false);
    setProductToUpdate(null);
  };

  //Función para eliminar el producto
  const deleteProductShopping = async (productId: number) => {
    await deleteProduct(productId);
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

  //Funciones para crear productos

  const createProductModal = () => {
    setIsCreateModalOpen(true);
  };

  const createNewProduct = async (productName: string) => {
    try {
      const newProduct: ProductShoppingCreate = {
        product: productName,
      };
      const createdProduct = await createProduct(newProduct);
      setProducts((prev) => [...prev, createdProduct]);

      if (toast.current) {
        toast.current.show({
          severity: "success",
          summary: "Creado",
          detail: "Producto creado correctamente",
          life: 3000,
        });
      }

      return createdProduct;
    } catch (err) {
      console.error("Error al crear producto:", err);
      if (toast.current) {
        toast.current.show({
          severity: "error",
          summary: "Error",
          detail: "No se pudo crear el producto",
          life: 3000,
        });
      }
      throw err;
    }
  };

  const handleConfirmCreate = (product: string) => {
    createNewProduct(product);
    onCloseCreateModal();
  };

  //Funciones para actualizar nombre de productos

  const updateProductModal = (product: ProductShoppingOutput) => {
    setProductToUpdate(product);
    setIsUpdateModalOpen(true);
  };

  const updateNameProduct = async (newProductName: string) => {
    if (!productToUpdate) return;
    try {
      const updatedData: ProductShopping = {
        product: newProductName,
        productGotten: productToUpdate.productGotten,
      };
      const updatedProduct = await updateProduct(
        updatedData,
        productToUpdate.id
      );
      setProducts((prev) =>
        prev.map((p) => (p.id === productToUpdate.id ? updatedProduct : p))
      );
      if (toast.current) {
        toast.current.show({
          severity: "success",
          summary: "Creado",
          detail: "Producto creado correctamente",
          life: 3000,
        });
      }

      return updatedProduct;
    } catch (err) {
      console.error("Error al crear producto:", err);
      if (toast.current) {
        toast.current.show({
          severity: "error",
          summary: "Error",
          detail: "No se pudo crear el producto",
          life: 3000,
        });
      }
      throw err;
    }
  };

  const handleConfirmUpdate = (newProductName: string) => {
    updateNameProduct(newProductName);
    onCloseUpdateModal();
  };

  return {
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
    toast,
    loading,
    error,
  };
};

export default useShoppingTable;
