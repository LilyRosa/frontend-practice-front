import {
  createCat,
  deleteCat,
  getAllCats,
  updateCat,
} from "@/src/api/cats/cat/service/cats.service";
import { Toast } from "primereact/toast";
import { useEffect, useRef, useState } from "react";

const useCatPanel = () => {
  const [cats, setCats] = useState<CatOutput[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const toast = useRef<Toast>(null);

  //Estados de modales
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  useEffect(() => {
    const fetchCats = async () => {
      try {
        setLoading(true);
        const catsData = await getAllCats();
        setCats(catsData);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching cats:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCats();
  }, []);

  //Funciones para modal de crear un gato

  const onOpenCreateModal = () => {
    setIsCreateModalOpen(true);
  };

  const onCloseCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  //Funciones para crear un gato

  const createCatCard = async (cat: CatInput) => {
    try {
      const createdCat = await createCat(cat);
      setCats((prev) => {
        const newCat = [...prev, createdCat];
        return newCat;
      });
      if (toast.current) {
        toast.current.show({
          severity: "success",
          summary: "Creado",
          detail: "Gato creado correctamente",
          life: 3000,
        });
      }
      return createdCat;
    } catch {
      console.log("Error al crear el nuevo gato");
    }
  };

  const handleCreateCat = (
    name: string,
    birth: Date,
    death: Date,
    photo: string
  ) => {
    const newCat: CatInput = {
      name: name,
      birth: birth,
      death: death,
      photo: photo,
    };

    createCatCard(newCat);
    onCloseCreateModal();
  };

  //Funciones para editar
  const updateCatCard = async (updatedCat: CatInput, catId: number) => {
    try {
      const updatedData: CatInput = {
        name: updatedCat.name,
        birth: updatedCat.birth,
        death: updatedCat.death,
        photo: updatedCat.photo,
      };

      const updatedNewCat = await updateCat(updatedData, catId);
      setCats((prev) => {
        const newCat = prev.map((c) =>
          c.id === catId ? { ...c, ...updatedData } : c
        );
        console.log("Imprimiendo new cats en update ", newCat);

        return newCat;
      });
      if (toast.current) {
        toast.current.show({
          severity: "success",
          summary: "Actualizado",
          detail: "Gato actualizado correctamente",
          life: 3000,
        });
      }
    } catch {
      console.log("Error al actualizar gato");
    }
  };

  //Funciones para eliminar
  const deleteCatCard = async (catId: number) => {
    await deleteCat(catId);
    setCats((prev) => prev.filter((c) => c.id !== catId));

    if (toast.current) {
      toast.current.show({
        severity: "success",
        summary: "Eliminado",
        detail: "Gato eliminado correctamente",
        life: 3000,
      });
    }
  };

  return {
    cats,
    isCreateModalOpen,
    onOpenCreateModal,
    onCloseCreateModal,
    handleCreateCat,
    updateCatCard,
    deleteCatCard,
    toast,
  };
};
export default useCatPanel;
