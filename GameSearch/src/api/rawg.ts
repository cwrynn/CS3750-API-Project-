import type { Game, GameDetails } from './Game';

// get api key from .env
const API_KEY = process.env.EXPO_PUBLIC_RAWG_API_KEY;
const BASE_URL = 'https://api.rawg.io/api';

// searches for games using RAWG APi and returns an array of game obects
export async function searchForGames(query: string) : Promise<Game[]> {
    if (!API_KEY) {
        throw new Error("Missing API key");
    }
    // fetches games with user's query
    const response = await fetch(`${BASE_URL}/games?key=${API_KEY}&search=${encodeURIComponent(query)}`);
    // check fetch was succesful
    if (!response.ok) {
        throw new Error("Failed to fetch games");
    }
    const data = await response.json();
    return data.results;
}
// gets detailed information from a specific game
export async function getGameDetails(id: number) : Promise<GameDetails> {
    // uses a games unique id to fetch details
    const response = await fetch(`${BASE_URL}/games/${id}?key=${API_KEY}`);
    if (!response.ok) {
        throw new Error("Failed to fetch game details");
    }
    const data = await response.json();
    return data;
}