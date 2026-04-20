import { MovieType, PersonType } from "@/types/global";
import Link from "next/link";

async function fetchCast(id: string): Promise<PersonType[]> {
  const res = await fetch(`https://api.themoviedb.org/3/movie/${id}/credits`, {
    headers: {
      Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
    },
  });

  if (!res.ok) return [];

  const data = await res.json();
  return data.cast || [];
}

async function fetchMovie(id: string): Promise<MovieType | null> {
  const res = await fetch(`https://api.themoviedb.org/3/movie/${id}`, {
    headers: {
      Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
    },
  });

  if (!res.ok) return null; // Movie ရှာမတွေ့ရင် null ပြန်မယ်

  return await res.json();
}

const base = "http://image.tmdb.org/t/p/w1280";
const profile = "http://image.tmdb.org/t/p/w185";

export default async function Movie({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movie = await fetchMovie(id);
  const cast = await fetchCast(id);

  // Movie data မရှိရင် error message ပြမယ်
  if (!movie) {
    return <div className="p-10 text-center">Movie not found.</div>;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 pb-2 border-b">
        {movie.title} (
        {movie.release_date ? movie.release_date.split("-")[0] : "N/A"})
      </h2>

      {movie.backdrop_path && (
        <img src={base + movie.backdrop_path} alt={movie.title} />
      )}

      <p className="py-4">{movie.overview}</p>

      <h2 className="text-xl font-bold mb-4 pb-2 border-b">Cast</h2>

      <div className="flex gap-2 flex-wrap">
        {cast?.map((person) => {
          return (
            <div key={person.id} className="w-[185px] text-center mb-4">
              {person.profile_path ? (
                <img src={profile + person.profile_path} alt={person.name} />
              ) : (
                <div className="h-[278px] bg-gray-200 flex items-center justify-center">
                  No Image
                </div>
              )}
              <div className="mt-2">
                <Link
                  href={`/person/${person.id}`}
                  className="hover:underline text-blue-600"
                >
                  {person.name}
                </Link>
              </div>
              <div className="text-sm text-gray-600">{person.character}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
