
export const API_URL =
  "https://rickandmortyapi.com/api/character?status=Dead";

export function buildSearchUrl(search = "") {
  const query = search.trim().toLowerCase();

  if (query === "") {
    return API_URL;
  }

  return `${API_URL}&name=${encodeURIComponent(query)}`;
}

export async function fetchCharacters(url = API_URL) {
  const response = await fetch(url);

  if (response.status === 404) {
    return {
      info: {
        count: 0,
        pages: 0,
        next: null,
        prev: null,
      },
      results: [],
    };
  }

  if (!response.ok) {
    throw new Error("Karakterler yüklenemedi.");
  }

  const data = await response.json();

  return data;
}
