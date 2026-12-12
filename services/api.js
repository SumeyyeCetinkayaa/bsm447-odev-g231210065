//uygulamanın api ile iletişimini sağlayan dosya
export const API_URL =
  "https://rickandmortyapi.com/api/character?status=Dead"; //status=Dead parametresi ile sadece ölü karakterleri getirir

export function buildSearchUrl(search = "") {//arama metnine göre api url'sini oluşturur
  const query = search.trim().toLowerCase();

  if (query === "") {
    return API_URL;
  }

  return `${API_URL}&name=${encodeURIComponent(query)}`; 
  // arama metnindeki boşluk ve özel karakterleri güvenli bir şekilde kullanılabilir hale getirir
}

export async function fetchCharacters(url = API_URL) {//api'den karakterleri çeker
  const response = await fetch(url);

  if (response.status === 404) { //404 hatası alındığında boş bir sonuç döndürür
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
