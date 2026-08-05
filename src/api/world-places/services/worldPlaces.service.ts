import api from "@/src/api/common/base.axios";
import {
  WorldPlaceCreateInput,
  WorldPlaceInput,
  WorldPlaceOutput,
} from "../interfaces/worldPlaces.interfaces";

export const createPlace = async (
  placeData: WorldPlaceCreateInput
): Promise<WorldPlaceOutput> => {
  try {
    const response = await api.post<WorldPlaceOutput>(
      "/places-of-world",
      placeData
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updatePlace = async (
  placeData: WorldPlaceInput,
  id: number
): Promise<WorldPlaceOutput> => {
  try {
    const response = await api.patch<WorldPlaceOutput>(
      `/places-of-world/${id}`,
      placeData
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getPlaceById = async (
  id: string | number
): Promise<WorldPlaceOutput> => {
  try {
    const response = await api.get<WorldPlaceOutput>(`/places-of-world/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getAllPlaces = async (): Promise<WorldPlaceOutput[]> => {
  try {
    const response = await api.get<WorldPlaceOutput[]>("/places-of-world");
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deletePlace = async (id: string | number): Promise<void> => {
  try {
    await api.delete(`/places-of-world/${id}`);
  } catch (error) {
    throw error;
  }
};
