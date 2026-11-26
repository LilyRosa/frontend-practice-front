import {
  createCat,
  deleteCat,
  getAllCats,
  updateCat,
} from "@/src/api/cats/cat/service/cats.service";
import { useEffect, useState } from "react";
import { useToast } from "@/src/components/ui/ToastContext";

const useCatPanel = () => {
  const [cats, setCats] = useState<CatOutput[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { showToast } = useToast();

  // Estados de modales
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  useEffect(() => {
    const fetchCats = async () => {
      try {
        setLoading(true);
        const catsData = await getAllCats();
        setCats(catsData);
      } catch (err: any) {
        setError(err.message);
        console.error("Error fetching cats:", err);
        showToast("Error al cargar los gatos", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchCats();
  }, []);

  // Funciones para modal de crear un gato
  const onOpenCreateModal = () => {
    setIsCreateModalOpen(true);
  };

  const onCloseCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  // Funciones para crear un gato
  const createCatCard = async (cat: CatInput) => {
    try {
      const createdCat = await createCat(cat);
      setCats((prev) => [...prev, createdCat]);
      showToast("Gato creado correctamente", "success");
      return createdCat;
    } catch {
      console.log("Error al crear el nuevo gato");
      showToast("Error al crear el gato", "error");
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

  // Funciones para editar
  const updateCatCard = async (updatedCat: CatInput, catId: number) => {
    try {
      const updatedData: CatInput = {
        name: updatedCat.name,
        birth: updatedCat.birth,
        death: updatedCat.death,
        photo: updatedCat.photo,
      };

      await updateCat(updatedData, catId);
      setCats((prev) =>
        prev.map((c) => (c.id === catId ? { ...c, ...updatedData } : c))
      );
      showToast("Gato actualizado correctamente", "success");
    } catch {
      console.log("Error al actualizar gato");
      showToast("Error al actualizar el gato", "error");
    }
  };

  // Funciones para eliminar
  const deleteCatCard = async (catId: number) => {
    try {
      await deleteCat(catId);
      setCats((prev) => prev.filter((c) => c.id !== catId));
      showToast("Gato eliminado correctamente", "success");
    } catch {
      console.log("Error al eliminar gato");
      showToast("Error al eliminar el gato", "error");
    }
  };

  return {
    cats,
    loading,
    error,
    isCreateModalOpen,
    onOpenCreateModal,
    onCloseCreateModal,
    handleCreateCat,
    updateCatCard,
    deleteCatCard,
  };
};

export default useCatPanel;
