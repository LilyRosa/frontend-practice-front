import api from "@/src/api/common/base.axios";
import {
  ProductShopping,
  ProductShoppingCreate,
  ProductShoppingOutput,
} from "@/src/api/shopping/interface/shopping-interfaces";

export const createProduct = async (
  productData: ProductShoppingCreate
): Promise<ProductShoppingOutput> => {
  try {
    const response = await api.post<ProductShoppingOutput>(
      "/shopping",
      productData
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateProduct = async (
  productData: ProductShopping,
  id: number
): Promise<ProductShoppingOutput> => {
  try {
    const response = await api.patch<ProductShoppingOutput>(
      `/shopping/${id}`,
      productData
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getProductById = async (
  id: string | number
): Promise<ProductShoppingOutput> => {
  try {
    const response = await api.get<ProductShoppingOutput>(`/shopping/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getAllProducts = async (): Promise<ProductShoppingOutput[]> => {
  try {
    const response = await api.get<ProductShoppingOutput[]>("/shopping");
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteProduct = async (id: string | number): Promise<void> => {
  try {
    await api.delete(`/shopping/${id}`);
  } catch (error) {
    throw error;
  }
};
