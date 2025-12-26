import SwipeContainer from "@/components/SwipeContainer";
import FilterBar from "@/components/FilterBar";
import { discoverMovies, searchPerson } from "@/lib/tmdb";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const actorName = typeof params.actor === "string" ? params.actor : undefined;
  const yearParam = typeof params.year === "string" ? params.year : undefined;

  let actorId: number | undefined;
  if (actorName) {
    const id = await searchPerson(actorName);
    if (id) actorId = id;
  }

  const year = yearParam ? parseInt(yearParam) : undefined;
  const movies = await discoverMovies(year, actorId);

  return (
    <div className="flex flex-col items-center justify-center h-full pt-8">
      <div className="w-full text-center mb-4">
        <h2 className="text-xl font-medium text-gray-400">Discover Movies</h2>
        <p className="text-sm text-gray-500 mb-6">Swipe right to watchlist, left to pass</p>
        <div className="flex justify-center">
          <FilterBar />
        </div>
      </div>
      <SwipeContainer initialMovies={movies} />
    </div>
  );
}
