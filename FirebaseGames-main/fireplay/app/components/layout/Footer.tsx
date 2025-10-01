"use client";

import Link from 'next/link';

import { useAuth } from '@/app/context/AuthContext';

export default function Footer() {
  const { user } = useAuth();

  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Fireplay</h3>
            <p className="text-gray-400">
              Tu tienda de videojuegos online con los mejores títulos y precios.
            </p>
            {user && (
              <p className="mt-2 text-sm text-gray-400">
                Hola, {user.displayName || 'Usuario'}
              </p>
            )}
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/games" className="text-gray-400 hover:text-white">
                  Juegos
                </Link>
              </li>
              <li>
                <Link href="/info" className="text-gray-400 hover:text-white">
                  Sobre nosotros
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Mi cuenta</h3>
            <ul className="space-y-2">
              {user ? (
                <>
                  <li>
                    <Link href="/dashboard" className="text-gray-400 hover:text-white">
                      Mi perfil
                    </Link>
                  </li>
                  <li>
                    <Link href="/favorites" className="text-gray-400 hover:text-white">
                      Mis favoritos
                    </Link>
                  </li>
                  <li>
                    <Link href="/cart" className="text-gray-400 hover:text-white">
                      Mi carrito
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link href="/login" className="text-gray-400 hover:text-white">
                      Iniciar sesión
                    </Link>
                  </li>
                  <li>
                    <Link href="/register" className="text-gray-400 hover:text-white">
                      Registrarse
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contacto</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white">
                  Formulario de contacto
                </Link>
              </li>
              <li className="text-gray-400">info@fireplay.com</li>
              <li className="text-gray-400">+34 123 456 789</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-800 text-center text-gray-500">
          <p>© {new Date().getFullYear()} Fireplay. Todos los derechos reservados.</p>
          <div className="mt-2 flex justify-center space-x-4">
            <a href="#" className="text-gray-400 hover:text-white">
              Facebook
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              Twitter
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}