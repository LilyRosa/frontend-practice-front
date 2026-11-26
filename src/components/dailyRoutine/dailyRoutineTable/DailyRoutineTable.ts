import { useCallback, useEffect, useRef, useState } from "react";
import debounce from "lodash.debounce";

import {
  DailyRoutineCreate,
  DailyRoutineOutput,
  DailyRoutineUpdate,
} from "@/src/api/daily-routine/interface/daily-routine.interfaces";
import {
  createActivity,
  deleteActivity,
  getAllActivities,
  updateActivity,
} from "@/src/api/daily-routine/service/daily-routine.service";
import { useToast } from "@/src/components/ui/ToastContext";

const useDailyRoutineTable = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingCheckbox, setUpdatingCheckbox] = useState<number | null>(null);

  const [activities, setActivities] = useState<DailyRoutineOutput[]>([]);
  const [activityToDelete, setActivityToDelete] =
    useState<DailyRoutineOutput | null>(null);

  const [activityToUpdate, setActivityToUpdate] =
    useState<DailyRoutineOutput | null>(null);

  // Estados de los modales
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const { showToast } = useToast();

  // Cargar todas las actividades
  const loadActivities = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = (await getAllActivities()).sort((a, b) =>
        a.activity.localeCompare(b.activity)
      );
      setActivities(response);
    } catch (err) {
      console.log("Error al cargar las actividades", err);
      setError("Error al cargar las actividades");
      showToast("Error al cargar las actividades", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  // Efecto de carga de actividades
  useEffect(() => {
    loadActivities();
  }, [loadActivities]);

  // Close Modals
  const onCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setActivityToDelete(null);
  };

  const onCloseCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  const onCloseUpdateModal = () => {
    setIsUpdateModalOpen(false);
    setActivityToUpdate(null);
  };

  // Función para eliminar la actividad
  const deleteActivityDR = async (id: number) => {
    try {
      await deleteActivity(id);
      setActivities((prev) => prev.filter((a) => a.id !== id));
      showToast("Actividad eliminada correctamente", "success");
    } catch {
      showToast("No se pudo eliminar la actividad", "error");
    }
  };

  const confirmDelete = (activity: DailyRoutineOutput) => {
    setActivityToDelete(activity);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (activityToDelete) {
      deleteActivityDR(activityToDelete.id);
      onCloseDeleteModal();
    }
  };

  // Funciones para crear actividades
  const createActModal = () => {
    setIsCreateModalOpen(true);
  };

  const createNewActivity = async (activity: string) => {
    try {
      const newActivity: DailyRoutineCreate = {
        activity: activity,
      };
      const createdActivity = await createActivity(newActivity);
      setActivities((prev) => {
        const newActivities = [...prev, createdActivity];
        return newActivities.sort((a, b) =>
          a.activity.localeCompare(b.activity)
        );
      });
      showToast("Actividad creada correctamente", "success");
      return createdActivity;
    } catch (err: any) {
      if (err.response?.status === 409) {
        showToast(
          err.response?.data?.message || "Esa actividad ya existe en la lista",
          "error"
        );
      } else {
        console.error("Error al crear la actividad:", err);
        showToast("No se pudo crear la actividad", "error");
      }
      return null;
    }
  };

  const handleConfirmCreate = (activity: string) => {
    createNewActivity(activity);
    onCloseCreateModal();
  };

  // Funciones para actualizar nombre de las actividades
  const updateActModal = (activity: DailyRoutineOutput) => {
    setActivityToUpdate(activity);
    setIsUpdateModalOpen(true);
  };

  const updateNameActivity = async (newActivityName: string) => {
    if (!activityToUpdate) return;
    try {
      const updatedData: DailyRoutineUpdate = {
        activity: newActivityName,
        activityDone: activityToUpdate.activityDone,
      };
      const updatedActivity = await updateActivity(
        updatedData,
        activityToUpdate.id
      );
      setActivities((prev) => {
        const newActivities = prev.map((p) =>
          p.id === activityToUpdate.id ? updatedActivity : p
        );
        return newActivities.sort((a, b) =>
          a.activity.localeCompare(b.activity)
        );
      });
      showToast("Actividad actualizada correctamente", "success");
      return updatedActivity;
    } catch (err) {
      console.error("Error al actualizar actividad:", err);
      showToast("No se pudo actualizar la actividad", "error");
      throw err;
    }
  };

  const handleConfirmUpdate = (newActivityName: string) => {
    updateNameActivity(newActivityName);
    onCloseUpdateModal();
  };

  // Funciones para actualizar el checkbox
  const updateActivityDoneStatus = async (
    activityId: number,
    activityName: string,
    activityDone: boolean
  ) => {
    try {
      const updatedData: DailyRoutineUpdate = {
        activity: activityName,
        activityDone: activityDone,
      };

      const updatedActivity = await updateActivity(updatedData, activityId);

      setActivities((prev) =>
        prev.map((p) => (p.id === activityId ? updatedActivity : p))
      );
    } catch (err) {
      console.error("Error:", err);
      setActivities((prev) =>
        prev.map((p) =>
          p.id === activityId ? { ...p, activityDone: !activityDone } : p
        )
      );
      showToast("No se pudo actualizar el estado de la actividad", "error");
    } finally {
      setUpdatingCheckbox(null);
    }
  };

  const debouncedUpdateStatus = useRef(
    debounce(
      (activityId: number, activityName: string, activityDone: boolean) => {
        updateActivityDoneStatus(activityId, activityName, activityDone);
      },
      400
    )
  ).current;

  const handleCheckboxChange = (
    activityId: number,
    activityName: string,
    checked: boolean
  ) => {
    setActivities((prev) =>
      prev.map((p) =>
        p.id === activityId ? { ...p, activityDone: checked } : p
      )
    );

    setUpdatingCheckbox(activityId);
    debouncedUpdateStatus(activityId, activityName, checked);
  };

  // Effect de desmontado de debounce
  useEffect(() => {
    return () => {
      debouncedUpdateStatus.cancel();
    };
  }, []);

  return {
    activities,
    activityToUpdate,
    confirmDelete,
    handleConfirmDelete,
    handleConfirmCreate,
    handleConfirmUpdate,
    onCloseDeleteModal,
    onCloseCreateModal,
    onCloseUpdateModal,
    createActModal,
    updateActModal,
    isCreateModalOpen,
    isDeleteModalOpen,
    isUpdateModalOpen,
    handleCheckboxChange,
    updatingCheckbox,
    loading,
    error,
  };
};

export default useDailyRoutineTable;
