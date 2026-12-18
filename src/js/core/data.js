export async function fetchJSON(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `No se pudo cargar ${url} (${response.status})`
    );
  }

  return response.json();
}
