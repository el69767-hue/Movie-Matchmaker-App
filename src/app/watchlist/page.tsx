"use client";


import React, { useEffect, useState } from 'react';
import { Movie, getWatchlist, removeFromWatchlist, downloadWatchlistAsCSV, clearWatchlist } from '@/lib/movies';
import Image from 'next/image';
import { Trash2, Star, Calendar, Download, Eraser } from 'lucide-react';

export default function WatchlistPage() {
    const [watchlist, setWatchlist] = useState<Movie[]>([]);

    useEffect(() => {
        setWatchlist(getWatchlist());
    }, []);

    const handleRemove = (id: number) => {
        removeFromWatchlist(id);
        setWatchlist(getWatchlist());
    };

    const handleClear = () => {
        if (confirm("Are you sure you want to clear your entire watchlist?")) {
            clearWatchlist();
            setWatchlist([]);
        }
    };

    if (watchlist.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center mb-4">
                    <Star className="w-8 h-8 text-gray-600" />
                </div>
                <h2 className="text-xl font-bold text-white mb-2">Watchlist is empty</h2>
                <p className="text-gray-400">Swipe right on movies to add them here!</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between mb-4 px-2">
                <h1 className="text-2xl font-bold text-white">Your Watchlist</h1>
                <div className="flex gap-2">
                    <button
                        onClick={downloadWatchlistAsCSV}
                        className="p-2 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
                        title="Export to CSV"
                    >
                        <Download className="w-4 h-4" /> <span className="hidden sm:inline">Export</span>
                    </button>
                    <button
                        onClick={handleClear}
                        className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
                        title="Clear Watchlist"
                    >
                        <Eraser className="w-4 h-4" /> <span className="hidden sm:inline">Clear</span>
                    </button>
                </div>
            </div>
            <div className="grid gap-4">
                {watchlist.map((movie) => (
                    <div key={movie.id} className="flex bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-gray-800">
                        <div className="relative w-24 h-36 flex-shrink-0">
                            <Image
                                src={movie.poster}
                                alt={movie.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="flex-1 p-4 flex flex-col justify-between">
                            <div>
                                <h3 className="text-lg font-bold text-white leading-tight mb-1">{movie.title}</h3>
                                <div className="flex items-center gap-3 text-sm text-gray-400 mb-2">
                                    <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-amber-500 text-amber-500" /> {movie.rating}</span>
                                    <span>{movie.year}</span>
                                </div>
                                <p className="text-xs text-gray-500 line-clamp-2">{movie.overview}</p>
                            </div>
                            <div className="flex justify-end mt-2">
                                <button
                                    onClick={() => handleRemove(movie.id)}
                                    className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors flex items-center gap-1 text-sm font-medium"
                                >
                                    <Trash2 className="w-4 h-4" /> Remove
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
