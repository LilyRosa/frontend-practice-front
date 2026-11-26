import { useCallback, useEffect, useState } from "react";

import {
  WorldPlaceCreateInput,
  WorldPlaceInput,
  WorldPlaceOutput,
} from "@/src/api/world-places/interfaces/worldPlaces.interfaces";
import {
  createPlace,
  deletePlace,
  getAllPlaces,
  updatePlace,
} from "@/src/api/world-places/services/worldPlaces.service";
import { useToast } from "@/src/components/ui/ToastContext";

const usePlacesTable = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [places, setPlaces] = useState<WorldPlaceOutput[]>([]);
  const [placeToDelete, setPlaceToDelete] = useState<WorldPlaceOutput | null>(
    null
  );

  const [placeToUpdate, setPlaceToUpdate] = useState<WorldPlaceOutput | null>(
    null
  );

  // Estados de los modales
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const { showToast } = useToast();

  // Cargar todos los lugares
  const loadPlaces = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = (await getAllPlaces()).sort((a, b) =>
        a.place.localeCompare(b.place)
      );
      setPlaces(response);
    } catch (err) {
      console.log("Error al cargar los lugares", err);
      setError("Error al cargar los lugares");
      showToast("Error al cargar los lugares", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  // Efecto de carga de lugares
  useEffect(() => {
    loadPlaces();
  }, [loadPlaces]);

  // Funciones de modal de eliminar
  const onCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setPlaceToDelete(null);
  };

  const onOpenDeleteModal = (place: WorldPlaceOutput) => {
    setPlaceToDelete(place);
    setIsDeleteModalOpen(true);
  };

  // Funciones de modal de crear
  const onCloseCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  const onOpenCreatePlaceModal = () => {
    setIsCreateModalOpen(true);
  };

  // Funciones de modal de actualizar
  const onCloseUpdateModal = () => {
    setIsUpdateModalOpen(false);
    setPlaceToUpdate(null);
  };

  const onOpenUpdatePlaceModal = (place: WorldPlaceOutput) => {
    setPlaceToUpdate(place);
    setIsUpdateModalOpen(true);
  };

  // Funciones para eliminar el place
  const deleteWorldPlace = async (id: number) => {
    try {
      await deletePlace(id);
      setPlaces((prev) => prev.filter((p) => p.id !== id));
      showToast("Lugar eliminado correctamente", "success");
    } catch {
      showToast("No se pudo eliminar el lugar", "error");
    }
  };

  const handleDeletePlace = () => {
    if (placeToDelete) {
      deleteWorldPlace(placeToDelete.id);
      onCloseDeleteModal();
    }
  };

  // Funciones para crear places
  const createNewPlace = async (newPlace: WorldPlaceCreateInput) => {
    try {
      const createdPlace = await createPlace(newPlace);
      setPlaces((prev) => [...prev, createdPlace]);
      showToast("Lugar creado correctamente", "success");
      return createdPlace;
    } catch {
      console.log("Error al crear el nuevo lugar");
      showToast("No se pudo crear el lugar", "error");
    }
  };

  const handleCreatePlace = (
    place: string,
    description: string,
    country: string
  ) => {
    const wp: WorldPlaceCreateInput = {
      place: place,
      description: description,
      country: country,
    };
    createNewPlace(wp);
    onCloseCreateModal();
  };

  // Funciones para actualizar places
  const updateNewPlace = async (newPlace: WorldPlaceOutput) => {
    if (!placeToUpdate) return;
    try {
      const updatedData: WorldPlaceInput = {
        place: newPlace.place,
        description: newPlace.description,
        country: newPlace.country,
        visited: placeToUpdate.visited,
      };
      const updatedPlace = await updatePlace(updatedData, placeToUpdate.id);
      setPlaces((prev) => {
        const newPlaces = prev.map((p) =>
          p.id === placeToUpdate.id ? updatedPlace : p
        );
        return newPlaces.sort((a, b) => a.place.localeCompare(b.place));
      });
      showToast("Lugar actualizado correctamente", "success");
      return updatedPlace;
    } catch (err) {
      console.error("Error al actualizar lugar:", err);
      showToast("No se pudo actualizar el lugar", "error");
      throw err;
    }
  };

  const handleUpdatePlace = (
    place: string,
    description: string,
    country: string
  ) => {
    const p: WorldPlaceOutput = {
      id: placeToUpdate?.id,
      place: place,
      description: description,
      country: country,
      visited: placeToUpdate?.visited,
    };
    updateNewPlace(p);
    onCloseUpdateModal();
  };

  // Funciones para actualizar el visitado de lugares
  const handleUpdateVisitedPlace = useCallback(
    async (place: WorldPlaceOutput) => {
      try {
        const updatedData: WorldPlaceInput = {
          place: place.place,
          description: place.description,
          country: place.country,
          visited: !place.visited,
        };

        const updatedPlace = await updatePlace(updatedData, place.id);

        setPlaces((prev) => {
          const newPlaces = prev.map((p) =>
            p.id === place.id ? updatedPlace : p
          );
          return newPlaces.sort((a, b) => a.place.localeCompare(b.place));
        });

        showToast(
          `Lugar marcado como ${
            updatedPlace.visited ? "visitado" : "no visitado"
          }`,
          "success"
        );

        return updatedPlace;
      } catch (err) {
        console.error("Error al actualizar lugar:", err);
        showToast("No se pudo actualizar el lugar", "error");
        throw err;
      }
    },
    [showToast]
  );

  return {
    places,
    placeToUpdate,

    onCloseDeleteModal,
    onOpenDeleteModal,
    onCloseCreateModal,
    onOpenCreatePlaceModal,
    onCloseUpdateModal,
    onOpenUpdatePlaceModal,

    handleCreatePlace,
    handleDeletePlace,
    handleUpdatePlace,
    handleUpdateVisitedPlace,

    isCreateModalOpen,
    isDeleteModalOpen,
    isUpdateModalOpen,

    loading,
    error,
  };
};

export default usePlacesTable;
