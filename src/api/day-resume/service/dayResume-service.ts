import api from "../../common/base.axios";

export const createDayResume = async (
  dayResumeData: DayResumeCreate
): Promise<DayResumeOutput> => {
  try {
    const response = await api.post<DayResumeOutput>(
      "/day-summary",
      dayResumeData
    );
    return response.data;
  } catch (err) {
    throw err;
  }
};

export const updateDayResume = async (
  dayResumeData: DayResumeCreate,
  id: number
): Promise<DayResumeOutput> => {
  try {
    const response = await api.patch<DayResumeOutput>(
      `/day-summary/${id}`,
      dayResumeData
    );
    return response.data;
  } catch (err) {
    throw err;
  }
};

export const getDayResumeById = async (
  id: number
): Promise<DayResumeOutput> => {
  try {
    const response = await api.get<DayResumeOutput>(`/day-summary/${id}`);
    return response.data;
  } catch (err) {
    throw err;
  }
};

export const getAllDayResume = async (): Promise<DayResumeOutput[]> => {
  try {
    const response = await api.get<DayResumeOutput[]>(`/day-summary`);
    return response.data;
  } catch (err) {
    throw err;
  }
};
