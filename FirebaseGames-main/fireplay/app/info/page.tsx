import Link from 'next/link';
import Image from 'next/image';

export default function InfoPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Sobre Fireplay</h1>
      
      <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Nuestra misión</h2>
          <p className="text-gray-700 mb-4">
            Fireplay nace con la misión de crear un espacio donde los amantes de los videojuegos puedan descubrir, explorar y adquirir los mejores títulos del mercado. Nos esforzamos por ofrecer una experiencia de usuario excepcional, con información detallada, reseñas honestas y los mejores precios.
          </p>
          <p className="text-gray-700">
            Creemos que los videojuegos son una forma de arte y entretenimiento que merece ser celebrada. Por eso, nos dedicamos a crear una comunidad donde los jugadores puedan compartir sus experiencias y descubrir nuevos mundos virtuales.
          </p>
        </div>
        <div className="relative h-80 rounded-lg overflow-hidden">
          <Image
            src="/placeholder.svg?height=400&width=600"
            alt="Sobre Fireplay"
            fill
            style={{ objectFit: 'cover' }}
          />
        </div>
      </div>
      
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Tecnologías utilizadas</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="font-semibold mb-2">Next.js 15</h3>
            <p className="text-sm text-gray-600">Framework de React para aplicaciones web modernas</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="font-semibold mb-2">React 19</h3>
            <p className="text-sm text-gray-600">Biblioteca JavaScript para construir interfaces de usuario</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="font-semibold mb-2">Tailwind CSS 4</h3>
            <p className="text-sm text-gray-600">Framework CSS utilitario para diseño rápido</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="font-semibold mb-2">Firebase</h3>
            <p className="text-sm text-gray-600">Plataforma de desarrollo de aplicaciones web y móviles</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="font-semibold mb-2">RAWG API</h3>
            <p className="text-sm text-gray-600">API de videojuegos con información detallada</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="font-semibold mb-2">PWA</h3>
            <p className="text-sm text-gray-600">Aplicación web progresiva para experiencia móvil</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="font-semibold mb-2">Vercel</h3>
            <p className="text-sm text-gray-600">Plataforma de despliegue para aplicaciones web</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <h3 className="font-semibold mb-2">TypeScript</h3>
            <p className="text-sm text-gray-600">Superset de JavaScript con tipado estático</p>
          </div>
        </div>
      </div>
      
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Características principales</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xl font-bold mb-4">1</div>
            <h3 className="text-lg font-semibold mb-2">Catálogo extenso</h3>
            <p className="text-gray-700">
              Accede a miles de juegos de todas las plataformas, con información detallada, capturas de pantalla y requisitos del sistema.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xl font-bold mb-4">2</div>
            <h3 className="text-lg font-semibold mb-2">Cuenta personalizada</h3>
            <p className="text-gray-700">
              Crea tu cuenta para guardar tus juegos favoritos, gestionar tu carrito de compra y acceder a tu historial de pedidos.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xl font-bold mb-4">3</div>
            <h3 className="text-lg font-semibold mb-2">Experiencia móvil</h3>
            <p className="text-gray-700">
              Disfruta de Fireplay en cualquier dispositivo gracias a su diseño responsive y capacidades de PWA para instalación en móviles.
            </p>
          </div>
        </div>
      </div>
      
      <div className="text-center py-8">
        <h2 className="text-2xl font-semibold mb-6">¿Listo para comenzar?</h2>
        <div className="flex flex-wrap justify-center gap-4">
          <Link 
            href="/games" 
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            Explorar juegos
          </Link>
          <Link 
            href="/register" 
            className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold"
          >
            Crear cuenta
          </Link>
        </div>
      </div>
    </div>
  );
}