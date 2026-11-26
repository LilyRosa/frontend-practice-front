import api from "@/src/api/common/base.axios";
import {
  ProductShopping,
  ProductShoppingCreate,
  ProductShoppingOutput,
} from "@/src/api/shopping/interface/shopping-interfaces";
import {
  DailyRoutineCreate,
  DailyRoutineOutput,
  DailyRoutineUpdate,
} from "../interface/daily-routine.interfaces";

export const createActivity = async (
  drData: DailyRoutineCreate
): Promise<DailyRoutineOutput> => {
  try {
    const response = await api.post<DailyRoutineOutput>(
      "/daily-routine",
      drData
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateActivity = async (
  drData: DailyRoutineUpdate,
  id: number
): Promise<DailyRoutineOutput> => {
  try {
    const response = await api.patch<DailyRoutineOutput>(
      `/daily-routine/${id}`,
      drData
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getActivityById = async (
  id: string | number
): Promise<DailyRoutineOutput> => {
  try {
    const response = await api.get<DailyRoutineOutput>(`/daily-routine/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getAllActivities = async (): Promise<DailyRoutineOutput[]> => {
  try {
    const response = await api.get<DailyRoutineOutput[]>("/daily-routine");
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteActivity = async (id: string | number): Promise<void> => {
  try {
    await api.delete(`/daily-routine/${id}`);
  } catch (error) {
    throw error;
  }
};
