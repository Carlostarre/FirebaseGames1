"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  content: string;
}

interface GameReviewsProps {
  gameId: number;
  gameName: string;
}

// Generate random reviews for demo purposes
const generateRandomReviews = (gameId: number, gameName: string): Review[] => {
  const reviewCount = Math.floor(Math.random() * 5) + 3; // 3-7 reviews
  const reviews: Review[] = [];
  
  const names = [
    'Juan Pérez', 'María García', 'Carlos López', 'Ana Martínez', 
    'David Rodríguez', 'Laura Sánchez', 'Miguel González', 'Sofía Fernández'
  ];
  
  const comments = [
    `${gameName} es un juego increíble con gráficos impresionantes y una jugabilidad fluida.`,
    `Me encantó la historia de ${gameName}, aunque la dificultad es un poco alta.`,
    `${gameName} tiene un mundo abierto fascinante para explorar, pero algunos bugs menores.`,
    `La banda sonora de ${gameName} es espectacular, complementa perfectamente la experiencia.`,
    `${gameName} ofrece muchas horas de diversión, aunque el final me dejó con ganas de más.`,
    `La relación calidad-precio de ${gameName} es excelente, totalmente recomendado.`,
    `${gameName} tiene un multijugador adictivo, no he parado de jugar desde que lo compré.`,
    `Los controles de ${gameName} son intuitivos y la curva de aprendizaje es perfecta.`
  ];
  
  for (let i = 0; i < reviewCount; i++) {
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomComment = comments[Math.floor(Math.random() * comments.length)];
    const randomRating = Math.floor(Math.random() * 3) + 3; // 3-5 stars
    
    // Generate a random date within the last year
    const randomDate = new Date();
    randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 365));
    
    reviews.push({
      id: `review-${gameId}-${i}`,
      author: randomName,
      avatar: `/placeholder.svg?height=50&width=50`,
      rating: randomRating,
      date: randomDate.toLocaleDateString(),
      content: randomComment
    });
  }
  
  return reviews;
};

export default function GameReviews({ gameId, gameName }: GameReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  
  useEffect(() => {
    // In a real app, you would fetch reviews from an API
    // For this demo, we'll generate random reviews
    setReviews(generateRandomReviews(gameId, gameName));
  }, [gameId, gameName]);
  
  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0;
  
  return (
    <div className="p-6 border-t">
      <h2 className="text-2xl font-semibold mb-4">Opiniones de los usuarios</h2>
      
      <div className="mb-6">
        <div className="flex items-center">
          <div className="text-4xl font-bold mr-4">{averageRating.toFixed(1)}</div>
          <div>
            <div className="flex text-yellow-400 text-2xl">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star}>
                  {star <= Math.round(averageRating) ? '★' : '☆'}
                </span>
              ))}
            </div>
            <div className="text-sm text-gray-500">{reviews.length} opiniones</div>
          </div>
        </div>
      </div>
      
      <div className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="border-b pb-6 last:border-b-0">
            <div className="flex items-center mb-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden mr-3">
                <Image
                  src={review.avatar || "/placeholder.svg"}
                  alt={review.author}
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div>
                <div className="font-semibold">{review.author}</div>
                <div className="text-sm text-gray-500">{review.date}</div>
              </div>
            </div>
            
            <div className="flex text-yellow-400 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star}>
                  {star <= review.rating ? '★' : '☆'}
                </span>
              ))}
            </div>
            
            <p className="text-gray-700">{review.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}