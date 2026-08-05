import {
  createCuriosity,
  deleteCuriosity,
  getAllCuriositiesByCat,
} from "@/src/api/cats/curiosities/service/catCuriosities.service";
import { useCallback, useEffect, useRef, useState } from "react";
import { updateCuriosity } from "../../../../api/cats/curiosities/service/catCuriosities.service";
import { Toast } from "primereact/toast";

interface UseLoadCuriositiesProps {
  cat: CatOutput;
}

const useLoadCuriosities = ({ cat }: UseLoadCuriositiesProps) => {
  const [isCreateCuriosityModalOpen, setIsCreateCuriosityModalOpen] =
    useState(false);
  const [isUpdateCuriosityModalOpen, setIsUpdateCuriosityModalOpen] =
    useState(false);
  const [isDeleteCuriosityModalOpen, setIsDeleteCuriosityModalOpen] =
    useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [curiosities, setCuriosities] = useState<CatCuriosities[]>([]);

  const [curiosityToDelete, setCuriosityToDelete] =
    useState<CatCuriosities | null>();
  const [curiosityToUpdate, setCuriosityToUpdate] =
    useState<CatCuriosities | null>(null);

  const toast = useRef<Toast>(null);

  //Cargar curiosidades
  const loadCuriosities = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getAllCuriositiesByCat(cat.id);
      setCuriosities(response);
    } catch (err) {
      console.log("Error al cargar curiosidades", err);
      setError("Error al cargar curiosidades");
    } finally {
      setLoading(false);
    }
  }, []);

  //Efecto para cargar curiosidades
  useEffect(() => {
    loadCuriosities();
  }, [loadCuriosities]);

  //Funciones para modal create

  const onOpenCreateCuriosityModal = () => {
    setIsCreateCuriosityModalOpen(true);
  };

  const onCloseCreateCuriosityModal = () => {
    setIsCreateCuriosityModalOpen(false);
  };

  //Funciones para modal update

  const onOpenUpdateCuriosityModal = (curiosity: CatCuriosities) => {
    setCuriosityToUpdate(curiosity);
    setIsUpdateCuriosityModalOpen(true);
  };

  const onCloseUpdateCuriosityModal = () => {
    setCuriosityToUpdate(null);
    setIsUpdateCuriosityModalOpen(false);
  };

  //Funciones para modal delete

  const onOpenDeleteCuriosityModal = (curiosity: CatCuriosities) => {
    setCuriosityToDelete(curiosity);
    setIsDeleteCuriosityModalOpen(true);
  };

  const onCLoseDeleteCuriosityModal = () => {
    setIsDeleteCuriosityModalOpen(false);
    setCuriosityToDelete(null);
  };

  //Funciones para create curiosity

  const createNewCuriosity = async (curiosity: CuriosityInput) => {
    try {
      const createdCuriosity = await createCuriosity(curiosity);
      setCuriosities((prev) => {
        const newCuriosity = [...prev, createdCuriosity];
        return newCuriosity;
      });
      if (toast.current) {
        toast.current.show({
          severity: "success",
          summary: "Creado",
          detail: "Curiosidad creada correctamente",
          life: 3000,
        });
      }
    } catch {
      console.log("Error al crear la curiosidad");
    }
  };

  const handleCreateCuriosity = (description: string, catId: number) => {
    const newCuriosity: CuriosityInput = {
      description: description,
      catId: catId,
    };
    console.log("Segundo arco de transferencia ", newCuriosity);
    createNewCuriosity(newCuriosity);
    onCloseCreateCuriosityModal();
  };

  //Funciones para update curiosity

  const updateCuriosityCat = async (curiosity: CatCuriosities) => {
    if (!curiosityToUpdate) return;
    try {
      const id = curiosity.id;
      const description = curiosity.description;
      const catId = curiosity.cat.id;

      const updatedCuriosity: CuriosityInput = {
        description: description,
        catId: catId,
      };

      console.log("Nueva curiosidad ", updatedCuriosity);

      const upCuriosity = await updateCuriosity(updatedCuriosity, id);

      setCuriosities((prev) => {
        const newCuriosity = prev.map((c) =>
          c.id === curiosityToUpdate.id ? updatedCuriosity : c
        );
        console.log("Nuevas curiosidades ", newCuriosity);

        return newCuriosity;
      });
      if (toast.current) {
        toast.current.show({
          severity: "success",
          summary: "Actualizado",
          detail: "Curiosidad actualizada correctamente",
          life: 3000,
        });
      }

      console.log(upCuriosity);
    } catch {
      console.log("Error al actualizar la curiosidad");
    }
  };

  const handleUpdateCuriosity = (curiosity: CatCuriosities) => {
    if (curiosityToUpdate) {
      updateCuriosityCat(curiosity);
      console.log("Actualizando curiosidad");
    }
    onCloseUpdateCuriosityModal();
  };

  //Funciones para delete curiosity

  const deleteCuriosityCat = async (id: number) => {
    await deleteCuriosity(id);
    setCuriosities((prev) => prev.filter((c) => c.id !== id));
    if (toast.current) {
      toast.current.show({
        severity: "success",
        summary: "Eliminado",
        detail: "Curiosidad eliminada correctamente",
        life: 3000,
      });
    }
  };

  const handleDeleteCuriosity = () => {
    if (curiosityToDelete) {
      deleteCuriosityCat(curiosityToDelete.id);
    }
    onCLoseDeleteCuriosityModal();
  };

  return {
    isCreateCuriosityModalOpen,
    isUpdateCuriosityModalOpen,
    isDeleteCuriosityModalOpen,
    onOpenCreateCuriosityModal,
    onCloseCreateCuriosityModal,
    onOpenUpdateCuriosityModal,
    onCloseUpdateCuriosityModal,
    onOpenDeleteCuriosityModal,
    onCLoseDeleteCuriosityModal,
    curiosities,
    handleCreateCuriosity,
    handleDeleteCuriosity,
    handleUpdateCuriosity,
    curiosityToUpdate,
    toast,
  };
};

export default useLoadCuriosities;
