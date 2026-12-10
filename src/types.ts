export type Category =
    | "Фантастика"
    | "Трилер"
    | "Драма"
    | "Бойовик"
    | "Комедія"
    | "Фентезі";

export interface BaseMediaItem {
    code: string;
    title: string;
    imageUrl: string;
    imageAlt: string;
    category: Category;
    releaseYear: number;
    addedAt: string;
    description: string;
    inStock: boolean;
    watched: boolean;
}

export interface Season {
    season: number;
    year: number;
    episodes: number;
}

export interface Film extends BaseMediaItem {
    type: "film";
    duration: number;
    seasons: [];
}

export interface Series extends BaseMediaItem {
    type: "series";
    duration: null;
    seasons: Season[];
}

export type MediaItem = Film | Series;

export type NewMediaItem =
    | Omit<Film, "code">
    | Omit<Series, "code">;
