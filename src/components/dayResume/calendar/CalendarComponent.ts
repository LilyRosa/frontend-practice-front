import { getAllDayResume } from "@/src/api/day-resume/service/dayResume-service";
import { useCallback, useEffect, useState } from "react";

const useCalendarComponent = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [dayResumes, setDayResumes] = useState<DayResumeOutput[]>([]);
  //Estados de los modales
  const [isUpdateDayModalOpen, setIsUpdateModalOpen] = useState(false);

  //Cargar todos los days resume
  const loadDayResume = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getAllDayResume();
      setDayResumes(response);
    } catch (err) {
      console.log("Error al cargar los productos", err);
      setError("Error al cargar los productos");
    } finally {
      setLoading(false);
    }
  }, []);

  //Efecto de carga de days
  useEffect(() => {
    loadDayResume();
  }, [loadDayResume]);

  //Funciones para actualizar los days
  /*const updateDayResume = async() =>{
    
  }*/

  //Modal de actualizar
  const updateDayModal = () => {
    setIsUpdateModalOpen(true);
  };

  const onCloseUpdateModal = () => {
    setIsUpdateModalOpen(false);
  };

  return {
    isUpdateDayModalOpen,
    updateDayModal,
    onCloseUpdateModal,
  };
};

export default useCalendarComponent;
