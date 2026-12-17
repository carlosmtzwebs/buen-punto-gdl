const DATA_ROOT = "/data/";

async function fetchJson(file, validator) {
  const response = await fetch(`${DATA_ROOT}${file}`, {
    headers: { Accept: "application/json" },
  });
  if (!response.ok)
    throw new Error(`No fue posible cargar ${file} (${response.status}).`);
  const value = await response.json();
  if (!validator(value)) throw new Error(`El formato de ${file} no es válido.`);
  return value;
}

export const getSiteConfig = () =>
  fetchJson(
    "site.json",
    (value) =>
      value &&
      typeof value === "object" &&
      typeof value.brand?.name === "string",
  );
export const getCategories = () => fetchJson("categories.json", Array.isArray);
export const getProducts = () => fetchJson("products.json", Array.isArray);
export const getServices = () => fetchJson("services.json", Array.isArray);
export const getProviders = () => fetchJson("providers.json", Array.isArray);
export const getLocations = () => fetchJson("locations.json", Array.isArray);
