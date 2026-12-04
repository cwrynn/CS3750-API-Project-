// used to structure data from RAWG

// basic information about a game for the search results overview screen
export type Game = {
    id: number;
    name: string;
    background_image: string | null;
    released: string | null;
    rating: number;
    genres: {
        id: number;
        name: string;
    }[];
};
// more detailed information about a game for the expanded game detail screen
export type GameDetails = Game & {
    description_raw: string;
    metacritic: number | null;
    playtime: number;
    website: string;
    developers: {id: number; name: string}[];
    publishers: {id: number; name: string}[];
    platforms: {platform: {id: number; name: string}}[];
};