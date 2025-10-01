import { getGames } from '@/app/lib/api';
import Link from 'next/link';
import Image from 'next/image';
import { Suspense } from 'react';

interface SearchPageProps {
  searchParams: { q?: string; page?: string };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q || '';
  const page = searchParams.page ? parseInt(searchParams.page) : 1;
  
  const { results: games, count } = await getGames(page, 20, query);
  const totalPages = Math.ceil(count / 20);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Resultados de búsqueda</h1>
      <p className="text-gray-600 mb-8">
        {count} resultados para "{query}"
      </p>
      
      <Suspense fallback={<div>Buscando juegos...</div>}>
        {games.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 mb-6">No se encontraron resultados para tu búsqueda.</p>
            <Link 
              href="/games" 
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              Ver todos los juegos
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {games.map((game) => (
              <Link 
                href={`/game/${game.slug}`} 
                key={game.id}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group"
              >
                <div className="relative h-48">
                  {game.background_image ? (
                    <Image
                      src={game.background_image || "/placeholder.svg"}
                      alt={game.name}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-400">Sin imagen</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-30 transition-opacity"></div>
                </div>
                <div className="p-4">
                  <h2 className="text-lg font-semibold mb-2 group-hover:text-purple-600 transition-colors">{game.name}</h2>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      {game.released ? new Date(game.released).getFullYear() : 'N/A'}
                    </span>
                    <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">
                      {game.rating.toFixed(1)} ★
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Suspense>
      
      {totalPages > 1 && (
        <div className="flex justify-center mt-8 space-x-2">
          {page > 1 && (
            <Link
              href={`/search?q=${query}&page=${page - 1}`}
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
            >
              Anterior
            </Link>
          )}
          
          <span className="px-4 py-2">
            Página {page} de {totalPages}
          </span>
          
          {page < totalPages && (
            <Link
              href={`/search?q=${query}&page=${page + 1}`}
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
            >
              Siguiente
            </Link>
          )}
        </div>
      )}
    </div>
  );
}