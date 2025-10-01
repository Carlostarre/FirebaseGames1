import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-bg.jpg"
            alt="Fireplay Hero"
            fill
            style={{ objectFit: 'cover' }}
            priority
          />
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        </div>
        
        <div className="container mx-auto px-4 z-10 text-white">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Descubre el mundo de los videojuegos
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Explora, compra y disfruta de los mejores títulos en Fireplay, tu tienda online de confianza.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/games" 
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold text-lg transition-colors"
              >
                Ver catálogo
              </Link>
              <Link 
                href="/register" 
                className="bg-transparent hover:bg-white hover:text-purple-900 text-white border-2 border-white px-6 py-3 rounded-lg font-semibold text-lg transition-colors"
              >
                Crear cuenta
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ¿Qué es Fireplay? Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Qué es Fireplay?</h2>
            <div className="w-20 h-1 bg-purple-600 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-lg mb-6">
                Fireplay es tu destino definitivo para descubrir, explorar y adquirir los mejores videojuegos del mercado. Nuestra plataforma combina una experiencia de usuario intuitiva con un catálogo extenso y actualizado.
              </p>
              <p className="text-lg mb-6">
                Nos especializamos en ofrecer información detallada, reseñas honestas y los mejores precios para que puedas tomar decisiones informadas sobre tus próximas aventuras gaming.
              </p>
              <div className="flex gap-4">
                <Link 
                  href="/info" 
                  className="text-purple-600 hover:text-purple-800 font-semibold"
                >
                  Más información →
                </Link>
                <Link 
                  href="/contact" 
                  className="text-purple-600 hover:text-purple-800 font-semibold"
                >
                  Contactar →
                </Link>
              </div>
            </div>
            <div className="relative h-80 md:h-96">
              <Image
                src="/images/about-image.jpg"
                alt="Sobre Fireplay"
                fill
                style={{ objectFit: 'cover', borderRadius: '0.5rem' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Cómo funciona Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Cómo funciona</h2>
            <div className="w-20 h-1 bg-purple-600 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gray-50 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-xl font-semibold mb-3">Explora</h3>
              <p>Navega por nuestro extenso catálogo de juegos y encuentra títulos para todas las plataformas.</p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-xl font-semibold mb-3">Selecciona</h3>
              <p>Añade tus juegos favoritos al carrito o guárdalos en tu lista de deseos para más tarde.</p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-xl font-semibold mb-3">Disfruta</h3>
              <p>Completa tu compra y recibe acceso inmediato a tus nuevos juegos. ¡A jugar!</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-purple-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Listo para comenzar tu aventura?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Únete a miles de gamers que ya disfrutan de la experiencia Fireplay. Encuentra tu próximo juego favorito hoy mismo.
          </p>
          <Link 
            href="/games" 
            className="bg-white text-purple-700 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold text-lg inline-block"
          >
            Explorar juegos
          </Link>
        </div>
      </section>
    </div>
  );
}