import WallpaperCard from './WallpaperCard';
import './WallpaperGrid.css';

export default function WallpaperGrid({ photos, onSelect, loading }) {
  if (loading && photos.length === 0) {
    return (
      <div className="grid">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="grid__skeleton-card">
            <div className="card__skeleton" style={{ paddingBottom: `${100 + Math.random() * 60}%` }} />
          </div>
        ))}
      </div>
    );
  }

  if (!loading && photos.length === 0) {
    return (
      <div className="grid__empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
          <line x1="8" y1="11" x2="14" y2="11" />
        </svg>
        <h3>No wallpapers found</h3>
        <p>Try a different search term or category</p>
      </div>
    );
  }

  return (
    <div className="grid">
      {photos.map((photo, index) => (
        <WallpaperCard
          key={photo.id}
          photo={photo}
          index={index}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
