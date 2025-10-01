"use client";

import { useState, useEffect } from 'react';

import { db } from '@/app/firebase/config';
import { useAuth } from '@/app/context/AuthContext';
import { doc, setDoc, deleteDoc, getDoc, collection } from 'firebase/firestore';
import { useRouter } from 'next/navigation';

interface AddToFavoritesProps {
  gameId: number;
  gameName: string;
  gameImage: string;
}

export default function AddToFavorites({ gameId, gameName, gameImage }: AddToFavoritesProps) {
  const { user } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkIfFavorite = async () => {
      if (!user) {
        setIsLoading(false);
        return;
      }

      try {
        const favoriteRef = doc(db, 'users', user.uid, 'favorites', gameId.toString());
        const docSnap = await getDoc(favoriteRef);
        setIsFavorite(docSnap.exists());
      } catch (error) {
        console.error('Error checking favorite status:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkIfFavorite();
  }, [user, gameId]);

  const toggleFavorite = async () => {
    if (!user) {
      router.push('/login');
      return;
    }

    setIsLoading(true);

    try {
      const favoriteRef = doc(db, 'users', user.uid, 'favorites', gameId.toString());

      if (isFavorite) {
        await deleteDoc(favoriteRef);
        setIsFavorite(false);
      } else {
        await setDoc(favoriteRef, {
          id: gameId,
          name: gameName,
          image: gameImage,
          addedAt: new Date().toISOString(),
        });
        setIsFavorite(true);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={toggleFavorite}
      disabled={isLoading}
      className={`px-4 py-2 rounded flex items-center gap-2 ${
        isFavorite
          ? 'bg-red-600 hover:bg-red-700 text-white'
          : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
      }`}
    >
      {isLoading ? (
        <span>Cargando...</span>
      ) : (
        <>
          <span>{isFavorite ? '❤️' : '🤍'}</span>
          <span>{isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}</span>
        </>
      )}
    </button>
  );
}