import { useCallback, useEffect, useRef, useState } from "react";
import { Toast } from "primereact/toast";
import debounce from "lodash.debounce";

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

  //Estados de los modales
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const toast = useRef<Toast>(null);

  //Cargar todos los lugares
  const loadPlaces = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = (await getAllPlaces()).sort((a, b) =>
        a.place.localeCompare(b.place)
      );
      setPlaces(response);
    } catch (err) {
      console.log("Error al cargar los productos", err);
      setError("Error al cargar los productos");
    } finally {
      setLoading(false);
    }
  }, []);

  //Efecto de carga de lugares
  useEffect(() => {
    loadPlaces();
  }, [loadPlaces]);

  //Funciones de modal de eliminar
  const onCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setPlaceToDelete(null);
  };

  const onOpenDeleteModal = (place: WorldPlaceOutput) => {
    setPlaceToDelete(place);
    setIsDeleteModalOpen(true);
    console.log("LUGAR A ELIMINAR: ", placeToDelete);
  };

  //Funciones de modal de crear
  const onCloseCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  const onOpenCreatePlaceModal = () => {
    setIsCreateModalOpen(true);
  };

  //Funciones de modal de actualizar
  const onCloseUpdateModal = () => {
    setIsUpdateModalOpen(false);
    setPlaceToUpdate(null);
  };

  const onOpenUpdatePlaceModal = (place: WorldPlaceOutput) => {
    setPlaceToUpdate(place);
    setIsUpdateModalOpen(true);
    console.log("Lugar para editar ", placeToUpdate);
  };

  //Funciones para eliminar el place
  const deleteWorldPlace = async (id: number) => {
    await deletePlace(id);
    setPlaces((prev) => prev.filter((p) => p.id !== id));

    if (toast.current) {
      toast.current.show({
        severity: "success",
        summary: "Eliminado",
        detail: "Lugar eliminado correctamente",
        life: 3000,
      });
    }
  };

  const handleDeletePlace = () => {
    if (placeToDelete) {
      deleteWorldPlace(placeToDelete.id);
      onCloseDeleteModal();
    }
  };

  //Funciones para crear places

  const createNewPlace = async (newPlace: WorldPlaceCreateInput) => {
    try {
      const createdPlace = await createPlace(newPlace);
      setPlaces((prev) => {
        const newPlaces = [...prev, createdPlace];
        return newPlaces;
      });
      if (toast.current) {
        toast.current.show({
          severity: "success",
          summary: "Creado",
          detail: "Lugar creado correctamente",
          life: 3000,
        });
      }
      return createdPlace;
    } catch {
      console.log("Error al crear el nuevo lugar");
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

  //Funciones para actualizar places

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
      if (toast.current) {
        toast.current.show({
          severity: "success",
          summary: "Actualizado",
          detail: "Producto actualizado correctamente",
          life: 3000,
        });
      }

      return updatedPlace;
    } catch (err) {
      console.error("Error al actualizar lugar:", err);
      if (toast.current) {
        toast.current.show({
          severity: "error",
          summary: "Error",
          detail: "No se pudo actualizar el lugar",
          life: 3000,
        });
      }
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

  //Funciones para actualizar el visitado de lugares

  // En usePlacesTable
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

        if (toast.current) {
          toast.current.show({
            severity: "success",
            summary: "Actualizado",
            detail: `Lugar marcado como ${
              updatedPlace.visited ? "visitado" : "no visitado"
            }`,
            life: 3000,
          });
        }

        return updatedPlace;
      } catch (err) {
        console.error("Error al actualizar lugar:", err);
        if (toast.current) {
          toast.current.show({
            severity: "error",
            summary: "Error",
            detail: "No se pudo actualizar el lugar",
            life: 3000,
          });
        }
        throw err;
      }
    },
    [toast]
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

    toast,
    loading,
    error,
  };
};

export default usePlacesTable;
