"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useAuth } from '@/app/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function Header() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  return (
    <header className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">
            Fireplay
          </Link>

          <div className="hidden md:flex items-center space-x-4">
            <Link href="/games" className="hover:text-purple-400">
              Juegos
            </Link>
            <Link href="/favorites" className="hover:text-purple-400">
              Favoritos
            </Link>
            <Link href="/cart" className="hover:text-purple-400">
              Carrito
            </Link>
            <Link href="/info" className="hover:text-purple-400">
              Info
            </Link>
            <Link href="/contact" className="hover:text-purple-400">
              Contacto
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Buscar juegos..."
                className="px-4 py-1 rounded-full bg-gray-800 text-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2">
                🔍
              </button>
            </form>

            {user ? (
              <div className="flex items-center space-x-3">
                <Link href="/dashboard" className="hover:text-purple-400">
                  {user.displayName || 'Mi cuenta'}
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
                >
                  Salir
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  href="/login"
                  className="bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded"
                >
                  Iniciar sesión
                </Link>
                <Link
                  href="/register"
                  className="bg-gray-700 hover:bg-gray-800 px-3 py-1 rounded"
                >
                  Registro
                </Link>
              </div>
            )}
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Menú móvil */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-3">
            <form onSubmit={handleSearch} className="relative mb-4">
              <input
                type="text"
                placeholder="Buscar juegos..."
                className="w-full px-4 py-2 rounded-full bg-gray-800 text-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2">
                🔍
              </button>
            </form>

            <Link href="/games" className="block py-2 hover:text-purple-400">
              Juegos
            </Link>
            <Link href="/favorites" className="block py-2 hover:text-purple-400">
              Favoritos
            </Link>
            <Link href="/cart" className="block py-2 hover:text-purple-400">
              Carrito
            </Link>
            <Link href="/info" className="block py-2 hover:text-purple-400">
              Info
            </Link>
            <Link href="/contact" className="block py-2 hover:text-purple-400">
              Contacto
            </Link>

            {user ? (
              <>
                <Link href="/dashboard" className="block py-2 hover:text-purple-400">
                  {user.displayName || 'Mi cuenta'}
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left py-2 text-red-400 hover:text-red-300"
                >
                  Cerrar sesión
                </button>
              </>
            ) : (
              <div className="flex flex-col space-y-2 pt-2">
                <Link
                  href="/login"
                  className="bg-purple-600 hover:bg-purple-700 px-3 py-2 rounded text-center"
                >
                  Iniciar sesión
                </Link>
                <Link
                  href="/register"
                  className="bg-gray-700 hover:bg-gray-800 px-3 py-2 rounded text-center"
                >
                  Registro
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}