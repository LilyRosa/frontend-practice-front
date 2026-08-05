import {
  createDayResume,
  getAllDayResume,
  updateDayResume,
} from "@/src/api/day-resume/service/dayResume-service";
import { useEffect, useState } from "react";

interface UseUpdateDayProps {
  onConfirm: (dayColor: string, dayDescription: string) => void;
  onClose: () => void;
  onCancel: () => void;
  onUpdate: () => void;
  selectedDate: Date;
}

const useUpdateDay = ({
  onConfirm,
  onClose,
  onCancel,
  selectedDate,
  onUpdate,
}: UseUpdateDayProps) => {
  //States
  const [description, setDescription] = useState("");
  const [selectedState, setSelectedState] = useState("");

  // Función para normalizar fechas (comparar solo año, mes, día)
  const isSameDay = (date1: Date, date2: Date) => {
    return (
      date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate()
    );
  };

  //Update
  async function updateOrCreateDayResume(dayResume: DayResumeCreate) {
    try {
      const allResumes = await getAllDayResume();

      const currentDay = allResumes.find((d) => {
        const resumeDay = new Date(d.date);
        return isSameDay(resumeDay, dayResume.date);
      });

      console.log(currentDay);

      if (currentDay) {
        console.log("Se actualiza");
        //actualizar
        const idCurrentDay = currentDay?.id;
        if (idCurrentDay !== null) {
          await updateDayResume(dayResume, idCurrentDay);
        }
      } else {
        console.log("Se crea");
        //crear
        await createDayResume(dayResume);
      }
      if (onUpdate) {
        onUpdate();
      }
    } catch (error) {
      console.log("Error al actualizar el estado del día ", error);
    }
  }

  //Handlers
  const handleCancel = () => {
    onCancel();
  };

  const handleClose = () => {
    onClose();
  };

  const handleConfirm = (dayColor: string, dayDescription: string) => {
    onConfirm(dayColor, dayDescription);
  };

  const handleSave = async () => {
    // Validar que se haya seleccionado un estado
    if (!selectedState) {
      console.log("Por favor selecciona un estado");
      return;
    }

    const dayResume: DayResumeCreate = {
      state: selectedState,
      description: description,
      date: selectedDate,
    };

    await updateOrCreateDayResume(dayResume);
  };

  return {
    description,
    setDescription,
    selectedState,
    setSelectedState,
    handleCancel,
    handleClose,
    handleConfirm,
    handleSave,
    updateOrCreateDayResume,
  };
};

export default useUpdateDay;
