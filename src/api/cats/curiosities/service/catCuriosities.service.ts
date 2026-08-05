import api from "@/src/api/common/base.axios";

export const createCuriosity = async (
  curiosityData: CuriosityInput
): Promise<CuriosityOutput> => {
  try {
    const response = await api.post<CuriosityOutput>(
      "/curiosity",
      curiosityData
    );
    return response.data;
  } catch (err) {
    throw err;
  }
};

export const updateCuriosity = async (
  curiosityData: CuriosityInput,
  id: number
): Promise<CuriosityOutput> => {
  try {
    const response = await api.patch<CuriosityOutput>(
      `/curiosity/${id}`,
      curiosityData
    );
    return response.data;
  } catch (err) {
    throw err;
  }
};

export const getCuriosityById = async (
  id: number
): Promise<CuriosityOutput> => {
  try {
    const response = await api.get<CuriosityOutput>(`/curiosity/${id}`);
    return response.data;
  } catch (err) {
    throw err;
  }
};

export const getAllCuriositiesByCat = async (
  catId: number
): Promise<CatCuriosities[]> => {
  try {
    const response = await api.get<CatCuriosities[]>(
      `/curiosity/by-cat/${catId}`
    );
    return response.data;
  } catch (err) {
    throw err;
  }
};

export const deleteCuriosity = async (id: number): Promise<void> => {
  try {
    await api.delete(`/curiosity/${id}`);
  } catch (err) {
    throw err;
  }
};
