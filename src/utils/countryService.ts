interface CountryData {
  name: string;
  nameEs: string;
  code: string;
  flag: string;
}

// Cache para evitar múltiples llamadas a la API
let countriesCache: CountryData[] | null = null;

export const getCountryFlags = async (): Promise<CountryData[]> => {
  // Si ya tenemos los datos en caché, los devolvemos
  if (countriesCache) return countriesCache;

  try {
    // Llamar a la API de RestCountries
    const response = await fetch("https://restcountries.com/v2/all");
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const data = await response.json();

    // Transformar los datos al formato que necesitamos
    countriesCache = data.map((country: any) => ({
      name: country.name.common, // "Spain"
      nameEs: country.translations?.spa?.common || country.name.common, // "España"
      code: country.cca2, // "ES"
      flag: country.flag, // "🇪🇸"
    }));

    return countriesCache;
  } catch (error) {
    console.error("Error fetching countries:", error);
    return [];
  }
};

// Función para obtener la bandera de un país por su nombre
export const getFlagByCountryName = (countryName: string): string => {
  if (!countriesCache) return "🏳️";

  const country = countriesCache.find(
    (c) => c.name === countryName || c.nameEs === countryName
  );

  return country?.flag || "🏳️";
};
