import React from 'react';
import Image from 'next/image';
import { Movie } from '@/lib/movies';
import { Star, Calendar, Languages } from 'lucide-react';

interface MovieCardProps {
    movie: Movie;
    draggable?: boolean;
}

export default function MovieCard({ movie, draggable = false }: MovieCardProps) {
    return (
        <div className={`relative w-full h-full bg-gray-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-800 group ${draggable ? 'cursor-grab active:cursor-grabbing' : ''}`}>
            {/* Background Image / Poster */}
            <div className="absolute inset-0 w-full h-full">
                <Image
                    src={movie.poster}
                    alt={movie.title}
                    fill
                    className="object-cover"
                    priority
                    draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />
            </div>

            {/* Content */}
            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-3 select-none bg-gradient-to-t from-gray-950 via-gray-900/90 to-transparent pt-24 transition-all duration-500 ease-out group-hover:pt-32">
                <div className="flex justify-between items-start gap-4">
                    <h2 className="text-3xl font-extrabold text-white leading-tight drop-shadow-lg tracking-tight">{movie.title}</h2>
                    <span className="shrink-0 text-lg font-bold text-amber-400 flex items-center gap-1.5 bg-black/60 px-2.5 py-1 rounded-xl backdrop-blur-md border border-amber-500/20 shadow-lg">
                        <Star className="w-4 h-4 fill-amber-400" /> {movie.rating.toFixed(1)}
                    </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-sm font-medium">
                    <span className="flex items-center gap-1.5 bg-gray-800/90 px-2.5 py-1 rounded-lg text-gray-200 backdrop-blur-sm border border-gray-700/50">
                        <Calendar className="w-3.5 h-3.5" /> {movie.year}
                    </span>
                    {movie.genre.slice(0, 3).map((g) => (
                        <span key={g} className="px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-200 border border-indigo-500/20 backdrop-blur-sm">
                            {g}
                        </span>
                    ))}
                    <span className="flex items-center gap-1.5 bg-gray-800/90 px-2.5 py-1 rounded-lg text-gray-200 backdrop-blur-sm border border-gray-700/50 uppercase">
                        <Languages className="w-3.5 h-3.5" /> {movie.language}
                    </span>
                </div>

                {/* Cast - Always visible if available */}
                {movie.cast && movie.cast.length > 0 && (
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        Starring: <span className="text-gray-200 normal-case tracking-normal">{movie.cast.join(", ")}</span>
                    </div>
                )}

                <p className="text-gray-300 text-sm leading-relaxed drop-shadow-md line-clamp-3 group-hover:line-clamp-none opacity-90 font-light tracking-wide transition-all duration-300">
                    {movie.overview}
                </p>
            </div>
        </div>
    );
}
