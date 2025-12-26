"use client";

import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform, useAnimation, PanInfo } from "framer-motion";
import MovieCard from "./MovieCard";
import { Movie, getMovies, saveToWatchlist } from "@/lib/movies";
import { X, Check, RefreshCw } from "lucide-react";

// ... imports

interface SwipeContainerProps {
    initialMovies: Movie[];
}

export default function SwipeContainer({ initialMovies }: SwipeContainerProps) {
    const [movies, setMovies] = useState<Movie[]>(initialMovies);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        setMovies(initialMovies);
        setCurrentIndex(0);
    }, [initialMovies]);
    // Motion values
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-25, 25]);
    const opacity = useTransform(x, [-150, 0, 150], [0.5, 1, 0.5]);

    // Background card scale/opacity for depth effect
    const nextCardScale = useTransform(x, [-150, 0, 150], [1, 0.9, 1]);
    const overlayOpacityRight = useTransform(x, [0, 150], [0, 0.5]);
    const overlayOpacityLeft = useTransform(x, [-150, 0], [0.5, 0]);

    const controls = useAnimation();
    const [direction, setDirection] = useState<"left" | "right" | null>(null);


    const currentMovie = movies[currentIndex];
    const nextMovie = movies[currentIndex + 1];

    const handleDragEnd = async (event: any, info: PanInfo) => {
        const offset = info.offset.x;
        const velocity = info.velocity.x;

        if (offset > 100 || velocity > 500) {
            await swipe("right");
        } else if (offset < -100 || velocity < -500) {
            await swipe("left");
        } else {
            controls.start({ x: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 20 } });
        }
    };

    const swipe = async (dir: "left" | "right") => {
        setDirection(dir);
        // Animate off screen
        await controls.start({
            x: dir === "right" ? 500 : -500,
            opacity: 0,
            rotate: dir === "right" ? 20 : -20,
            transition: { duration: 0.3 }
        });

        // Logic
        if (dir === "right" && currentMovie) {
            saveToWatchlist(currentMovie);
        }

        // Reset for next card
        setTimeout(() => {
            setCurrentIndex((prev) => prev + 1);
            x.set(0);
            controls.set({ x: 0, opacity: 1, rotate: 0 });
            setDirection(null);
        }, 50); // Small delay to allow state update
    };

    const reset = () => {
        setCurrentIndex(0);
    };

    if (!currentMovie) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center p-6 bg-gray-900/50 rounded-3xl border border-gray-800">
                <h3 className="text-2xl font-bold text-white mb-2">No more movies!</h3>
                <p className="text-gray-400 mb-6">You've seen them all.</p>
                <button
                    onClick={reset}
                    className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-semibold transition-colors"
                >
                    <RefreshCw className="w-5 h-5" /> Start Over
                </button>
            </div>
        );
    }

    return (
        <div className="relative w-full max-w-sm aspect-[2/3] mx-auto">
            {/* Next Card (Background) */}
            {nextMovie && (
                <motion.div
                    style={{ scale: nextCardScale }}
                    className="absolute inset-0 z-0 opacity-100" // Opacity controlled by logic if needed, but here stationary
                >
                    <div className="absolute inset-0 bg-black/40 z-10 rounded-3xl" /> {/* Dimmer */}
                    <MovieCard movie={nextMovie} />
                </motion.div>
            )}

            {/* Current Card (Foreground) */}
            <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                style={{ x, rotate, opacity }}
                animate={controls}
                onDragEnd={handleDragEnd}
                className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing"
            >
                {/* Swipe Overlays */}
                <motion.div style={{ opacity: overlayOpacityRight }} className="absolute inset-0 z-20 bg-green-500/30 rounded-3xl pointer-events-none flex items-center justify-center">
                    <div className="border-4 border-green-400 text-green-400 font-bold text-4xl px-4 py-2 rounded-xl -rotate-12 uppercase tracking-widest bg-black/20 backdrop-blur-sm">
                        Watch
                    </div>
                </motion.div>
                <motion.div style={{ opacity: overlayOpacityLeft }} className="absolute inset-0 z-20 bg-red-500/30 rounded-3xl pointer-events-none flex items-center justify-center">
                    <div className="border-4 border-red-500 text-red-500 font-bold text-4xl px-4 py-2 rounded-xl rotate-12 uppercase tracking-widest bg-black/20 backdrop-blur-sm">
                        Pass
                    </div>
                </motion.div>

                <MovieCard movie={currentMovie} draggable />
            </motion.div>

            {/* Controls */}
            <div className="absolute -bottom-24 left-0 right-0 flex justify-center items-center gap-6 z-20">
                <button
                    onClick={() => swipe("left")}
                    className="w-16 h-16 rounded-full bg-gray-800 text-red-500 shadow-xl flex items-center justify-center hover:bg-gray-700 hover:scale-110 active:scale-95 transition-all border border-gray-700"
                >
                    <X className="w-8 h-8" strokeWidth={3} />
                </button>
                <button
                    onClick={() => swipe("right")}
                    className="w-16 h-16 rounded-full bg-indigo-600 text-white shadow-xl shadow-indigo-600/30 flex items-center justify-center hover:bg-indigo-500 hover:scale-110 active:scale-95 transition-all"
                >
                    <Check className="w-8 h-8" strokeWidth={3} />
                </button>
            </div>
        </div>
    );
}
