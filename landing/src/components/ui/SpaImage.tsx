'use client';

import { useState } from 'react';

interface SpaImageProps {
  className?: string;
  alt?: string;
}

export default function SpaImage({ className = '', alt = 'Spa treatment room' }: SpaImageProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Use a high-quality spa/facial treatment image from Unsplash
  const spaImageUrl = "https://images.pexels.com/photos/3212179/pexels-photo-3212179.jpeg";

  // Fallback SVG if image fails to load
  const fallbackSvg = `data:image/svg+xml,${encodeURIComponent(`
    <svg width="600" height="600" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="spaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#f8fafc;stop-opacity:1" />
          <stop offset="50%" style="stop-color:#f1f5f9;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#e2e8f0;stop-opacity:1" />
        </linearGradient>
        <radialGradient id="lightGradient" cx="50%" cy="30%" r="60%">
          <stop offset="0%" style="stop-color:#ffffff;stop-opacity:0.4" />
          <stop offset="100%" style="stop-color:#ffffff;stop-opacity:0" />
        </radialGradient>
      </defs>
      
      <!-- Background -->
      <rect width="600" height="600" fill="url(#spaGradient)"/>
      
      <!-- Light overlay -->
      <rect width="600" height="600" fill="url(#lightGradient)"/>
      
      <!-- Treatment bed/table -->
      <ellipse cx="300" cy="350" rx="200" ry="80" fill="#ffffff" opacity="0.8"/>
      <ellipse cx="300" cy="340" rx="180" ry="70" fill="#f8fafc" opacity="0.9"/>
      
      <!-- Person silhouette (lying down) -->
      <ellipse cx="300" cy="320" rx="60" ry="25" fill="#d1d5db" opacity="0.6"/>
      <ellipse cx="300" cy="300" rx="45" ry="20" fill="#e5e7eb" opacity="0.7"/>
      
      <!-- Facial mask -->
      <ellipse cx="300" cy="300" rx="40" ry="18" fill="#ffffff" opacity="0.9"/>
      
      <!-- Therapist hands (gloved) -->
      <ellipse cx="250" cy="280" rx="15" ry="8" fill="#fce7f3" opacity="0.8"/>
      <ellipse cx="350" cy="285" rx="15" ry="8" fill="#fce7f3" opacity="0.8"/>
      
      <!-- Headband -->
      <ellipse cx="300" cy="285" rx="50" ry="5" fill="#e9d5ff" opacity="0.7"/>
      
      <!-- Spa ambiance elements -->
      <circle cx="100" cy="150" r="30" fill="#c084fc" opacity="0.1"/>
      <circle cx="500" cy="120" r="25" fill="#f9a8d4" opacity="0.1"/>
      <circle cx="150" cy="450" r="35" fill="#c084fc" opacity="0.08"/>
      <circle cx="450" cy="480" r="28" fill="#f9a8d4" opacity="0.1"/>
      
      <!-- Soft lighting -->
      <circle cx="200" cy="200" r="80" fill="#fce7f3" opacity="0.1"/>
      <circle cx="400" cy="180" r="60" fill="#e9d5ff" opacity="0.1"/>
    </svg>
  `)}`;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={imageError ? fallbackSvg : spaImageUrl}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        onLoad={() => setImageLoaded(true)}
        onError={() => setImageError(true)}
      />
      
      {/* Fallback gradient background */}
      <div 
        className={`absolute inset-0 bg-gradient-to-br from-[var(--color-primary-light)]/30 via-[var(--color-accent-light)]/20 to-transparent transition-opacity duration-500 ${
          imageLoaded ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </div>
  );
}
