import { Movie } from "./movies";

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

interface TMDBMovie {
    id: number;
    title: string;
    release_date: string;
    vote_average: number;
    poster_path: string;
    overview: string;
    genre_ids: number[];
    original_language: string;
}

interface TMDBResponse {
    results: TMDBMovie[];
}

export const searchPerson = async (query: string): Promise<number | null> => {
    if (!TMDB_API_KEY) throw new Error("TMDB_API_KEY is not defined");

    const res = await fetch(
        `${TMDB_BASE_URL}/search/person?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&language=en-US&page=1`,
        { next: { revalidate: 3600 } }
    );

    if (!res.ok) return null;

    const data = await res.json();
    return data.results && data.results.length > 0 ? data.results[0].id : null;
};

export const discoverMovies = async (year?: number, actorId?: number): Promise<Movie[]> => {
    if (!TMDB_API_KEY) {
        throw new Error("TMDB_API_KEY is not defined");
    }

    let url = `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=1`;

    if (year || actorId) {
        url = `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&language=en-US&sort_by=popularity.desc&page=1`;
        if (year) url += `&primary_release_date.gte=${year}-01-01`;
        if (actorId) url += `&with_cast=${actorId}`;
    }

    const res = await fetch(url, { next: { revalidate: 3600 } });

    if (!res.ok) {
        throw new Error("Failed to fetch movies");
    }

    const data: TMDBResponse = await res.json();

    // Basic genre mapping (could be improved by fetching genre list)
    const genreMap: { [key: number]: string } = {
        28: "Action",
        12: "Adventure",
        16: "Animation",
        35: "Comedy",
        80: "Crime",
        99: "Documentary",
        18: "Drama",
        10751: "Family",
        14: "Fantasy",
        36: "History",
        27: "Horror",
        10402: "Music",
        9648: "Mystery",
        10749: "Romance",
        878: "Sci-Fi",
        10770: "TV Movie",
        53: "Thriller",
        10752: "War",
        37: "Western",
    };

    const moviesWithCast = await Promise.all(data.results.map(async (tmdbMovie) => {
        // Fetch credits for each movie to get cast
        // We use a small timeout or just hope we don't hit rate limits instantly. 
        // For a demo this is fine, but in prod we'd batch or cache this.
        let cast: string[] = [];
        try {
            const creditsRes = await fetch(
                `${TMDB_BASE_URL}/movie/${tmdbMovie.id}/credits?api_key=${TMDB_API_KEY}&language=en-US`,
                { next: { revalidate: 3600 } }
            );
            if (creditsRes.ok) {
                const creditsData = await creditsRes.json();
                cast = creditsData.cast ? creditsData.cast.slice(0, 3).map((c: any) => c.name) : [];
            }
        } catch (e) {
            console.error(`Failed to fetch credits for ${tmdbMovie.id}`, e);
        }

        return {
            id: tmdbMovie.id,
            title: tmdbMovie.title,
            year: tmdbMovie.release_date
                ? new Date(tmdbMovie.release_date).getFullYear()
                : 0,
            rating: tmdbMovie.vote_average,
            poster: tmdbMovie.poster_path
                ? `${TMDB_IMAGE_BASE_URL}${tmdbMovie.poster_path}`
                : "", // Valid URL or empty string
            overview: tmdbMovie.overview,
            genre: tmdbMovie.genre_ids.map((id) => genreMap[id] || "Unknown"),
            cast: cast,
            language: tmdbMovie.original_language
        };
    }));

    return moviesWithCast.filter(movie => movie.poster !== ""); // Filter out movies without posters
};
