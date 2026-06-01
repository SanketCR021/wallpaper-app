import { useRef, useEffect, useState } from 'react';
import './WallpaperCard.css';

export default function WallpaperCard({ photo, index, onSelect }) {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const delay = (index % 10) * 0.05;

  return (
    <div
      ref={cardRef}
      className={`card ${isVisible ? 'card--visible' : ''}`}
      style={{ animationDelay: `${delay}s` }}
      onClick={() => onSelect(photo)}
    >
      <div className="card__image-wrapper">
        {!isLoaded && <div className="card__skeleton" />}
        {isVisible && (
          <img
            className={`card__image ${isLoaded ? 'card__image--loaded' : ''}`}
            src={photo.src.large}
            alt={photo.alt || 'Wallpaper'}
            loading="lazy"
            onLoad={() => setIsLoaded(true)}
          />
        )}
        <div className="card__overlay">
          <span className="card__photographer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            {photo.photographer}
          </span>
          <div className="card__dimensions">
            {photo.width} × {photo.height}
          </div>
        </div>
      </div>
    </div>
  );
}
