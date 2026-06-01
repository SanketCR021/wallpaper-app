import { useEffect, useCallback } from 'react';
import './Lightbox.css';

export default function Lightbox({ photo, onClose }) {
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const downloadUrl = photo.src.original;

  return (
    <div className="lightbox" onClick={handleBackdropClick}>
      <div className="lightbox__content">
        <button className="lightbox__close" onClick={onClose} title="Close (Esc)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="lightbox__image-container">
          <img
            className="lightbox__image"
            src={photo.src.large2x}
            alt={photo.alt || 'Wallpaper preview'}
          />
        </div>

        <div className="lightbox__info">
          <div className="lightbox__meta">
            <div className="lightbox__photographer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>{photo.photographer}</span>
            </div>
            <div className="lightbox__size">
              {photo.width} × {photo.height}
            </div>
          </div>

          <a
            className="lightbox__download"
            href={downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download Original
          </a>
        </div>
      </div>
    </div>
  );
}
