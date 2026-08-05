import { getAllDayResume } from "@/src/api/day-resume/service/dayResume-service";
import { useCallback, useEffect, useState } from "react";

const useCalendarComponent = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [dayResumes, setDayResumes] = useState<DayResumeOutput[]>([]);
  //Estados de los modales
  const [isUpdateDayModalOpen, setIsUpdateModalOpen] = useState(false);

  //Estados para el mes y año actual
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  //Cargar todos los days resume
  const loadDayResume = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getAllDayResume();
      setDayResumes(response);
    } catch (err) {
      console.log("Error al cargar", err);
      setError("Error al cargar");
    } finally {
      setLoading(false);
    }
  }, []);

  //Efecto de carga de days
  useEffect(() => {
    loadDayResume();
  }, [loadDayResume]);

  // Función para obtener los resúmenes filtrados por mes y año
  const getFilteredDayResumes = useCallback(
    (month: number, year: number) => {
      return dayResumes.filter((resume) => {
        const date = new Date(resume.date);
        return date.getMonth() === month && date.getFullYear() === year;
      });
    },
    [dayResumes]
  );

  // Función auxiliar para normalizar fechas
  const isSameDay = (date1: Date, date2: Date) => {
    return (
      date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate()
    );
  };

  // Función para obtener el resumen de un día específico (mejorada)
  const getDayResumeByDate = useCallback(
    (year: number, month: number, day: number) => {
      const targetDate = new Date(year, month, day);
      return dayResumes.find((resume) => {
        const resumeDate = new Date(resume.date);
        return isSameDay(resumeDate, targetDate);
      });
    },
    [dayResumes]
  );

  // Función para obtener el estado de un día específico
  const getDayState = useCallback(
    (year: number, month: number, day: number) => {
      const dayResume = getDayResumeByDate(year, month, day);
      return dayResume?.state || null;
    },
    [getDayResumeByDate]
  );

  // Función para obtener el color según el estado
  const getStateColor = useCallback((state: string | null) => {
    if (!state) return null;

    const colors: Record<string, string> = {
      excited: "#FFD700",
      happy: "#FF1493",
      neutral: "#8b9b9b",
      disappointed: "#4CAF50",
      sad: "#2196F3",
      stressed: "#FF6600",
    };

    return colors[state] || null;
  }, []);

  // Función para recargar los datos después de actualizar/crear
  const refreshDayResumes = useCallback(async () => {
    await loadDayResume();
  }, [loadDayResume]);

  //Modal de actualizar
  const updateDayModal = () => {
    setIsUpdateModalOpen(true);
  };

  const onCloseUpdateModal = () => {
    setIsUpdateModalOpen(false);
  };

  return {
    loading,
    error,
    dayResumes,
    currentMonth,
    setCurrentMonth,
    currentYear,
    setCurrentYear,
    isUpdateDayModalOpen,
    updateDayModal,
    onCloseUpdateModal,
    getFilteredDayResumes,
    getDayResumeByDate,
    getDayState,
    getStateColor,
    refreshDayResumes,
  };
};

export default useCalendarComponent;
