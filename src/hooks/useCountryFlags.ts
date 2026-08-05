// src/hooks/useCountryFlags.ts
import { useState, useEffect } from "react";
import { getCountryFlags } from "@/src/utils/countryService";

export const useCountryFlags = () => {
  const [countryFlags, setCountryFlags] = useState<{ [key: string]: string }>(
    {}
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCountryFlags = async () => {
      try {
        setLoading(true);
        const flags = await getCountryFlags();

        // Crear un mapa nombre -> bandera (en español e inglés)
        const flagMap: { [key: string]: string } = {};
        flags.forEach((country) => {
          // Guardar con nombre en español
          flagMap[country.nameEs] = country.flag;
          // Guardar con nombre en inglés (fallback)
          flagMap[country.name] = country.flag;
          // Guardar en minúsculas para mejor matching
          flagMap[country.nameEs.toLowerCase()] = country.flag;
          flagMap[country.name.toLowerCase()] = country.flag;
        });

        setCountryFlags(flagMap);
        setError(null);
      } catch (err) {
        setError("Error al cargar las banderas");
        console.error("Error loading country flags:", err);
      } finally {
        setLoading(false);
      }
    };

    loadCountryFlags();
  }, []);

  return { countryFlags, loading, error };
};
