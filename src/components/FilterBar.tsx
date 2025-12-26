"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

export default function FilterBar() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [actor, setActor] = useState(searchParams.get("actor") || "");
    const [year, setYear] = useState(searchParams.get("year") || "");
    const [isLoading, setIsLoading] = useState(false);

    const handleFilter = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        setIsLoading(true);

        const params = new URLSearchParams();
        if (actor) params.set("actor", actor);
        if (year) params.set("year", year);

        router.push(`/?${params.toString()}`);
        setIsLoading(false);
    };

    return (
        <form onSubmit={handleFilter} className="w-full max-w-sm mb-6 flex gap-2">
            <input
                type="text"
                placeholder="Actor (e.g. Tom Cruise)"
                value={actor}
                onChange={(e) => setActor(e.target.value)}
                className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-500"
            />
            <input
                type="number"
                placeholder="Year (e.g. 2020)"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-24 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-500"
            />
            <button
                type="submit"
                disabled={isLoading}
                className="bg-indigo-600 hover:bg-indigo-500 text-white p-2 rounded-lg transition-colors disabled:opacity-50"
            >
                <Search className="w-5 h-5" />
            </button>
        </form>
    );
}
