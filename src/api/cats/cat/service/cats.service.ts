import api from "@/src/api/common/base.axios";

export const createCat = async (catData: CatInput): Promise<CatOutput> => {
  try {
    const response = await api.post<CatOutput>("/cat", catData);
    return response.data;
  } catch (err) {
    throw err;
  }
};

export const updateCat = async (
  catData: CatInput,
  id: number
): Promise<CatOutput> => {
  try {
    const response = await api.patch<CatOutput>(`/cat/${id}`, catData);
    return response.data;
  } catch (err) {
    throw err;
  }
};

export const getCatById = async (id: number): Promise<CatOutput> => {
  try {
    const response = await api.get<CatOutput>(`/cat/${id}`);
    return response.data;
  } catch (err) {
    throw err;
  }
};

export const getAllCats = async (): Promise<CatOutput[]> => {
  try {
    const response = await api.get<CatOutput[]>(`/cat`);
    return response.data;
  } catch (err) {
    throw err;
  }
};

export const deleteCat = async (id: number): Promise<void> => {
  try {
    await api.delete(`/cat/${id}`);
  } catch (err) {
    throw err;
  }
};
