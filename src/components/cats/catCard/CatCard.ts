import { deleteCat, getAllCats } from "@/src/api/cats/cat/service/cats.service";
import { useCallback, useEffect, useState } from "react";
import { updateCat } from "../../../api/cats/cat/service/cats.service";
import { getAllCuriositiesByCat } from "@/src/api/cats/curiosities/service/catCuriosities.service";

interface CatCardViewProps {
  cat: CatOutput;
  updateCatCard: (updatedCat: CatInput, catId: number) => Promise<void>;
  deleteCatCard: (catId: number) => Promise<void>;
  cats?: CatOutput[];
}

const useCatCard = ({
  cats,
  updateCatCard,
  deleteCatCard,
  cat,
}: CatCardViewProps) => {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isLoadCuriosityModalOpen, setIsLoadCuriosityModalOpen] =
    useState(false);

  const [curiosities, setCuriosities] = useState<CatCuriosities[]>([]);

  const [catToDelete, setCatToDelete] = useState<CatOutput | null>(null);
  const [catToUpdate, setCatToUpdate] = useState<CatOutput | null>(null);

  //Cargar curiosidades
  const loadCuriosities = useCallback(async () => {
    if (!cat?.id) {
      console.log("No hay ID de gato para cargar curiosidades");
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const response = await getAllCuriositiesByCat(cat.id);
      setCuriosities(response);
      console.log("Curiosidades para el gato ", cat);
      console.log("Curiosidades del gato cargadas para detalles ", curiosities);
    } catch (err) {
      console.log("Error al cargar curiosidades", err);
      setError("Error al cargar curiosidades");
      setCuriosities([]);
    } finally {
      setLoading(false);
    }
  }, [cat?.id]);

  const onOpenDeleteModal = () => {
    setIsDeleteModalOpen(true);
  };

  const onCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
  };

  //Funciones para modal de editar gato

  const onOpenUpdateModal = (cat: CatOutput) => {
    setCatToUpdate(cat);
    setIsUpdateModalOpen(true);
    console.log("Actualizar gato ", cat.name);
  };

  const onCloseUpdateModal = () => {
    setIsUpdateModalOpen(false);
  };

  //Funciones para modal de ver detalles del gato

  const onOpenDetailsModal = () => {
    setIsDetailsModalOpen(true);
    loadCuriosities();
  };

  const onCloseDetailsModal = () => {
    setIsDetailsModalOpen(false);
  };

  //Funciones para modal de crear curiosidades

  const onOpenCreateCuriosityModal = () => {
    setIsLoadCuriosityModalOpen(true);
  };

  const onCloseCreateCuriosityModal = () => {
    setIsLoadCuriosityModalOpen(false);
  };

  //Funciones para editar cat

  const handleUpdateCat = (cat: CatInput) => {
    if (catToUpdate) {
      updateCatCard(cat, catToUpdate.id);
    }
    onCloseUpdateModal();
  };

  //Funciones para eliminar cat
  const confirmDelete = (cat: CatOutput) => {
    setCatToDelete(cat);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteCat = () => {
    if (catToDelete) {
      deleteCatCard(catToDelete.id);
    }
    onCloseDeleteModal();
  };

  return {
    isDeleteModalOpen,
    isUpdateModalOpen,
    isDetailsModalOpen,
    isLoadCuriosityModalOpen,
    onCloseDeleteModal,
    onOpenDeleteModal,
    onOpenUpdateModal,
    onCloseUpdateModal,
    onOpenDetailsModal,
    onCloseDetailsModal,
    onOpenCreateCuriosityModal,
    onCloseCreateCuriosityModal,
    confirmDelete,
    handleDeleteCat,
    handleUpdateCat,
    curiosities,
    loading,
  };
};

export default useCatCard;
