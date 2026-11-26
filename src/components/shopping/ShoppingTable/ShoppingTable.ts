import {
  createProduct,
  deleteProduct,
  getAllProducts,
  updateProduct,
} from "@/src/api/shopping/service/shopping.service";
import { useCallback, useEffect, useRef, useState } from "react";
import debounce from "lodash.debounce";
import {
  ProductShopping,
  ProductShoppingCreate,
  ProductShoppingOutput,
} from "@/src/api/shopping/interface/shopping-interfaces";
import { useToast } from "@/src/components/ui/ToastContext";

const useShoppingTable = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingCheckbox, setUpdatingCheckbox] = useState<number | null>(null);

  const [products, setProducts] = useState<ProductShopping[]>([]);
  const [productToDelete, setProductToDelete] =
    useState<ProductShoppingOutput | null>(null);

  const [productToUpdate, setProductToUpdate] =
    useState<ProductShoppingOutput | null>(null);

  // Estados de los modales
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const { showToast } = useToast();

  // Cargar todos los productos
  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = (await getAllProducts()).sort((a, b) =>
        a.product.localeCompare(b.product)
      );
      setProducts(response);
    } catch (err) {
      console.log("Error al cargar los productos", err);
      setError("Error al cargar los productos");
      showToast("Error al cargar los productos", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  // Efecto de carga de productos
  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Close Modals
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

  // Función para eliminar el producto
  const deleteProductShopping = async (productId: number) => {
    try {
      await deleteProduct(productId);
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      showToast("Producto eliminado correctamente", "success");
    } catch {
      showToast("No se pudo eliminar el producto", "error");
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

  // Funciones para crear productos
  const createProductModal = () => {
    setIsCreateModalOpen(true);
  };

  const createNewProduct = async (productName: string) => {
    try {
      const newProduct: ProductShoppingCreate = {
        product: productName,
      };
      const createdProduct = await createProduct(newProduct);
      setProducts((prev) => {
        const newProducts = [...prev, createdProduct];
        return newProducts.sort((a, b) => a.product.localeCompare(b.product));
      });
      showToast("Producto creado correctamente", "success");
      return createdProduct;
    } catch (err: any) {
      if (err.response?.status === 409) {
        showToast(
          err.response?.data?.message || "Ese producto ya existe en la lista",
          "error"
        );
      } else {
        console.error("Error al crear producto:", err);
        showToast("No se pudo crear el producto", "error");
      }
      return null;
    }
  };

  const handleConfirmCreate = (product: string) => {
    createNewProduct(product);
    onCloseCreateModal();
  };

  // Funciones para actualizar nombre de productos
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
      setProducts((prev) => {
        const newProducts = prev.map((p) =>
          p.id === productToUpdate.id ? updatedProduct : p
        );
        return newProducts.sort((a, b) => a.product.localeCompare(b.product));
      });
      showToast("Producto actualizado correctamente", "success");
      return updatedProduct;
    } catch (err) {
      console.error("Error al actualizar producto:", err);
      showToast("No se pudo actualizar el producto", "error");
      throw err;
    }
  };

  const handleConfirmUpdate = (newProductName: string) => {
    updateNameProduct(newProductName);
    onCloseUpdateModal();
  };

  // Funciones para actualizar el checkbox
  const updateProductGottenStatus = async (
    productId: number,
    productName: string,
    productGotten: boolean
  ) => {
    try {
      const updatedData: ProductShopping = {
        product: productName,
        productGotten: productGotten,
      };

      const updatedProduct = await updateProduct(updatedData, productId);

      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? updatedProduct : p))
      );
    } catch (err) {
      console.error("Error:", err);
      setProducts((prev) =>
        prev.map((p) =>
          p.id === productId ? { ...p, productGotten: !productGotten } : p
        )
      );
      showToast("No se pudo actualizar el estado del producto", "error");
    } finally {
      setUpdatingCheckbox(null);
    }
  };

  const debouncedUpdateStatus = useRef(
    debounce(
      (productId: number, productName: string, productGotten: boolean) => {
        updateProductGottenStatus(productId, productName, productGotten);
      },
      400
    )
  ).current;

  const handleCheckboxChange = (
    productId: number,
    productName: string,
    checked: boolean
  ) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, productGotten: checked } : p
      )
    );

    setUpdatingCheckbox(productId);
    debouncedUpdateStatus(productId, productName, checked);
  };

  // Effect de desmontado de debounce
  useEffect(() => {
    return () => {
      debouncedUpdateStatus.cancel();
    };
  }, []);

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
    handleCheckboxChange,
    updatingCheckbox,
    loading,
    error,
  };
};

export default useShoppingTable;
