const API_KEY = process.env.RAWG_API_KEY;
const BASE_URL = 'https://api.rawg.io/api';

export async function searchGame(query: string) {
    if (!API_KEY) {
        throw new Error("Missing API key");
    }

    const response = await fetch(`${BASE_URL}/games?key=${API_KEY}&search=${encodeURIComponent(query)}`);
    if (!response.ok) {
        throw new Error("Failed to fetch games");
    }
    const data = await response.json();
    return data.results;
}
