export interface Movie {
    id: number;
    title: string;
    year: number;
    rating: number;
    poster: string;
    overview: string;
    genre: string[];
    cast: string[];
    language: string;
}

export const mockMovies: Movie[] = [
    {
        id: 1,
        title: "Inception",
        year: 2010,
        rating: 8.8,
        poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKqJCZVPrAN81lfM2.jpg",
        overview: "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: \"inception\", the implantation of another person's idea into a target's subconscious.",
        genre: ["Action", "Sci-Fi", "Thriller"],
        cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
        language: "en"
    },
    {
        id: 2,
        title: "The Dark Knight",
        year: 2008,
        rating: 9.0,
        poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        overview: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets. The partnership proves to be effective, but they soon find themselves prey to a reign of chaos unleashed by a rising criminal mastermind known to the terrified citizens of Gotham as the Joker.",
        genre: ["Action", "Crime", "Drama"],
        cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
        language: "en"
    },
    {
        id: 3,
        title: "Interstellar",
        year: 2014,
        rating: 8.6,
        poster: "https://image.tmdb.org/t/p/w500/gEU2QniL6E8AHtMY4kRFW57gnY.jpg",
        overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
        genre: ["Adventure", "Drama", "Sci-Fi"],
        cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
        language: "en"
    },
    {
        id: 4,
        title: "Parasite",
        year: 2019,
        rating: 8.5,
        poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
        overview: "All-unemployed Ki-taek's family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident.",
        genre: ["Comedy", "Drama", "Thriller"],
        cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong"],
        language: "ko"
    },
    {
        id: 5,
        title: "Spirited Away",
        year: 2001,
        rating: 8.6,
        poster: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUKGnSxQbUgZ.jpg",
        overview: "A young girl, Chihiro, becomes trapped in a strange new world of spirits. When her parents undergo a mysterious transformation, she must call upon the courage she never knew she had to free her family.",
        genre: ["Animation", "Family", "Fantasy"],
        cast: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki"],
        language: "ja"
    }
];

const WATCHLIST_KEY = 'movie-matchmaker-watchlist';

export const getMovies = (): Movie[] => {
    return mockMovies;
};

export const getWatchlist = (): Movie[] => {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(WATCHLIST_KEY);
    return stored ? JSON.parse(stored) : [];
};

export const saveToWatchlist = (movie: Movie) => {
    const current = getWatchlist();
    if (!current.find(m => m.id === movie.id)) {
        const updated = [...current, movie];
        localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updated));
    }
};


export const removeFromWatchlist = (id: number) => {
    const current = getWatchlist();
    const updated = current.filter(m => m.id !== id);
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updated));
};

export const clearWatchlist = () => {
    localStorage.removeItem(WATCHLIST_KEY);
};

export const downloadWatchlistAsCSV = () => {
    const movies = getWatchlist();
    if (movies.length === 0) return;

    const headers = ["Title", "Year", "Rating", "Genre", "Overview"];
    const csvContent = [
        headers.join(","),
        ...movies.map(movie => {
            const row = [
                `"${movie.title.replace(/"/g, '""')}"`,
                movie.year,
                movie.rating,
                `"${movie.genre.join(", ")}"`,
                `"${movie.overview.replace(/"/g, '""')}"`
            ];
            return row.join(",");
        })
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "watchlist.csv");
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
};
