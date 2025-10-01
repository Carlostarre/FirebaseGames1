"use client";

import { useEffect, useState } from 'react';
import { useAuth } from '@/app/context/AuthContext';
import { db } from '@/app/firebase/config';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface FavoriteGame {
  id: number;
  name: string;
  image: string;
  addedAt: string;
}

interface Message {
  id: string;
  subject: string;
  message: string;
  createdAt: string;
}

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const [favorites, setFavorites] = useState<FavoriteGame[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.push('/login');
      return;
    }

    const fetchUserData = async () => {
      try {
        // Fetch favorites
        const favoritesRef = collection(db, 'users', user.uid, 'favorites');
        const favoritesQuery = query(favoritesRef, orderBy('addedAt', 'desc'), limit(4));
        const favoritesSnapshot = await getDocs(favoritesQuery);
        
        const favoritesData = favoritesSnapshot.docs.map(doc => ({
          ...doc.data(),
        })) as FavoriteGame[];
        
        setFavorites(favoritesData);

        // Fetch messages
        const messagesRef = collection(db, 'messages');
        const messagesQuery = query(messagesRef, orderBy('createdAt', 'desc'));
        const messagesSnapshot = await getDocs(messagesQuery);
        
        const messagesData = messagesSnapshot.docs
          .filter(doc => doc.data().userId === user.uid)
          .map(doc => ({
            id: doc.id,
            ...doc.data(),
          })) as Message[];
        
        setMessages(messagesData);
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, [user, loading, router]);

  if (loading || isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Mi Panel</h1>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Mi Panel</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex flex-col items-center">
              <div className="relative w-32 h-32 rounded-full overflow-hidden mb-4">
                <Image
                  src="/placeholder.svg?height=128&width=128"
                  alt="Avatar"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h2 className="text-xl font-semibold">{user?.displayName || 'Usuario'}</h2>
              <p className="text-gray-600">{user?.email}</p>
              
              <div className="mt-6 w-full">
                <h3 className="font-semibold mb-2">Estadísticas</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Favoritos:</span>
                    <span>{favorites.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Mensajes:</span>
                    <span>{messages.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Miembro desde:</span>
                    <span>{user?.metadata.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : 'N/A'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="md:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Mis Favoritos</h2>
              <Link href="/favorites" className="text-purple-600 hover:text-purple-800">
                Ver todos
              </Link>
            </div>
            
            {favorites.length === 0 ? (
              <p className="text-gray-600">No tienes juegos favoritos todavía.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {favorites.map((game) => (
                  <Link 
                    href={`/game/${game.id}`} 
                    key={game.id}
                    className="flex items-center p-3 rounded-lg hover:bg-gray-50"
                  >
                    <div className="relative w-16 h-16 rounded overflow-hidden mr-3">
                      {game.image ? (
                        <Image
                          src={game.image || "/placeholder.svg"}
                          alt={game.name}
                          fill
                          style={{ objectFit: 'cover' }}
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                          <span className="text-gray-400 text-xs">Sin imagen</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-medium">{game.name}</h3>
                      <p className="text-sm text-gray-500">
                        Añadido: {new Date(game.addedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Mis Mensajes</h2>
              <Link href="/contact" className="text-purple-600 hover:text-purple-800">
                Enviar nuevo mensaje
              </Link>
            </div>
            
            {messages.length === 0 ? (
              <p className="text-gray-600">No has enviado ningún mensaje todavía.</p>
            ) : (
              <div className="space-y-4">
                {messages.map((message) => (
                  <div key={message.id} className="border-b pb-4 last:border-b-0">
                    <h3 className="font-medium">{message.subject}</h3>
                    <p className="text-sm text-gray-500 mb-2">
                      Enviado: {new Date(message.createdAt).toLocaleDateString()}
                    </p>
                    <p className="text-gray-700 text-sm line-clamp-2">{message.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}