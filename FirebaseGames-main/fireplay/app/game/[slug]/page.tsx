import { getGameBySlug, getGameScreenshots } from '@/app/lib/api';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AddToFavorites from '@/app/games/AddToFavorites';

interface GamePageProps {
  params: { slug: string };
}

export default async function GamePage({ params }: GamePageProps) {
  try {
    const game = await getGameBySlug(params.slug);
    const screenshots = await getGameScreenshots(game.id);
    
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/games" className="text-purple-600 hover:text-purple-800">
            ← Volver al catálogo
          </Link>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="relative h-80 md:h-96">
            {game.background_image ? (
              <Image
                src={game.background_image || "/placeholder.svg"}
                alt={game.name}
                fill
                style={{ objectFit: 'cover' }}
                priority
              />
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400">Sin imagen</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-70"></div>
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{game.name}</h1>
              <div className="flex flex-wrap items-center gap-4">
                <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm">
                  {game.rating.toFixed(1)} ★
                </span>
                {game.released && (
                  <span>Lanzamiento: {new Date(game.released).toLocaleDateString()}</span>
                )}
                {game.metacritic && (
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm">
                    Metacritic: {game.metacritic}
                  </span>
                )}
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="flex gap-2 flex-wrap">
                {game.genres.map((genre) => (
                  <span 
                    key={genre.id} 
                    className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-2">
                <AddToFavorites gameId={game.id} gameName={game.name} gameImage={game.background_image} />
                <Link 
                  href={`/product-sheety/${game.slug}`}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
                >
                  Ver ficha de compra
                </Link>
              </div>
            </div>
            
            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Descripción</h2>
              <div className="prose max-w-none">
                {game.description_raw}
              </div>
            </div>
            
            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Plataformas</h2>
              <div className="flex flex-wrap gap-2">
                {game.platforms.map(({ platform }) => (
                  <span 
                    key={platform.id} 
                    className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm"
                  >
                    {platform.name}
                  </span>
                ))}
              </div>
            </div>
            
            {screenshots.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold mb-4">Capturas de pantalla</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {screenshots.map((screenshot) => (
                    <div key={screenshot.id} className="relative h-48 rounded-lg overflow-hidden">
                      <Image
                        src={screenshot.image || "/placeholder.svg"}
                        alt={`Screenshot ${screenshot.id}`}
                        fill
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Error fetching game:', error);
    notFound();
  }
}