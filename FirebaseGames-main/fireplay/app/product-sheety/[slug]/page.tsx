import { getGameBySlug } from '@/app/lib/api';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AddToCart from '@/app/components/cart/AddToCart';
import GameReviews from '@/app/components/games/GameReviews';

interface ProductSheetyPageProps {
  params: { slug: string };
}

export default async function ProductSheetyPage({ params }: ProductSheetyPageProps) {
  try {
    const game = await getGameBySlug(params.slug);
    
    // Generate a fictional price based on the game's rating and release date
    const basePrice = 29.99;
    const ratingMultiplier = game.rating / 5; // 0 to 1
    const releaseYearFactor = game.released 
      ? Math.max(0, Math.min(1, (new Date().getFullYear() - new Date(game.released).getFullYear()) / 10))
      : 0.5; // Default factor for games without release date
    
    const price = basePrice * (1 + ratingMultiplier) * (1 - releaseYearFactor);
    const finalPrice = Math.round(price * 100) / 100; // Round to 2 decimal places
    
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href={`/game/${params.slug}`} className="text-purple-600 hover:text-purple-800">
            ← Volver a detalles del juego
          </Link>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/3">
              <div className="relative h-80 md:h-full">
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
              </div>
            </div>
            
            <div className="md:w-2/3 p-6">
              <h1 className="text-3xl font-bold mb-2">{game.name}</h1>
              
              <div className="flex flex-wrap items-center gap-2 mb-4">
                {game.genres.map((genre) => (
                  <span 
                    key={genre.id} 
                    className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
              
              <div className="mb-6">
                <div className="text-4xl font-bold text-purple-600">${finalPrice.toFixed(2)}</div>
                <div className="text-sm text-gray-500">Impuestos incluidos</div>
              </div>
              
              <div className="mb-6">
                <h2 className="text-lg font-semibold mb-2">Disponibilidad:</h2>
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                  <span>En stock - Entrega digital inmediata</span>
                </div>
              </div>
              
              <div className="mb-6">
                <h2 className="text-lg font-semibold mb-2">Plataformas:</h2>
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
              
              <AddToCart 
                game={{
                  id: game.id,
                  name: game.name,
                  image: game.background_image,
                  price: finalPrice
                }}
              />
            </div>
          </div>
          
          <div className="p-6 border-t">
            <h2 className="text-2xl font-semibold mb-4">Descripción</h2>
            <div className="prose max-w-none">
              {game.description_raw}
            </div>
          </div>
          
          <div className="p-6 border-t">
            <h2 className="text-2xl font-semibold mb-4">Requisitos del sistema</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Mínimos</h3>
                <ul className="space-y-2 text-sm">
                  <li><strong>Sistema operativo:</strong> Windows 10 64-bit</li>
                  <li><strong>Procesador:</strong> Intel Core i5-2500K / AMD FX-6300</li>
                  <li><strong>Memoria:</strong> 8 GB RAM</li>
                  <li><strong>Gráficos:</strong> NVIDIA GeForce GTX 770 2GB / AMD Radeon R9 280 3GB</li>
                  <li><strong>Almacenamiento:</strong> 50 GB de espacio disponible</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Recomendados</h3>
                <ul className="space-y-2 text-sm">
                  <li><strong>Sistema operativo:</strong> Windows 10 64-bit</li>
                  <li><strong>Procesador:</strong> Intel Core i7-4770K / AMD Ryzen 5 1500X</li>
                  <li><strong>Memoria:</strong> 16 GB RAM</li>
                  <li><strong>Gráficos:</strong> NVIDIA GeForce GTX 1060 6GB / AMD Radeon RX 580 8GB</li>
                  <li><strong>Almacenamiento:</strong> 50 GB SSD</li>
                </ul>
              </div>
            </div>
          </div>
          
          <GameReviews gameId={game.id} gameName={game.name} />
        </div>
      </div>
    );
  } catch (error) {
    console.error('Error fetching game:', error);
    notFound();
  }
}